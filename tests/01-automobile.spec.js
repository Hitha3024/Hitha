import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { AutomobilePage } from '../pages/AutomobilePage.js';
import { InsurantDataPage } from '../pages/InsurantDataPage.js';
import { vehicleDataAuto } from '../utils/testData.js';

test('Automobile: Fill vehicle data and navigate to Insurant Data', async ({ page }) => {
  const home = new HomePage(page);
  const auto = new AutomobilePage(page);
  const insurant = new InsurantDataPage(page);

  await home.goto();
  await home.openAutomobile();
  await auto.fillVehicleData(vehicleDataAuto);
  await auto.next();

  // Assert landing on Insurant Data page
  await insurant.isOpen();
  await expect(page.getByText('Enter Insurant Data')).toBeVisible();
});