// @ts-check

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

  testDir: './tests',

  timeout: 30000,

  retries: 1,

  reporter: [
    ['html'],
    ['list']
  ],

  use: {

    baseURL: 'https://opaleyes.com/en',

    browserName: 'chromium',

    headless: false,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'on-first-retry'

  }

});