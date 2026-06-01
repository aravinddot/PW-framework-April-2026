import { Page } from "playwright";
import { expect } from "playwright/test";
import { CommonPage } from "./commonPage";
import { RolesPageInterface } from "../types/interface";



export class RolesPage extends CommonPage implements RolesPageInterface {

    page: Page

    constructor(page: Page) {
        super(page)
        this.page = page
    }


    async verifyRolesPage() {
        await this.page.waitForURL('https://testcms.reco-claims.ca/application-roles', { timeout: 60000 })
        await this.page.getByRole('heading', { name: 'Roles' }).waitFor({ state: 'visible', timeout: 60000 })
        await expect(this.page.getByRole('heading', { name: 'Roles' })).toBeVisible()
    }

    async verifyAddApplicationPopup() {
        await this.page.getByRole('button', { name: 'add_circle_outline Add' }).waitFor({ state: 'visible', timeout: 60000 })
        await this.page.getByRole('button', { name: 'add_circle_outline Add' }).click()
        await this.page.locator('[name="Name"]').waitFor({ state: 'visible', timeout: 60000 })
        await expect(this.page.locator('[name="Name"]')).toBeVisible()
        await expect(this.page.getByRole('button', {name: 'Save'})).toBeVisible()
        await expect(this.page.getByRole('button', {name: 'Cancel'})).toBeVisible()

    }

    async createNewRoles() {
        const randomNum = await this.randomNumber()
        await this.page.locator('[name="Name"]').fill(`Test_${randomNum}`)
        await this.page.getByRole('button', { name: 'save Save' }).click()
    }




}