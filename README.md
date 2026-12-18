# Playwright UI Testing — Practice Project

A practice project covering the basics of Playwright UI testing, designed to be flexible to work with either **BDD (Gherkin)** or **non-BDD** style — both sharing the same Page Object Model.

---

## What's Inside

| Feature                     | Purpose                                                                 |
| --------------------------- | ----------------------------------------------------------------------- |
| **Playwright**              | Cross-browser automation engine                                         |
| **Page Object Model**       | Reusable page abstractions decoupling test logic from UI selectors      |
| **BDD (playwright-bdd)**    | Gherkin feature files + step definitions                                |
| **Non-BDD (POM direct)**    | Plain Playwright tests using page objects directly                      |
| **dotenv**                  | Environment variable management with explicit config path               |
| **Allure Reporting**        | Interactive HTML reports with screenshots, videos, and traces           |
| **Prettier**                | Consistent code formatting                                              |
| **VS Code integration**     | Cucumber navigation, Prettier format-on-save, ESLint fix-on-save        |
| **Project-based isolation** | `bdd-tests` and `non-bdd-tests` projects run independently or together  |
| **ESLint**                  | Static code analysis enforcing Playwright and TypeScript best practices |
| **Husky & lint-staged**     | Pre-commit: ESLint + Prettier on staged files, full-project typecheck   |

---

## Project Structure

```
├── src/
│   ├── features/        # Gherkin .feature files (BDD scenarios)
│   ├── steps/           # Step definitions mapped to feature files
│   ├── pages/           # Page Object Model classes (shared)
│   └── fixtures/        # Playwright test fixtures
├── tests/
│   └── non-bdd/         # Non-BDD test specs using POM directly
├── .features-gen/       # Auto-generated BDD test specs (do not edit)
├── playwright.config.ts # Central test configuration
├── .env                 # Local environment variables (gitignored)
├── .env.example         # Environment variable template
├── .prettierrc          # Code formatting rules
├── eslint.config.mjs    # ESLint rules (Playwright + TypeScript)
├── .husky/
│   └── pre-commit       # Runs lint-staged + typecheck on commit
└── .vscode/             # VS Code settings (Cucumber, Prettier, ESLint)
```

---

## Prerequisites

- **Node.js** 18+
- **npm**

---

## Setup

```bash
git clone <repo>
npm run setup
```

This installs dependencies and downloads Playwright browsers. `npm install` also runs the `prepare` script, which installs the Husky pre-commit hook automatically — no manual hook setup is needed.

---

## Running Tests

```bash
npm test                  # Run all suites (BDD + non-BDD)
npm run test:bdd          # Run BDD tests only
npm run test:non-bdd      # Run non-BDD tests only
```

Filter by tag in the HTML report or via CLI:

```bash
npx playwright test --grep "@bdd-tests"
npx playwright test --grep "@non-bdd-tests"
```

Add `:info` after a script name to see its description (where an `:info` variant exists):

```bash
npm run test:info
```

### Code quality checks

```bash
npm run lint           # ESLint across the project
npm run lint:fix       # ESLint with auto-fix
npm run typecheck      # tsc --noEmit (also run by the pre-commit hook)
```

`lint`, `lint:fix`, and `typecheck` don't have `:info` variants. They mirror what runs automatically on commit; see [Pre-Commit Hooks](#pre-commit-hooks-husky--lint-staged).

---

## Environment Variables

Values are loaded from `.env` via explicit path (`dotenv.config({ path: '.env' })`):

```env
BASE_URL="https://www.saucedemo.com"
STANDARD_USER="standard_user"
LOCKED_OUT_USER="locked_out_user"
PASSWORD="secret_sauce"
```

- `baseURL` reads directly from `process.env.BASE_URL` with no fallback — `.env` is required, and a missing `.env` throws a clear error instead of silently using a wrong URL
- Non-BDD tests use `??` fallbacks for their inline variables so they still work if a single env var is missing

---

## Reporting

```bash
npm run allure:serve      # Serve Allure report in browser
npm run report            # Open Playwright's built-in HTML report
```

Allure raw results are written to `allure-results/` on every test run. Screenshots, videos, and traces are captured on failure.

---

## Pre-Commit Hooks (Husky + lint-staged)

A Husky `pre-commit` hook runs automatically on every commit:

1. `npx lint-staged` — runs `eslint --fix` and `prettier --write` on staged `*.{js,jsx,ts,tsx}` files, and `prettier --write` on staged `*.{json,md,yml,yaml}` files
2. `npm run typecheck` — runs `tsc --noEmit` across the whole project (`src/`, `tests/`, `playwright.config.ts`), not just staged files

- `.feature` files aren't covered by lint-staged — VS Code uses the Cucumber extension formatter for them
- `eslint --fix` / `prettier --write` edit files in place — if a hook changes a file, `git add` it again before committing
- No tests are run by the hook — use `npm test` separately

### Windows + GitHub Desktop note

GitHub Desktop can launch Git hooks with a limited `PATH`, which may cause commands like `npx` or `npm` to fail in the pre-commit hook.

If that happens on Windows, a reliable fix is to update your **system** `PATH` so the Git `bin` directory is available and resolves before conflicting entries:

1. Open **System Properties** → **Environment Variables**.
2. Under **System variables**, edit `Path`.
3. Add your Git `bin` path (for example, `C:\Program Files\Git\bin`) if it is missing.
4. Move that `Git\bin` entry above `...\Git\cmd`.
5. Restart GitHub Desktop (so it picks up the updated PATH).

The committed `.husky/pre-commit` hook is intentionally minimal (`npx lint-staged` + `npm run typecheck`) and does not hardcode machine-specific paths.

---

## More

- [Project notes](docs/project-notes.md) — deliberate failures and design philosophy

---

## Helpful Links

- **Playwright** — [playwright.dev](https://playwright.dev)
- **playwright-bdd** — [vitalets.github.io/playwright-bdd](https://vitalets.github.io/playwright-bdd)
- **Allure Framework** — [docs.qameta.io/allure-report](https://docs.qameta.io/allure-report)
- **SauceDemo** — test site at [saucedemo.com](https://www.saucedemo.com)
- **Prettier** — [prettier.io](https://prettier.io)
- **ESLint** — [eslint.org](https://eslint.org)
- **Husky** — [typicode.github.io/husky](https://typicode.github.io/husky)
- **lint-staged** — [github.com/okonet/lint-staged](https://github.com/okonet/lint-staged)
- **TypeScript** — [typescriptlang.org](https://www.typescriptlang.org)
- **dotenv** — [github.com/motdotla/dotenv](https://github.com/motdotla/dotenv)
