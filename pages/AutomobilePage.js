// pages/AutomobilePage.js
import { expect } from '@playwright/test';

export class AutomobilePage {
  constructor(page) {
    this.page = page;

    this.make = page.locator('#make');
    this.enginePerformance = page.locator('#engineperformance');
    this.dateOfManufacture = page.locator('#dateofmanufacture');
    this.numberOfSeats = page.locator('#numberofseats');
    this.fuelType = page.locator('#fuel');
    this.listPrice = page.locator('#listprice');
    this.licensePlate = page.locator('#licenseplatenumber');
    this.annualMileage = page.locator('#annualmileage');

    // Disambiguated "Next" for Vehicle step
    this.nextBtn = page.locator('#nextenterinsurantdata');
  }

  async fillVehicleData(data) {
    const {
      make = 'Audi',
      enginePerformance = '700',
      dateOfManufacture = '02/20/1998',
      numberOfSeats = '4',
      fuelType = 'Petrol',
      listPrice = '90000',
      licensePlate = '89987',
      annualMileage = '300'
    } = data || {};

    await this.make.selectOption(make);
    await this.enginePerformance.fill(enginePerformance);
    await this.dateOfManufacture.fill(dateOfManufacture);
    await this.numberOfSeats.selectOption(numberOfSeats);
    await this.fuelType.selectOption(fuelType);
    await this.listPrice.fill(listPrice);
    await this.licensePlate.fill(licensePlate);
    await this.annualMileage.fill(annualMileage);
  }

  async next() {
    await this.nextBtn.click();
    // Assert next section is shown to stabilize the flow
    await expect(this.page.getByText('Enter Insurant Data')).toBeVisible();
  }
}