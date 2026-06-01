import { Page } from "playwright"

declare global {

    type LoginFixtures = {
        pageWithLogin: Page
    }
}