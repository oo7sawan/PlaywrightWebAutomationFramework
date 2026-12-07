import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {

    // Private Locators
    private readonly OpenMenu: Locator;
    private readonly LogoutLink: Locator;
    private readonly HomePageHeader: Locator;
    // private readonly Username: Locator;


    // Constructor of the class ... initialize the locators:


    // ----------------------Swag Labs----------------------
    constructor(page: Page) {
        super(page);
        this.OpenMenu = page.getByRole('button', { name: 'Open Menu' })
        this.HomePageHeader = page.getByText('Products')
        this.LogoutLink = page.getByText('Logout', { exact: true })
    }
    async gethomepageTitle(): Promise<string> {
        return await this.page.title();
    }
    async OpenMenuClick(): Promise<void> {
        await this.OpenMenu.click()
    }

    async isLogoutLinkExist(): Promise<boolean> {
        await this.LogoutLink.waitFor({
            state: 'visible',
            timeout: 10000
        });

        return await this.LogoutLink.isVisible();
    }
     async LogoutClick(): Promise<void> {
        await this.LogoutLink.click();
    }
    
    async gethomePageHeader(): Promise<string> {
        await this.HomePageHeader.waitFor({ state: 'visible' });
        let homePageHeadingSwag = await this.HomePageHeader.textContent();
        return homePageHeadingSwag ?? '';
    }






}
