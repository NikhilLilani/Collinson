// Each line in the feature file is linked to one function here.

import { Given, When, Then, Before, After, DataTable } from '@wdio/cucumber-framework';
import SearchScreen from '../pages/SearchScreen';
import ResultsScreen from '../pages/ResultsScreen';

// Start every scenario with a fresh app, so one test does not affect another
Before(async () => {
  await browser.reloadSession();
});

// Turn the internet back on after the offline test, even if it fails
After({ tags: '@offline' }, async () => {
  await browser.execute('mobile: setConnectivity', { wifi: true, data: true });
});

// Put the phone back to portrait after the rotation test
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
  // If the keyboard is open, close it first. Otherwise "back" only closes the keyboard.
  if (await browser.isKeyboardShown()) {
    await browser.hideKeyboard();
  }
  await browser.back();
});

When('the user taps on the screen title', async () => {
  await SearchScreen.title.click();
});

// "Then" is also used after "When" or "And" for checks
Then('{string} is shown in the suggestions', async (city: string) => {
  await SearchScreen.waitForSuggestion(city);
});

Then('{string} is not shown in the suggestions', async (city: string) => {
  const names = await SearchScreen.suggestionNames();
  expect(names.some((name) => name.startsWith(city))).toBe(false);
});

Then('no suggestions are shown', async () => {
  // Give the app a moment, so we don't pass just because the list has not loaded yet.
  // This is the only fixed wait, because here we are waiting for nothing to happen.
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

    dates.push(await ResultsScreen.date.getText());

    const names = await ResultsScreen.textsOf(ResultsScreen.activityNames);
    const ranks = await ResultsScreen.textsOf(ResultsScreen.activityRanks);
    const reasons = await ResultsScreen.textsOf(ResultsScreen.activityReasons);

    // All 4 activities are there (the order can change from day to day)
    expect([...names].sort()).toEqual(expectedActivities);

    // Each activity has a rank from 1 to 10
    expect(ranks.length).toBe(4);
    for (const rank of ranks) {
      expect(Number(rank)).toBeGreaterThanOrEqual(1);
      expect(Number(rank)).toBeLessThanOrEqual(10);
    }

    // Each activity has a reason. We don't check the exact words, as weather changes daily.
    expect(reasons.length).toBe(4);
    for (const reason of reasons) {
      expect(reason.trim()).not.toBe('');
    }
  }

  // 7 different dates, none empty
  expect(dates).not.toContain('');
  expect(new Set(dates).size).toBe(7);
});
