import {test} from '../src/config/fixture'
import { ClaimsPage } from '../src/pages/claimsPage'
// import { claimsPageHeader } from '../src/constants/constants'
import testData from '../src/testData/JsonFiles/testData.json'

const {claimsPageHeader} = testData


test.describe('Claims Page Tests', ()=> {

    let claimsPage: ClaimsPage

    test.beforeEach(async ({pageWithLogin})=> {
        claimsPage = new ClaimsPage(pageWithLogin)
    })


    test('Verify validation when required fields are empty', async() => {
       await claimsPage.verifyHeaders(claimsPageHeader)
    })

    test('verify the user can able to filter the values', async() => {
        test.setTimeout(320000)
        await claimsPage.enterInputInSearchField()



    })






})