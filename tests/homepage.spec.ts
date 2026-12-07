
import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePage';

let loginPage: LoginPage;
let homePage: HomePage;


test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);
    await loginPage.goToLoginPageSwagLabs();
    await loginPage.doLoginSwagLabs('standard_user', 'secret_sauce');

    homePage = new HomePage(page);

});

test.skip('Swag Labs Home Page Title', async () => {
    let pageTitle = await homePage.gethomepageTitle();
    console.log('Home Page Title :', pageTitle);
    expect(pageTitle).toBe('Swag Labs');
});

test.skip('Logout Link is visible', async ({ page }) => {
    await homePage.OpenMenuClick();
    expect(await homePage.isLogoutLinkExist()).toBe(true);
});


test.skip('Home Page Header Validation', async () => {
    let homepageHeader = await homePage.gethomePageHeader();
    console.log('home page header :', homepageHeader);
    expect(homepageHeader).toBe('Products');


});