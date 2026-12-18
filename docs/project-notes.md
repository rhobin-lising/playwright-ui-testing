# Project notes

Extra context about this practice project that doesn't need to live in the main README.

## Deliberate failures

Both test suites include one deliberately failing scenario to demonstrate failure capture:

- **BDD**: `src/features/LoginTest.feature` — scenario ID 1 in "Empty Credentials"
- **Non-BDD**: `tests/non-bdd/login.spec.ts` — "unsuccessful login - empty username"

## Design philosophy

### Test-style flexibility

Both BDD and non-BDD tests share the same Page Object Model (`src/pages/`). You can start with either approach and switch later without rewriting tests.

### Environment-first configuration

Sensitive data lives in `.env`, not in code. The `dotenv` setup loads values at startup. `baseURL` has no fallback — missing `.env` throws a clear error instead of running against the wrong environment. Non-BDD tests use `??` for their inline variables so a single missing env var won't break them.

### Page Object Model

- `BasePage` (`src/pages/BasePage.ts`) — shared base class with `protected readonly page` and `goto(url)`
- `LoginPage`, `InventoryPage` — extend `BasePage`, use getter methods for locators with `private` access modifiers
- Tests interact through public methods (`login()`, `getErrorMessage()`, `expectOnPage()`), never directly with locators

### Access modifiers

Locator getter methods use `private` by default so tests interact through the page's public API (`login()`, `getErrorMessage()`) rather than manipulating elements directly. This enforces encapsulation — if a selector changes, you update one file, not every test.

| Modifier    | In class | In subclass | From test |
| ----------- | :------: | :---------: | :-------: |
| `private`   |    ✅    |     ❌      |    ❌     |
| `protected` |    ✅    |     ✅      |    ❌     |
| `public`    |    ✅    |     ✅      |    ✅     |

### Custom fixtures

Page objects are provided to tests as custom fixtures via `src/fixtures/fixtures.ts`. When using custom fixtures, import `test` from the fixture file (`../fixtures/fixtures`), **not** from `@playwright/test` — otherwise your fixtures won't be available.
