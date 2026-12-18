import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import prettierConfig from 'eslint-config-prettier';

export default tseslint.config(
  {
    ignores: [
      'node_modules/**',
      '.features-gen/**',
      'playwright-report/**',
      'allure-results/**',
      'allure-report/**',
      'test-results/**',
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ...playwright.configs['flat/recommended'],
    files: ['tests/**', 'src/**'],
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'no-console': 'warn',
      'playwright/missing-playwright-await': 'error',
      'playwright/no-wait-for-timeout': 'warn',
      'playwright/expect-expect': [
        'warn',
        {
          assertFunctionPatterns: ['^expect.*'],
        },
      ],
    },
  },
  // Allow expect() inside BDD step definitions and Page Object methods
  {
    files: ['src/steps/**', 'src/pages/**'],
    rules: {
      'playwright/no-standalone-expect': 'off',
    },
  },
  prettierConfig,
);

/**
 * EsLint Rule: playwright/no-standalone-expect
 * 
The rule playwright/no-standalone-expect expects every expect(...) call to live directly inside a standard test('...', async () => { ... }) block. Because you use playwright-bdd, your assertions live inside Then('...', async () => { ... }) step definitions in src/steps/ (and inside Page Object methods in src/pages/), which ESLint doesn't automatically recognize as test blocks.

How to Fix It Cleanly

Keep playwright/no-standalone-expect active for your normal tests/non-bdd/ files, and turn it off only for src/steps/** and src/pages/**.
*
*/
