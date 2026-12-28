// All the locators and actions for the search screen are kept here.
// The locators are assumed. "~" means accessibility id, and it works on both Android and iOS.
// If the real app uses different ids, we only change this file.

class SearchScreen {
  get title() { return $('~screen-title'); }
  get searchBox() { return $('~city-input'); }
  get suggestions() { return $$('~suggestion-item'); }
  get message() { return $('~message-text'); }

  async typeCity(text: string) {
    await this.searchBox.waitForDisplayed();
    await this.searchBox.setValue(text); // setValue clears the box first
  }

  // Reads the text of all suggestions on screen
  async suggestionNames(): Promise<string[]> {
    const names: string[] = [];
    for (const item of await this.suggestions) {
      names.push(await item.getText());
    }
    return names;
  }

  // Suggestions come from the internet, so we wait for the one we want
  async waitForSuggestion(city: string) {
    await browser.waitUntil(
      // The list can redraw while we read it. If that happens, just try again.
      async () => this.suggestionNames()
        .then((names) => names.some((name) => name.startsWith(city)))
        .catch(() => false),
      { timeoutMsg: `${city} did not show in the suggestions` }
    );
  }

  async selectSuggestion(city: string) {
    await this.waitForSuggestion(city);
    for (const item of await this.suggestions) {
      if ((await item.getText()).startsWith(city)) {
        await item.click();
        return;
      }
    }
  }
}

export default new SearchScreen();
