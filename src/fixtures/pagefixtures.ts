// 47

import { test as baseTest } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

type pageFixtures = {
    basePage: BasePage,
    loginPage: LoginPage,
    homePage: HomePage
};

// exctend the playwright test : using baseTest.extend : inhertiance

export let test = baseTest.extend<pageFixtures>({

    basePage: async ({ page }, use) => {
        let basePage = new BasePage(page);
        await use(basePage);

    },
    homePage: async ({ page }, use) => {
        let homePage = new HomePage(page);
        await use(homePage);

    },
    loginPage: async ({ page }, use) => {
        let loginPage = new LoginPage(page);
        await use(loginPage);

    },
});

export { expect } from '@playwright/test';