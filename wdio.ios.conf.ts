// Same settings as Android, only the device part changes. Needs a Mac.
import { config as base } from './wdio.conf';

export const config: WebdriverIO.Config = {
  ...base,
  capabilities: [{
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:deviceName': 'iPhone 16',
    'appium:app': './apps/app.app', // simulator build goes here
  }],
  cucumberOpts: { ...base.cucumberOpts!, tags: 'not @android' },
};
