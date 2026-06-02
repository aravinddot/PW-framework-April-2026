import { CommonPage } from './commonPage'
import { Page } from 'playwright'
import { expect } from 'playwright/test'


export class ClaimsPage extends CommonPage {

    constructor(page: Page) {
        super(page)
    }


    async verifyHeaders(headers: string[]) {
        await this.page.locator('.rzi-circle-o-notch').waitFor({ state: 'detached', timeout: 60000 })
        for(const header of headers) [
            await expect(this.page.locator('thead th').getByText(header)).toBeVisible()
        ]
    }

    async enterInputInSearchField() {
        await this.page.locator('.rzi-circle-o-notch').waitFor({ state: 'detached', timeout: 60000 })
        await this.page.getByRole('textbox', { name: 'Search' }).fill('00001')
        await this.page.getByRole('textbox', { name: 'Search' }).press('Enter')
        await this.page.locator('.rzi-circle-o-notch').waitFor({ state: 'detached', timeout: 60000 })
        await this.page.locator('tbody tr td:first-child').first().waitFor({ state: 'visible', timeout: 120000 })
        const claimsFilteredData = await this.page.locator('tbody tr td:first-child').allInnerTexts()
        console.log(claimsFilteredData)
    }

}