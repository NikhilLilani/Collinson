# Activity ranking tests

Appium 2 tests for city search and 7 day activity ranking. Written in TypeScript with WebdriverIO and Cucumber.

## Run on Android

You need Node 22.23.4 or later, Java 17+, Android Studio and a running emulator.
Set JAVA_HOME and ANDROID_HOME, put the app at apps/app.apk, then:

    npm install
    npm run test:android

For iOS (Mac only): `npm i -D appium-xcuitest-driver@9` and `npm run test:ios`

## Files

- features - scenarios
- steps - step code
- pages - locators and screen actions
- MANUAL_TESTS.md and the Excel sheet - manual test cases

I used accessibility ids so the same locators work on Android and iOS. Tests wait for elements instead of sleeping, except when checking that no suggestions appear.

## Assumptions

There is no app build, so I assumed:

- ids: screen-title, city-input, suggestion-item, message-text, day-tab, result-date, activity-name, activity-rank, activity-reason
- suggestions start from 2 letters
- one tab per day, each with all 4 activities ranked 1 to 10
- error messages are "No city found" and "No internet connection"
- on iOS, tapping the title closes suggestions

The code type checks but has not been run against an app.
