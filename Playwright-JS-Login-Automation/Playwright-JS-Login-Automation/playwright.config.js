// @ts-check
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  use:{baseURL:'https://practicetestautomation.com',headless:true,screenshot:'only-on-failure'},
  reporter:[['html']]
});
