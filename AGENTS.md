# Project: Learning Playwright 2026

## Overview
This is a **Playwright TypeScript** automation test project used for learning and practicing browser automation with Playwright.

## Tech Stack
- **Language:** TypeScript
- **Test Framework:** Playwright Test (`@playwright/test`)
- **Node Types:** `@types/node`
- **Package Manager:** npm

## Project Structure
```
├── tests/
│   └── 01_Basics/          # Basic Playwright test scripts
├── playwright.config.ts     # Playwright configuration
├── package.json             # Node.js dependencies
└── opencode.json            # OpenCode configuration
```

## Coding Conventions
- All test files use the `.spec.ts` extension
- Tests are organized under `tests/` directory with numbered sub-folders
- Test file names follow the pattern: `NNN_Description.spec.ts` (e.g., `221_vwo.com.spec.ts`)
- Use Playwright's built-in test runner and assertions (`expect`)
- Use `async/await` for all browser interactions
- Prefer Playwright's semantic locators (`getByRole`, `getByLabel`, `getByText`) over CSS/XPath when possible

## Key Commands
- **Run all tests:** `npx playwright test`
- **Run specific test:** `npx playwright test tests/01_Basics/223_Project3.spec.ts`
- **Run in headed mode:** `npx playwright test --headed`
- **Run with UI mode:** `npx playwright test --ui`
- **Show report:** `npx playwright show-report`
- **Debug a test:** `npx playwright test --debug`

## Important Notes
- The `playwright.config.ts` file contains browser configuration, timeouts, and reporter settings
- Test results are stored in `test-results/` directory
- Reports are generated in `playwright-report/` directory
- Always use `page.waitForLoadState()` or auto-waiting locators to handle dynamic content
