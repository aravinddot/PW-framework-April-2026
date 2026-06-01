import {CommonPage} from "./commonPage";
import {Page} from "playwright";
import {expect} from "playwright/test";

export class UsersPage extends CommonPage {

    constructor(page: Page) {
        super(page)
    }


    async validateErrMessage() {
        await this.page.getByRole('button', { name: 'add_circle_outline Add' }).waitFor({ state: 'visible', timeout: 60000 })
        await this.page.getByRole('button', { name: 'add_circle_outline Add' }).click()
        await this.page.getByText('Add Application User', {exact: true}).waitFor({ state: 'visible', timeout: 60000 })
        await this.page.getByRole('button', { name: 'save Save' }).click()
        await expect(this.page.getByText('Email is required')).toBeVisible()
    }





}