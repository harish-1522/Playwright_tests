# Playwright + TypeScript Practice Project

A ready-to-use structure for practising Playwright test automation.

## Project structure

```
├── playwright.config.ts     # Playwright configuration (browsers, reporters, etc.)
├── tsconfig.json            # TypeScript configuration
├── tests/                   # Test specs
│   ├── example.spec.ts            # Basic first test (playwright.dev)
│   ├── locators-practice.spec.ts  # Locators, forms, alerts, waits (the-internet)
│   ├── saucedemo-pom.spec.ts      # Page Object Model practice (saucedemo.com)
│   └── api-practice.spec.ts       # API testing with request fixture
├── pages/                   # Page Object Model classes
│   ├── LoginPage.ts
│   └── InventoryPage.ts
└── utils/                   # Test data and helpers
    └── test-data.ts
```

## Commands

| Command | What it does |
|---|---|
| `npm test` | Run all tests (headless) |
| `npm run test:headed` | Run with visible browser |
| `npm run test:ui` | Interactive UI mode (great for learning!) |
| `npm run test:debug` | Debug mode with Playwright Inspector |
| `npm run report` | Open the last HTML report |
| `npm run codegen` | Record actions and generate test code |

Run a single file: `npx playwright test tests/example.spec.ts`
Run a single test by name: `npx playwright test -g "has title"`

## Good practice sites

- https://the-internet.herokuapp.com — login, dropdowns, alerts, frames, drag & drop
- https://www.saucedemo.com — e-commerce flow (login, cart, checkout)
- https://demoqa.com — widgets, forms, interactions
- https://jsonplaceholder.typicode.com — fake REST API

## Ideas to practise next

1. Add a `CartPage`/`CheckoutPage` page object and automate the full SauceDemo checkout
2. Try `test.beforeEach` hooks to reduce repeated login code
3. Use `storageState` to reuse a logged-in session across tests
4. Add custom fixtures (extend `test`) for auto-instantiated page objects
5. Practise iframe handling and drag & drop on the-internet.herokuapp.com
6. Intercept network requests with `page.route()` to mock API responses
