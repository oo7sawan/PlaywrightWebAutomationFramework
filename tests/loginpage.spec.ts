

import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePage';

export let loginPage: LoginPage;
export let homePage: HomePage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);

    //====== Orange HRM=============
   // await loginPage.goToLoginPage(); // - Activate this when wants to run orange HRM an inactive Swag Labs

    //-======== Swag Labs ===============
     await loginPage.goToLoginPageSwagLabs();
});



// ----- Swag labs Tests------

test.skip('Swag Labs Login Page - Verify Title', async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goToLoginPageSwagLabs();
    let pageTitlSwag = await loginPage.getLoginPageTitleSwagLabs();
    console.log(`Page Titile of Swag :' ${pageTitlSwag}`);
    expect(pageTitlSwag).toBe('Swag Labs');
});

test.skip  ('User Able to Login in Swag Labs', async ({ page }) => {
    await loginPage.doLoginSwagLabs('standard_user', 'secret_sauce');
    await homePage.OpenMenuClick();
    expect(await homePage.isLogoutLinkExist()).toBe(true);

});

test.skip('User getting invalid login error in Swag Labs', async () => {
    await loginPage.doLoginSwagLabs('WrongUser', 'Wrongpassword');
    expect(await loginPage.isInvalidloginErrorMessageVisibleSwagLabs()).toBeTruthy();
});






//---------------Orange HRM Tests ------------------
test.skip('Login Page - Verify Title', async ({ page }) => { // page is a fixture provided by Playwright Test which is inbuilt and we can use it directly in our test function

    loginPage = new LoginPage(page); // create an instance of the LoginPage class and pass the page object to it
    await loginPage.goToLoginPage(); // navigate to the login page
    let pageTitle = await loginPage.getloginpageTitle(); // get the title of the page
    console.log(`Page title is: ${pageTitle}`);
    expect(pageTitle).toBe('OrangeHRM'); // assert the title of the page

});

test.skip('Forgot Password Link Visibility', async () => {
    expect(await loginPage.isForgotPasswordLinkVisible()).toBeTruthy();
});

test.skip('User Able to Login ', async () => {
    await loginPage.doLogin('Admin', 'admin123');

});

test.skip('User getting invalid login error', async () => {
    await loginPage.doLogin('WrongUser', 'Wrongpassword');
    expect(await loginPage.isInvalidloginErrorMessageVisible()).toBeTruthy();
});

test.skip('User able to login successfully', async () => {
    await loginPage.doLogin('Admin', 'admin123');
    let homePageHeading = await loginPage.isSuccessloginValidationVisible(); // get the title of the page
    console.log(`HomePage Heading: ${homePageHeading}`);
    expect(homePageHeading).toBe('Dashboard');

});