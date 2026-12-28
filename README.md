# Activity ranking - mobile tests

Tests for the city search and 7 day activity ranking feature.
Appium 2, WebdriverIO, Cucumber and TypeScript.

## Folders
- `features/` - test scenarios in plain English (Gherkin)
- `steps/` - code for each line of the scenarios
- `pages/` - locators and actions for each screen
- `wdio.conf.ts` - Android settings
- `wdio.ios.conf.ts` - iOS settings

## Setup (Windows, Android)
1. Install Node.js 22, Java 17 and Android Studio.
2. Set the `JAVA_HOME` and `ANDROID_HOME` environment variables.
3. Create an emulator in Android Studio and start it.
4. Run `npm install`
5. Copy the app to `apps/app.apk`
6. Run `npm run test:android`

iOS needs a Mac with Xcode. Run `npm i -D appium-xcuitest-driver@9`, then `npm run test:ios`.

## Assumptions
No app build came with the task, so these are assumed:
- Accessibility ids: `screen-title`, `city-input`, `suggestion-item`, `message-text`,
  `day-tab`, `result-date`, `activity-name`, `activity-rank`, `activity-reason`
- Suggestions start from 2 letters
- Results have one tab per day, and each day lists all 4 activities
- Rank is a number from 1 to 10
- Messages are "No city found" and "No internet connection"
- On iOS, tapping the title closes the suggestions

## Status
The code compiles. It has not been run against a real app or device.
