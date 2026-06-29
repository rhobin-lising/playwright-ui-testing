import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  private get usernameInput(): Locator {
    return this.page.locator('#user-name');
  }

  private get passwordInput(): Locator {
    return this.page.locator('#password');
  }

  private get loginButton(): Locator {
    return this.page.locator('#login-button');
  }

  private get errorMessage(): Locator {
    return this.page.locator('[data-test="error"]');
  }

  private get acceptedUsernamesSection(): Locator {
    return this.page.locator('.login_credentials');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent()) ?? '';
  }

  async getAcceptedUsernames(): Promise<string[]> {
    const text = await this.acceptedUsernamesSection.innerText();
    return text
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !s.includes('Accepted usernames are'));
  }
}
