import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";



// https://www.saucedemo.com/
export class LoginPage extends BasePage {

    //1. Private locators


    // OrangeHRM Locators 
    private readonly emailId: Locator;
    private readonly password: Locator;
    private readonly loginBtn: Locator;
    private readonly loginErrorMessage: Locator;
    private readonly forgotPasswordLink: Locator;
    private readonly SuccessloginValidation: Locator;


    // ------------------Swag Labs Locators----------

    private readonly semailId: Locator;
    private readonly spassword: Locator;
    private readonly sloginBtn: Locator;
    private readonly sloginErrorMessage: Locator;


    // 2. Constructor of the page class: initialize the locators
    constructor(page: Page) {
        super(page);

        // Swag Labs-------------

        this.semailId = page.getByRole('textbox', { name: 'Username' })
        this.spassword = page.getByPlaceholder('Password')
        this.sloginBtn = page.getByRole('button', { name: 'Login' })
        this.sloginErrorMessage = page.locator('[data-test="error"]');


        // -------------------orange HRM------------------------
        this.emailId = page.getByRole('textbox', { name: 'Username' });
        this.password = page.getByPlaceholder('Password');
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        this.loginErrorMessage = page.locator(`p:has-text("Invalid credentials")`);
        this.forgotPasswordLink = page.locator('div.orangehrm-login-slot-wrapper > div.orangehrm-login-slot:nth-of-type(2) > div.orangehrm-login-form:nth-of-type(2) > form.oxd-form > div.orangehrm-login-forgot:nth-of-type(4) > p.oxd-text.oxd-text--p');
        this.SuccessloginValidation = page.getByRole('heading', { name: 'Dashboard', level: 6 });


    }

    // --------------------Swag Labs -----------------------------

    async goToLoginPageSwagLabs(): Promise<void> {
       // await this.page.goto('https://www.saucedemo.com/');
        await this.page.goto(process.env.SWAGLABS_URL);
    }

    async getLoginPageTitleSwagLabs(): Promise<string> {
        return await this.page.title();
    }
    async doLoginSwagLabs(username: string, password: string): Promise<void> {
        console.log(`Login with username: ${username} and password: ${password}`);
        await this.emailId.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
    }

    async isInvalidloginErrorMessageVisibleSwagLabs(): Promise<boolean> {

        // console.log('Error message:', await this.page.locator('body').innerText());

        // console.log('Locator count:', await this.sloginErrorMessage.count());

        await this.sloginErrorMessage.waitFor({ state: 'visible', timeout: 30000 });

        return await this.sloginErrorMessage.isVisible();
    }





    //-------------------ORangeHRM------------------------------------
    // 3. public Page actions: features(behavior) of the page the form of methods / Encapsulated actions
    async goToLoginPage(): Promise<void> {
        await this.page.goto('web/index.php/auth/login');
    }
    async getloginpageTitle(): Promise<string> {
        return await this.page.title();
    }

    async isForgotPasswordLinkVisible(): Promise<boolean> {
        await this.forgotPasswordLink.waitFor({ state: 'visible' });
        return await this.forgotPasswordLink.isVisible();
    }
    // async isForgotPasswordLinkVisible(): Promise<boolean> {
    //     console.log('URL:', this.page.url());
    //     console.log('Count:', await this.forgotPasswordLink.count());
    //     console.log('Visible:', await this.forgotPasswordLink.isVisible());

    //     return await this.forgotPasswordLink.isVisible();
    // }

    async doLogin(username: string, password: string): Promise<void> {
        console.log(`Login with username: ${username} and password: ${password}`);
        await this.emailId.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
    }

    async isInvalidloginErrorMessageVisible(): Promise<boolean> {
        await this.loginErrorMessage.waitFor({ state: 'visible' });
        return await this.loginErrorMessage.isVisible();
    }

    async isSuccessloginValidationVisible(): Promise<string> {
        await this.SuccessloginValidation.waitFor({ state: 'visible' });
        let homePageHeading = await this.SuccessloginValidation.textContent();
        return homePageHeading ?? '';
    }


}