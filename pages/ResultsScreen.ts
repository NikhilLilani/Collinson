// Locators and actions for the results screen.
// Assumption: there are 7 day tabs, and tapping a tab shows the activities for that day.

class ResultsScreen {
  get dayTabs() { return $$('~day-tab'); }
  get date() { return $('~result-date'); }
  get activityNames() { return $$('~activity-name'); }
  get activityRanks() { return $$('~activity-rank'); }
  get activityReasons() { return $$('~activity-reason'); }

  async waitForResults() {
    await $('~day-tab').waitForDisplayed({ timeoutMsg: 'Results did not load' });
  }

  // Reads the text from a list of elements
  async textsOf(elements: ReturnType<typeof $$>): Promise<string[]> {
    const texts: string[] = [];
    for (const element of await elements) {
      texts.push(await element.getText());
    }
    return texts;
  }
}

export default new ResultsScreen();
