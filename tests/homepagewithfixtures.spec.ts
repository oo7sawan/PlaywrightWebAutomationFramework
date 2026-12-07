

import { test, expect } from '../src/fixtures/pagefixtures';


test.beforeEach(async ({ loginPage, homePage }) => {
    await loginPage.goToLoginPageSwagLabs();
    await loginPage.doLoginSwagLabs(process.env.SWAGLABS_USERNAME!, process.env.SWAGLABS_PASSWORD!);
});



test('Swag Labs Home Page Title', async ({ homePage }) => {
    let pageTitle = await homePage.gethomepageTitle();
    console.log('Home Page Title :', pageTitle);
    expect(pageTitle).toBe('Swag Labs');
});

test('Logout Link is visible', async ({ homePage }) => {
    await homePage.OpenMenuClick();
    expect(await homePage.isLogoutLinkExist()).toBe(true);
});


test('Home Page Header Validation', async ({ homePage }) => {
    let homepageHeader = await homePage.gethomePageHeader();
    console.log('home page header :', homepageHeader);
    expect(homepageHeader).toBe('Products');


});