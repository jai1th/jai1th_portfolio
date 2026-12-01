// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 10000,
  fullyParallel: true,
  workers: 4,
  reporter: [['list']],
  projects: [
    { name: 'desktop',         use: { viewport: { width: 1440, height: 900 } } },
    { name: 'tablet-portrait', use: { viewport: { width: 768,  height: 1024 } } },
    { name: 'mobile-portrait', use: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true } },
  ],
  use: {
    baseURL: 'http://localhost:5500',
  },
  webServer: {
    command: 'python3 -m http.server 5500',
    url: 'http://localhost:5500',
    reuseExistingServer: true,
    timeout: 8000,
  },
});
