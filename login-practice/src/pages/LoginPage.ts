import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly profession: Locator;
  readonly termsCheckbox: Locator;
  readonly signInButton: Locator;
  readonly okayButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username      = page.getByRole('textbox', { name: 'Username' });
    this.password      = page.getByRole('textbox', { name: 'Password' });
    this.profession    = page.getByRole('combobox');
    this.termsCheckbox = page.getByRole('checkbox', { name: /I agree/i });
    this.signInButton  = page.getByRole('button', { name: 'Sign In' });
    this.okayButton    = page.getByRole('button', { name: 'Okay' });
    this.errorMessage  = page.getByText(/incorrect/i);
  }

  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  }

  // Dynamic radio: pass 'Admin' or 'User'
  async selectUserType(type: 'Admin' | 'User') {
    await this.page.getByRole('radio', { name: type }).check();
    if (type === 'User') {
      await this.okayButton.click();
    }
  }

  async login(username: string, password: string, userType: 'Admin' | 'User', profession: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.selectUserType(userType);
    await this.profession.selectOption({ label: profession });
    await this.termsCheckbox.check();
    await this.signInButton.click();
  }
}