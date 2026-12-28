export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./features/**/*.feature'],
  maxInstances: 1,

  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android Emulator',
    'appium:app': './apps/app.apk',
  }],

  services: ['appium'],
  framework: 'cucumber',
  reporters: ['spec'],
  waitforTimeout: 15000,

  cucumberOpts: {
    require: ['./steps/**/*.ts'],
    tags: 'not @ios',
    timeout: 120000,
  },
};
