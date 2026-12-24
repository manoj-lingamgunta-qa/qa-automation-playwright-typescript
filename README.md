# Manoj Lingamgunta — QA Automation Showcase

A self-directed portfolio demonstration project showing a maintainable Playwright + TypeScript test suite with UI and API coverage.

> **Important:** This is an independent learning/demo project. It is not employer/client work. Public demo services are used; their availability and behavior can change.

## What this demonstrates

- Page Object Model (POM) for UI test maintainability
- Positive, negative and boundary-style login scenarios
- End-to-end cart flow
- API status-code, response-contract and payload assertions
- Screenshots, video and trace capture on failures
- HTML reporting
- GitHub Actions CI workflow

## Technology

- Playwright Test
- TypeScript
- Node.js
- GitHub Actions

## Prerequisites

Install Node.js 20 or later and Git.

## Run locally

```bash
npm install
npx playwright install chromium
npm test
```

Run only UI tests:

```bash
npm run test:ui
```

Run only API tests:

```bash
npm run test:api
```

Open the HTML report after a run:

```bash
npm run report
```

## Test coverage

| Layer | Scenario | Expected validation |
|---|---|---|
| UI | Valid login | Inventory page appears with products |
| UI | Locked-out account | User receives a clear error |
| UI | Empty credentials | Required-field validation appears |
| UI | Add product to cart | Cart badge and cart item are correct |
| API | GET post | HTTP 200 and response contract |
| API | POST post | HTTP 201 and submitted payload |
| API | Unknown post | HTTP 404 |

## Framework structure

```text
.
├── .github/workflows/playwright.yml
├── pages/LoginPage.ts
├── tests/
│   ├── api/posts.spec.ts
│   └── ui/
│       ├── cart.spec.ts
│       └── login.spec.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Design decisions

1. Keep selectors and login actions inside a page object.
2. Keep tests independent so they can run in parallel.
3. Assert observable outcomes, not implementation details.
4. Capture trace, screenshot and video when tests fail.
5. Run the same test command locally and in CI.

## Next enhancements

- Add environment-based configuration and secret management.
- Add schema validation for API responses.
- Add reusable fixtures and test data factories.
- Add cross-browser projects (Firefox and WebKit).
- Add accessibility checks and visual regression.
- Add a database integration test layer when a controlled test database is available.
- Add Selenium + Java + TestNG suite as a separate module.

## How to explain this in an interview

"I created this as a self-directed automation showcase. It uses Playwright with TypeScript and the Page Object Model to cover key UI journeys, alongside API tests that validate status codes and response contracts. I configured failure artifacts and a GitHub Actions workflow so the suite can run automatically on pushes and pull requests. The next step is expanding coverage with fixtures, schema validation, cross-browser execution and controlled database checks."

Do not describe this demo as production client work. Be ready to explain each test and run it live.
