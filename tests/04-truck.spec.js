import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { TruckPage } from '../pages/TruckPage.js';
import { InsurantDataPage } from '../pages/InsurantDataPage.js';
import { vehicleDataTruck } from '../utils/testData.js';

test('Truck: Fill vehicle data and navigate to Insurant Data', async ({ page }) => {
  const home = new HomePage(page);
  const truck = new TruckPage(page);
  const insurant = new InsurantDataPage(page);

  await home.goto();
  await home.openTruck();
  await truck.fillVehicleData(vehicleDataTruck);
  await truck.next();

  // Assert landing on Insurant Data page
  await insurant.isOpen();
  await expect(page.getByText('Enter Insurant Data')).toBeVisible();
});