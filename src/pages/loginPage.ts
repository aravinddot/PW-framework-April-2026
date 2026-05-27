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

    constructor(page: Page) {
        this.page = page;
        this.userName = page.getByRole('textbox', { name: 'Username' });
        this.passWord = page.getByRole('textbox', { name: 'Password' });
        this.loginBtn = page.getByRole('button', { name: 'Login' })
        this.homePageUrl = "https://testcms.reco-claims.ca"
        this.profileIcon = page.locator('[class="rz-menu rz-profile-menu"]')
    }


    async userLogin() {
        await this.page.goto('https://testcms.reco-claims.ca/Login')
        await this.userName.fill('info+programmanager@xlgclaims.com')
        await this.passWord.fill('Test1234!')
        await this.loginBtn.click()
        await this.page.waitForURL(this.homePageUrl, { timeout: 60000 })
        await this.profileIcon.waitFor({ state: 'visible', timeout: 60000 })
        await expect(this.profileIcon).toBeVisible()
    }






}