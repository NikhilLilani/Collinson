// locators are assumed (no app build), ~ is accessibility id

class SearchScreen {
  get title() { return $('~screen-title'); }
  get searchBox() { return $('~city-input'); }
  get suggestions() { return $$('~suggestion-item'); }
  get message() { return $('~message-text'); }

  async typeCity(text: string) {
    await this.searchBox.waitForDisplayed();
    await this.searchBox.setValue(text);
  }

  async suggestionNames(): Promise<string[]> {
    const names: string[] = [];
    for (const item of await this.suggestions) {
      names.push(await item.getText());
    }
    return names;
  }

  async waitForSuggestion(city: string) {
    await browser.waitUntil(
      // list can redraw while reading, so retry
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
