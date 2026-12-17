import {test, expect} from "@playwright/test"
import {LoginPage} from '../src/pages/LoginPage.ts';

test('user should be bale to sigin', async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('ranju', "pasword", "User", "Consultant");
    await expect(loginPage.errorMessage).toBeVisible();
});
