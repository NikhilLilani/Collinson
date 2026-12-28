// assumes one tab per day

class ResultsScreen {
  get dayTabs() { return $$('~day-tab'); }
  get date() { return $('~result-date'); }
  get activityNames() { return $$('~activity-name'); }
  get activityRanks() { return $$('~activity-rank'); }
  get activityReasons() { return $$('~activity-reason'); }

  async waitForResults() {
    await $('~day-tab').waitForDisplayed({ timeoutMsg: 'Results did not load' });
  }

  async textsOf(elements: ReturnType<typeof $$>): Promise<string[]> {
    const texts: string[] = [];
    for (const element of await elements) {
      texts.push(await element.getText());
    }
    return texts;
  }
}

export default new ResultsScreen();
