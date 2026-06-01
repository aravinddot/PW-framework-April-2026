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

}