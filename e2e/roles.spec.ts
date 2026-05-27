
import { CommonPage } from '../src/pages/commonPage'
import { RolesPage } from '../src/pages/rolesPage'
import {test} from '../src/config/fixture'


test.describe('Roles Page Tests', ()=> {


    test('Verify user can open Add Application Role popup', async({pageWithLogin})=> {
        
        const common = new CommonPage(pageWithLogin)
        await common.navigateViaHomePage()
        const roles = new RolesPage(pageWithLogin)
        await roles.verifyRolesPage()
        await roles.verifyAddApplicationPopup()
    

    })







})