import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { AutomobilePage } from '../pages/AutomobilePage.js';
import { InsurantDataPage } from '../pages/InsurantDataPage.js';
import { ProductDataPage } from '../pages/ProductDataPage.js';
import { PriceOptionPage } from '../pages/PriceOptionPage.js';
import { vehicleDataAuto, insurantJohn, productData } from '../utils/testData.js';

test('Product: Fill product data and navigate to Price Option', async ({ page }) => {
  const home = new HomePage(page);
  const auto = new AutomobilePage(page);
  const insurant = new InsurantDataPage(page);
  const product = new ProductDataPage(page);
  const priceOption = new PriceOptionPage(page);

  await home.goto();
  await home.openAutomobile();
  await auto.fillVehicleData(vehicleDataAuto);
  await auto.next();

  await insurant.fillInsurantData(insurantJohn);
  await insurant.next();

  await product.fillProductData(productData);
  await product.next();

  // Assert landing on Select Price Option page
  await priceOption.isOpen();
  await expect(page.getByText('Select Price Option')).toBeVisible();
});
``