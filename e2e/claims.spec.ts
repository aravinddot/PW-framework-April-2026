import {test} from '../src/config/fixture'
import { ClaimsPage } from '../src/pages/claimsPage'
import { claimsPageHeader } from '../src/constants/constants'


test.describe('Claims Page Tests', ()=> {

    let claimsPage: ClaimsPage

    test.beforeEach(async ({pageWithLogin})=> {
        claimsPage = new ClaimsPage(pageWithLogin)
    })


    test('Verify validation when required fields are empty', async() => {
       await claimsPage.verifyHeaders(claimsPageHeader)
    })






})