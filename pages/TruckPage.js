export class TruckPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.make = page.locator('#make');
    this.enginePerformance = page.locator('#engineperformance');
    this.dateOfManufacture = page.locator('#dateofmanufacture');
    this.numberOfSeats = page.locator('#numberofseats');
    this.fuelType = page.locator('#fuel');
    this.payload = page.locator('#payload');
    this.totalWeight = page.locator('#totalweight');
    this.listPrice = page.locator('#listprice');
    this.licensePlate = page.locator('#licenseplatenumber');
    this.annualMileage = page.locator('#annualmileage');

    this.nextBtn = page.getByRole('button', { name: 'Next »' });
  }

  async fillVehicleData({
    make = 'Volkswagen',
    enginePerformance = '600',
    dateOfManufacture = '02/16/2008',
    numberOfSeats = '4',
    fuelType = 'Diesel',
    payload = '988',
    totalWeight = '500',
    listPrice = '10000',
    licensePlate = '3978',
    annualMileage = '300'
  } = {}) {
    await this.make.selectOption(make);
    await this.enginePerformance.fill(enginePerformance);
    await this.dateOfManufacture.fill(dateOfManufacture);
    await this.numberOfSeats.selectOption(numberOfSeats);
    await this.fuelType.selectOption(fuelType);
    await this.payload.fill(payload);
    await this.totalWeight.fill(totalWeight);
    await this.listPrice.fill(listPrice);
    await this.licensePlate.fill(licensePlate);
    await this.annualMileage.fill(annualMileage);
  }

  async next() {
    await this.nextBtn.click();
  }
}