# SauceDemo E2E Test Suite

This project contains end-to-end tests for the SauceDemo application using Playwright and TypeScript.

## Features

- **Login Tests**: Positive, negative, and UI validation tests
- **Add to Cart**: Functionality to add items to the shopping cart
- **Checkout**: Complete checkout process validation
- **End-to-End**: Full user journey from login to order completion
- **Cross-Browser**: Tests run on Chromium, Firefox, and WebKit

## Project Structure

```
├── pages/                 # Page Object Model classes
│   ├── LoginPage.ts       # Login page interactions
│   ├── InventoryPage.ts   # Product inventory and cart actions
│   ├── CartPage.ts        # Shopping cart operations
│   └── CheckoutPage.ts    # Checkout process
├── tests/                 # Test specifications
│   ├── login.spec.ts      # Login-related tests
│   ├── addToCart.spec.ts  # Cart functionality tests
│   ├── checkout.spec.ts   # Checkout tests
│   └── e2e.spec.ts        # End-to-end test
├── playwright.config.ts   # Playwright configuration
├── package.json           # Project dependencies and scripts
└── README.md              # This file
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (visible browser)
```bash
npm run test:headed
```

### Run specific test file
```bash
npx playwright test tests/login.spec.ts
```

### Run tests in specific browser
```bash
npx playwright test --project=chromium
```

### Run API tests only
```bash
npx playwright test tests/api.spec.ts
```

## API Testing

Playwright supports API tests using the `request` fixture. You can add API tests in `tests/api.spec.ts` with requests like `request.get()`, `request.post()`, `request.put()`, and `request.delete()`.

Example API test workflow:
1. Send a request using `request`.
2. Assert the HTTP response status.
3. Validate response JSON or headers.

Use this for backend validation, contract testing, or integration checks alongside your UI tests.

## API Helper

A reusable API helper is available in `api/ApiClient.ts`.

Example usage in tests:
```ts
const api = new ApiClient(request);
await api.getPost(1);
await api.createPost({ title: '...', body: '...', userId: 1 });
```

This helper simplifies common request actions and keeps tests focused on assertions.

## Test Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```

## Configuration

The test configuration is defined in `playwright.config.ts`:
- Base URL: `http://127.0.0.1:3000` (update if needed)
- Browsers: Chromium, Firefox, WebKit
- Parallel execution enabled
- HTML reporting
- Trace collection on first retry

## Page Object Model

The project uses the Page Object Model pattern for better maintainability:
- Each page has its own class with methods for interactions
- Tests focus on business logic rather than DOM manipulation
- Easy to update selectors in one place

## Test Data

The tests use the following credentials:
- Username: `standard_user`
- Password: `secret_sauce`

For more test users, refer to the SauceDemo documentation.