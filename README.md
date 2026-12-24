# Manoj Lingamgunta — QA Automation Showcase

A self-directed QA automation portfolio project demonstrating UI and API testing using Playwright and TypeScript, with a maintainable Page Object Model architecture and GitHub Actions CI integration.

> **Important:** This is an independent learning and demonstration project, not employer or client work. It uses publicly available demo services whose availability and behavior may change.

## What This Project Demonstrates

- UI automation using Playwright and TypeScript.
- Page Object Model (POM) for reusable page interactions.
- Positive and negative login scenarios.
- End-to-end shopping cart workflow.
- REST API testing using GET and POST requests.
- HTTP status-code, response-contract and payload assertions.
- Failure evidence through screenshots, videos and traces.
- Playwright HTML reporting.
- Separate UI and API GitHub Actions CI jobs.

## Technology Stack

- Playwright Test
- TypeScript
- Node.js
- Git and GitHub
- GitHub Actions

## Prerequisites

- Node.js 20 or later
- Git
- npm

## Installation and Execution

Clone the repository:

```bash
git clone https://github.com/manoj-lingamgunta-qa/qa-automation-playwright-typescript.git
```

Navigate into the project:

```bash
cd qa-automation-playwright-typescript
```

Install dependencies:

```bash
npm install
```

Install the Chromium browser:

```bash
npx playwright install chromium
```

Run all tests:

```bash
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

Run UI tests in headed mode:

```bash
npm run test:headed
```

Open the HTML report:

```bash
npm run report
```

## Test Coverage

| Layer | Scenario | Expected Validation |
|---|---|---|
| UI | Valid login | Inventory page appears with products |
| UI | Locked-out account | Appropriate error message appears |
| UI | Empty credentials | Required-field validation appears |
| UI | Add product to cart | Cart badge and cart item are correct |
| API | GET post | HTTP 200 and response contract |
| API | POST post | HTTP 201 and submitted payload |
| API | Unknown post | HTTP 404 |

## Framework Structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── LoginPage.ts
│   └── CartPage.ts
├── tests/
│   ├── api/
│   │   └── posts.spec.ts
│   └── ui/
│       ├── login.spec.ts
│       └── cart.spec.ts
├── package.json
├── package-lock.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

## Framework Design Decisions

1. **Page Object Model:** Keep page locators and reusable interactions in dedicated page classes.
2. **Test independence:** Design tests so they can execute independently and in parallel.
3. **Meaningful assertions:** Validate observable application behavior and API responses.
4. **Failure evidence:** Configure screenshots, videos and traces to help investigate failures.
5. **CI integration:** Use GitHub Actions to execute UI and API test suites in separate jobs.
6. **Maintainability:** Keep test scenarios separate from page interaction implementation.

## Current Execution Results

The project has successfully completed the following local test runs:

- UI automation: 4 tests passed.
- API automation: 3 tests passed.
- Total: 7 tests passed.

The separate UI and API GitHub Actions jobs have also passed in the verified workflow run.

These results represent the latest verified execution, not a guarantee that future runs against public demo services will always pass.

## Future Enhancements

- Environment-based configuration and secret management.
- API JSON schema validation.
- Reusable Playwright fixtures and test data factories.
- Cross-browser testing with Firefox and WebKit.
- Accessibility testing.
- Visual regression testing.
- Database integration testing using a controlled test database.
- A separate Selenium + Java + TestNG automation module.

## How to Explain This Project in an Interview

"I developed this as a self-directed QA automation showcase using Playwright and TypeScript. I implemented the Page Object Model for login and cart functionality and created UI tests covering login scenarios and the shopping cart workflow.

I also developed REST API tests covering GET, POST and negative scenarios, with assertions for status codes, response contracts and payloads.

I integrated the project with GitHub Actions, where UI and API tests execute in separate CI jobs. I also configured failure evidence and HTML reporting to support debugging.

My next goal is to expand the framework with reusable fixtures, API schema validation, cross-browser testing and database integration testing."

---

**Note:** This is a demonstration project. Be prepared to explain each test, its assertions, framework design and CI execution. Do not represent it as production client work.
