import { Page, Locator } from "playwright"
import { expect } from "playwright/test"
// import testData from '../testData/JsonFiles/testData.json'

// const { homePageUrl } = testData;

export class LoginPage {

    page: Page;
    userName: Locator;
    passWord: Locator;
    loginBtn: Locator
    homePageUrl: string;
    profileIcon: Locator
    baseUrl: string
    userNameValue: string
    passWordValue: string

    constructor(page: Page) {
        this.page = page;
        this.userName = page.getByRole('textbox', { name: 'Username' });
        this.passWord = page.getByRole('textbox', { name: 'Password' });
        this.loginBtn = page.getByRole('button', { name: 'Login' })
        this.homePageUrl = "https://testcms.reco-claims.ca"
        this.profileIcon = page.locator('[class="rz-menu rz-profile-menu"]')
        this.baseUrl = process.env.BASE_URL || ''
        this.userNameValue = process.env.USER_NAME || ''
        this.passWordValue = process.env.PASS_WORD || ''
    }


    async userLogin() {
        await this.page.goto(`${this.baseUrl}/Login`)
        await this.userName.fill(this.userNameValue)
        await this.passWord.fill(this.passWordValue)
        await this.loginBtn.click()
        await this.page.waitForURL(this.homePageUrl, { timeout: 60000 })
        await this.profileIcon.waitFor({ state: 'visible', timeout: 60000 })
        await expect(this.profileIcon).toBeVisible()
    }






}