import {test as baseTest, Page} from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import { LoginFixtures } from '../types/types'


export const test = baseTest.extend<LoginFixtures>({
    pageWithLogin: async({page}, use)=> {
        const login = new LoginPage(page)
        await login.userLogin()
        await use(page)
    }
})