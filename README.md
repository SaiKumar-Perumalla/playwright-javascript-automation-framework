# Playwright JavaScript Automation Framework

End-to-end web automation framework using JavaScript and Playwright Test with Page Object Model and GitHub Actions CI. Tests run against the public SauceDemo demo application (https://www.saucedemo.com).

## Features

- Page Object Model for login and inventory pages
- Stable `data-test` selectors
- Valid login, invalid login and add-to-cart tests
- Environment-variable configuration for base URL and demo credentials
- Screenshots on failure and traces on first retry
- GitHub Actions CI on push and pull requests

## Tech stack

- JavaScript (Node.js 20)
- Playwright Test (`@playwright/test`)
- GitHub Actions

## Project structure

```text
playwright-javascript-automation-framework/
├── pages/
│   ├── LoginPage.js
│   └── InventoryPage.js
├── tests/
│   ├── login.spec.js
│   └── inventory.spec.js
├── playwright.config.js
├── package.json
└── .github/workflows/playwright.yml
```

## Setup

```bash
npm install
npx playwright install chromium
```

## Running tests

```bash
npm test
npm run test:headed
npm run test:login
npm run test:inventory
npx playwright test tests/login.spec.js
```

## Configuration

- `BASE_URL` — application URL (default: `https://www.saucedemo.com`)
- `DEMO_USERNAME` / `DEMO_PASSWORD` — SauceDemo's publicly documented demo account, used by default; override via environment variables if needed. No personal credentials are stored in this repository.

## Live test report

Latest Playwright HTML report (tests run against the SauceDemo demo site), published to GitHub Pages on every push to `main`: https://saikumar-perumalla.github.io/playwright-javascript-automation-framework/


## CI

GitHub Actions installs Node.js, dependencies and the Chromium browser, then runs `npm test` on every push and pull request to `main`.

## Future improvements

- Add checkout flow tests
- Add Firefox and WebKit projects
- Publish the HTML report as a CI artifact
