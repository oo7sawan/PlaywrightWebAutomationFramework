

import process from 'process';
import { test, expect } from '../src/fixtures/pagefixtures';
import { CsvHelper } from '../src/utils/CsvHelper';
import { ExcelHelper } from '../src/utils/ExcelHelper';
import { jsonHelper } from '../src/utils/JsonHelper';
import { meta, log, testData } from 'reporting-labs';


test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPageSwagLabs();
});

test('Swag Labs Login Page - Verify Title', async ({ loginPage }) => {
    meta({ priority: 'P0', severity: 'blocker', owner: 'Sawan', feature: 'Login Page Title', epic: 'Swag Labs Login', story: 'Verify Login Page Title' });
    expect(await loginPage.getLoginPageTitleSwagLabs()).toBe('Swag Labs');
    await log(`Login Page Title is verified successfully: ${await loginPage.getLoginPageTitleSwagLabs()}`);
});

test('User Able to Login in Swag Labs', async ({ loginPage, homePage }) => {
    meta({ priority: 'P0', severity: 'blocker', owner: 'Sawan1', feature: 'Valid Login', epic: 'Swag Labs Login', story: 'Valid Login' });
    await loginPage.doLoginSwagLabs(process.env.SWAGLABS_USERNAME!, process.env.SWAGLABS_PASSWORD!);
    await log(`User is able to login successfully with username: ${process.env.SWAGLABS_USERNAME}`);
    await homePage.OpenMenuClick();
    await log(`Logout link is visible: ${await homePage.isLogoutLinkExist()}`);
    expect(await homePage.isLogoutLinkExist()).toBe(true);
    await homePage.LogoutClick();
    await log(`User is logged out successfully`);
});

test('User getting invalid login error in Swag Labs', async ({ loginPage }) => {
    meta({ priority: 'P1', severity: 'critical', owner: 'Sawan2', feature: 'Invalid Login', epic: 'Swag Labs Login', story: 'Invalid Login' });
    await loginPage.doLoginSwagLabs('WrongUser', 'Wrongpassword');
    await log(`User is getting invalid login error message in Swag Labs`);
    expect(await loginPage.isInvalidloginErrorMessageVisibleSwagLabs()).toBeTruthy();
    await log(`Invalid login error message is visible: ${await loginPage.isInvalidloginErrorMessageVisibleSwagLabs()}`);
});

// 1. Test data from FILE - CSV, Excel, JSON

// Data Driven Testing using CSV file
let wrongtestdata = CsvHelper.readCsv('src/data/logindata.csv');
for (let row of wrongtestdata) {
    test(`invalid Login with CSV data in Swag Labs - ${row.username} - ${row.password}`, async ({ loginPage, homePage }) => {
        meta({ priority: 'P1', severity: 'critical', owner: 'Sawan3', feature: 'Invalid Login', epic: 'Swag Labs Login', story: 'CSV Data Driven Testing' });

        await loginPage.doLoginSwagLabs(row.username, row.password);
        expect(await loginPage.isInvalidloginErrorMessageVisibleSwagLabs()).toBeTruthy();
        await log(`Test executed with CSV data - ${row.username} - ${row.password}`);
    });
}


// Data Driven Testing using CSV file
let Correcttestdata = CsvHelper.readCsv('src/data/CorrectLoginData.csv');
for (let row of Correcttestdata) {
    test(`Login in Swag Labs with correct CSV Data - ${row.username} - ${row.password}`, async ({ loginPage, homePage }) => {
        meta({ priority: 'P0', severity: 'blocker', owner: 'Sawan', feature: 'Valid Login', epic: 'Swag Labs Login', story: 'CSV Data Driven Testing' });
        await loginPage.doLoginSwagLabs(row.username, row.password);
        await log(`Test executed with CSV data - ${row.username} - ${row.password}`);
        await homePage.OpenMenuClick();
        await log(`Logout link is visible: ${await homePage.isLogoutLinkExist()}`);
        expect(await homePage.isLogoutLinkExist()).toBe(true);
        await log(`User is able to logout successfully`);
        await homePage.LogoutClick();
    });
}


