// Settings for running the tests on an Android emulator

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./features/**/*.feature'],
  maxInstances: 1,

  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android Emulator',
    'appium:app': './apps/app.apk', // put the APK here
  }],

  services: ['appium'], // starts and stops the Appium server for us
  framework: 'cucumber',
  reporters: ['spec'],
  waitforTimeout: 15000, // longest time we wait for something to appear

  cucumberOpts: {
    require: ['./steps/**/*.ts'],
    tags: 'not @ios',
    timeout: 120000,
  },
};
