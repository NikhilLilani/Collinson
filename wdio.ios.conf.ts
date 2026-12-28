// needs a Mac
import { config as base } from './wdio.conf';

export const config: WebdriverIO.Config = {
  ...base,
  capabilities: [{
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:deviceName': 'iPhone 16',
    'appium:app': './apps/app.app',
  }],
  cucumberOpts: { ...base.cucumberOpts!, tags: 'not @android' },
};
