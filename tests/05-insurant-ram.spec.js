import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { AutomobilePage } from '../pages/AutomobilePage.js';
import { InsurantDataPage } from '../pages/InsurantDataPage.js';
import { ProductDataPage } from '../pages/ProductDataPage.js';
import { vehicleDataAuto, insurantRam } from '../utils/testData.js';

test('Insurant: Fill Ram details (multiple hobbies) and navigate to Product Data', async ({ page }) => {
  const home = new HomePage(page);
  const auto = new AutomobilePage(page);
  const insurant = new InsurantDataPage(page);
  const product = new ProductDataPage(page);

  await home.goto();
  await home.openAutomobile();
  await auto.fillVehicleData(vehicleDataAuto);
  await auto.next();

  await insurant.fillInsurantData(insurantRam);
  await insurant.next();

  // Assert Product Data page is shown
  await product.isOpen();
  await expect(page.getByText('Enter Product Data')).toBeVisible();
});
``