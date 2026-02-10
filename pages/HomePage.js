export class HomePage {
  constructor(page) {
    this.page = page;
    this.automobileLink = page.getByRole('link', { name: 'Automobile', exact: true });
    this.truckLink = page.getByRole('link', { name: 'Truck', exact: true });
  }

  async goto() {
    await this.page.goto('https://sampleapp.tricentis.com/101/index.php'); // absolute URL
  }

  async openAutomobile() {
    await this.automobileLink.click();
  }

  async openTruck() {
    await this.truckLink.click();
  }
}