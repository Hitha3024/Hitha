export class ProductDataPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.startDate = page.locator('#startdate'); // MM/DD/YYYY
    this.insuranceSum = page.locator('#insurancesum');
    this.meritRating = page.locator('#meritrating');
    this.damageInsurance = page.locator('#damageinsurance');
    this.optionalProduct = (name) => page.getByText(name, { exact: true });
    this.courtesyCar = page.locator('#courtesycar');

    this.nextBtn = page.getByRole('button', { name: 'Next »' });
  }

  async fillProductData({
    startDate = '01/20/2036',
    insuranceSum = '7000000', // value attribute
    meritRating = 'Bonus 5',
    damageInsurance = 'Full Coverage',
    optionalProducts = ['Euro Protection'],
    courtesyCar = 'Yes'
  } = {}) {
    await this.startDate.fill(startDate);
    await this.insuranceSum.selectOption(insuranceSum);
    await this.meritRating.selectOption(meritRating);
    await this.damageInsurance.selectOption(damageInsurance);

    for (const p of optionalProducts) {
      await this.optionalProduct(p).click();
    }

    await this.courtesyCar.selectOption(courtesyCar);
  }

  async next() {
    await this.nextBtn.click();
  }

  async isOpen() {
    await this.page.getByText('Enter Product Data').isVisible();
  }
}
``