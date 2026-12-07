import { Page } from "@playwright/test";



export class BasePage {

    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }


        // App common function page
        async takeScreenshot(filename: string) {
          return await this.page.screenshot({
                fullPage: true,
                path: `reports/screenshots/${filename}.png` });
        }



}