// Data Driven Testing using Excel file
let IncorrectExceltestdata = ExcelHelper.readExcel('src/data/LoginDataInExcel.xlsx', 'IncorrectLoginData');
for (let row of IncorrectExceltestdata) {
    test(`invalid Login with Excel data in Swag Labs - ${row.username} - ${row.password}`, async ({ loginPage }) => {
        meta({ priority: 'P1', severity: 'critical', owner: 'Sawan', feature: 'Invalid Login', epic: 'Swag Labs Login', story: 'Excel Data Driven Testing' });
        await loginPage.doLoginSwagLabs(row.username, row.password);
        await log(`Test executed with Excel data - ${row.username} - ${row.password}`);
        expect(await loginPage.isInvalidloginErrorMessageVisibleSwagLabs()).toBeTruthy();
        await log(`Invalid login error message is visible: ${await loginPage.isInvalidloginErrorMessageVisibleSwagLabs()}`);
    });
}

// Data Driven Testing using Excel file
let CorrectExceltestdata = ExcelHelper.readExcel('src/data/LoginDataInExcel.xlsx', 'CorrectLoginData');
for (let row of CorrectExceltestdata) {
    test(`Login in Swag Labs with correct Excel Data - ${row.username} - ${row.password}`, async ({ loginPage, homePage }) => {
        meta({ priority: 'P0', severity: 'blocker', owner: 'Sawan', feature: 'Valid Login', epic: 'Swag Labs Login', story: 'Excel Data Driven Testing' });
        await log(`Test executed with Excel data - ${row.username} - ${row.password}`);
        await loginPage.doLoginSwagLabs(row.username, row.password);
        await log(`User is able to login successfully`);
        await homePage.OpenMenuClick();
        await log(`Logout link is visible: ${await homePage.isLogoutLinkExist()}`);
        expect(await homePage.isLogoutLinkExist()).toBe(true);
        await log(`User is able to logout successfully`);
        await homePage.LogoutClick();
        await log(`User is logged out successfully`);
    });
}


// Data Driven Testing using JSON file
let Jsontestdata = jsonHelper.readJson('src/data/logindata.json');
for (let row of Jsontestdata) {
    test(`invalid Login with JSON data in Swag Labs - ${row.username} - ${row.password}`, async ({ loginPage }) => {
        meta({ priority: 'P1', severity: 'critical', owner: 'Sawan', feature: 'Invalid Login', epic: 'Swag Labs Login', story: 'JSON Data Driven Testing' });
        await log(`Test executed with JSON data - ${row.username} - ${row.password}`);
        await loginPage.doLoginSwagLabs(row.username, row.password);
        expect(await loginPage.isInvalidloginErrorMessageVisibleSwagLabs()).toBeTruthy();
        await log(`Invalid login error message is visible: ${await loginPage.isInvalidloginErrorMessageVisibleSwagLabs()}`);
    });
}

// Data Driven Testing using JSON file
let JsonCorrecttestdata = jsonHelper.readJson('src/data/CorrectLoginData.json');
for (let row of JsonCorrecttestdata) {
    test(`Login with correct JSON data in Swag Labs - ${row.username} - ${row.password}`, async ({ loginPage, homePage }) => {
        meta({ priority: 'P0', severity: 'blocker', owner: 'Sawan', feature: 'Valid Login', epic: 'Swag Labs Login', story: 'JSON Data Driven Testing' });
        await log(`Test executed with JSON data - ${row.username} - ${row.password}`);
        await loginPage.doLoginSwagLabs(row.username, row.password);
        await homePage.OpenMenuClick();
        await log(`Logout link is visible: ${await homePage.isLogoutLinkExist()}`);
        expect(await homePage.isLogoutLinkExist()).toBe(true);
        await log(`Logout link is visible: ${await homePage.isLogoutLinkExist()}`);
        await homePage.LogoutClick();
        await log(`User is logged out successfully`);
    });
};




