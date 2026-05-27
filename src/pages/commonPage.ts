import { Page } from "playwright";



export class CommonPage {


    page: Page

    constructor(page: Page) {
        this.page = page
    }



    async navigateViaHomePage() {
        await this.page.getByText('Administrator', { exact: true }).waitFor({ state: 'visible', timeout: 60000 })
        await this.page.getByText('Administrator', { exact: true }).click()
        await this.page.getByRole('link', { name: 'Roles' }).waitFor({ state: 'visible', timeout: 60000 })
        await this.page.getByRole('link', { name: 'Roles' }).click()
    }





}