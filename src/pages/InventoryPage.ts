import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  private get title(): Locator {
    return this.page.locator('.title');
  }

  async expectOnPage() {
    await expect(this.title).toHaveText('Products');
  }
}
