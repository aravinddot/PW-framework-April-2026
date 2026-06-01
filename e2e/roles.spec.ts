import { RolesPage } from '../src/pages/rolesPage'
import {test} from '../src/config/fixture'


test.describe('Roles Page Tests', ()=> {

    let rolesPage: RolesPage

    test.beforeEach(async ({pageWithLogin})=> {
        rolesPage = new RolesPage(pageWithLogin)
    })


    test('Verify user can open Add Application Role popup', async()=> {
        await rolesPage.navigateViaHomePage('Administrator', 'Roles')
        await rolesPage.verifyRolesPage()
        await rolesPage.verifyAddApplicationPopup()
    })

    test('Verify the user can create a new role', async() => {
        await rolesPage.navigateViaHomePage('Administrator', 'Roles')
        await rolesPage.verifyRolesPage()
        await rolesPage.verifyAddApplicationPopup()
        await rolesPage.createNewRoles()


    })







})