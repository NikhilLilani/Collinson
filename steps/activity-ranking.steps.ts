import { Given, When, Then, Before, After, DataTable } from '@wdio/cucumber-framework';
import SearchScreen from '../pages/SearchScreen';
import ResultsScreen from '../pages/ResultsScreen';

// fresh app for every scenario
Before(async () => {
  await browser.reloadSession();
});

After({ tags: '@offline' }, async () => {
  await browser.execute('mobile: setConnectivity', { wifi: true, data: true });
});

After({ tags: '@rotation' }, async () => {
  await browser.setOrientation('PORTRAIT');
});

Given('the app is open on the search screen', async () => {
  await SearchScreen.searchBox.waitForDisplayed();
});

Given('the internet is turned off', async () => {
  await browser.execute('mobile: setConnectivity', { wifi: false, data: false });
});

When('the user types {string} in the search box', async (text: string) => {
  await SearchScreen.typeCity(text);
});

When('the user selects {string} from the suggestions', async (city: string) => {
  await SearchScreen.selectSuggestion(city);
});

When('the user rotates the phone', async () => {
  await browser.setOrientation('LANDSCAPE');
});

When('the user sends the app to the background and comes back', async () => {
  await browser.execute('mobile: backgroundApp', { seconds: 3 });
});

When('the user presses the Android back button', async () => {
  // otherwise back only closes the keyboard
  if (await browser.isKeyboardShown()) {
    await browser.hideKeyboard();
  }
  await browser.back();
});

When('the user taps on the screen title', async () => {
  await SearchScreen.title.click();
});

Then('{string} is shown in the suggestions', async (city: string) => {
  await SearchScreen.waitForSuggestion(city);
});

Then('{string} is not shown in the suggestions', async (city: string) => {
  const names = await SearchScreen.suggestionNames();
  expect(names.some((name) => name.startsWith(city))).toBe(false);
});

Then('no suggestions are shown', async () => {
  // nothing to wait for here, so give the list time to show up
  await browser.pause(2000);
  await expect(SearchScreen.suggestions).toBeElementsArrayOfSize(0);
});

Then('the message {string} is shown', async (text: string) => {
  await SearchScreen.message.waitForDisplayed();
  await expect(SearchScreen.message).toHaveText(text);
});

Then('results for 7 days are shown', async () => {
  await ResultsScreen.waitForResults();
  await expect(ResultsScreen.dayTabs).toBeElementsArrayOfSize(7);
});

Then('every day shows a date and these activities with a rank and a reason', async (table: DataTable) => {
  const expectedActivities = table.raw().map((row) => row[0]).sort();
  await ResultsScreen.waitForResults();
  await expect(ResultsScreen.dayTabs).toBeElementsArrayOfSize(7);

  const dates: string[] = [];

  for (let day = 0; day < 7; day++) {
    const tabs = await ResultsScreen.dayTabs;
    await tabs[day].click();

    // wait for the new day to load (we haven't seen this date yet)
    await browser.waitUntil(
      async () => !dates.includes(await ResultsScreen.date.getText()),
      { timeoutMsg: `Day ${day + 1} did not load, or its date is repeated` }
    );
    dates.push(await ResultsScreen.date.getText());

    const names = await ResultsScreen.textsOf(ResultsScreen.activityNames);
    const ranks = await ResultsScreen.textsOf(ResultsScreen.activityRanks);
    const reasons = await ResultsScreen.textsOf(ResultsScreen.activityReasons);

    // order can change from day to day
    expect([...names].sort()).toEqual(expectedActivities);

    expect(ranks.length).toBe(4);
    for (const rank of ranks) {
      expect(Number(rank)).toBeGreaterThanOrEqual(1);
      expect(Number(rank)).toBeLessThanOrEqual(10);
    }

    // reason text depends on the weather, so only check it is there
    expect(reasons.length).toBe(4);
    for (const reason of reasons) {
      expect(reason.trim()).not.toBe('');
    }
  }

  expect(dates).not.toContain('');
  expect(new Set(dates).size).toBe(7);
});
