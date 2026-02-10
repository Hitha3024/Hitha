export class InsurantDataPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.firstName = page.locator('#firstname');
    this.lastName = page.locator('#lastname');
    this.birthDate = page.locator('#birthdate'); // MM/DD/YYYY
    this.genderMale = page.getByText('Male', { exact: true });
    this.genderFemale = page.getByText('Female', { exact: true });

    this.streetAddress = page.locator('#streetaddress');
    this.country = page.locator('#country');
    this.zipCode = page.locator('#zipcode');
    this.city = page.locator('#city');
    this.occupation = page.locator('#occupation');

    // Hobbies are checkboxes by label
    this.hobby = (name) => this.page.getByText(name, { exact: true });

    this.website = page.locator('#website');
    this.picture = page.locator('#picture');

    this.nextBtn = page.getByRole('button', { name: 'Next »' });
  }

  async fillInsurantData({
    firstName = 'John',
    lastName = 'Cena',
    birthDate = '07/20/1988',
    gender = 'Male',
    streetAddress = 'JP Nagar',
    country = 'India',
    zipCode = '569900',
    city = 'Bangalore',
    occupation = 'Employee',
    hobbies = ['Speeding'],
    website = 'https://example.com',
    picturePath // optional local path
  } = {}) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.birthDate.fill(birthDate);

    if (gender.toLowerCase() === 'male') {
      await this.genderMale.click();
    } else {
      await this.genderFemale.click();
    }

    await this.streetAddress.fill(streetAddress);
    await this.country.selectOption(country);
    await this.zipCode.fill(zipCode);
    await this.city.fill(city);
    await this.occupation.selectOption(occupation);

    for (const h of hobbies) {
      await this.hobby(h).click();
    }

    await this.website.fill(website);

    if (picturePath) {
      await this.picture.setInputFiles(picturePath);
    }
  }

  async next() {
    await this.nextBtn.click();
  }

  async isOpen() {
    await this.page.getByText('Enter Insurant Data').isVisible();
  }
}
``