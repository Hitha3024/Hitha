export class PriceOptionPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async isOpen() {
    await this.page.getByText('Select Price Option').isVisible();
  }
}