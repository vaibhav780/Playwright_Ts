import {expect} from '@playwright/test'
import {logintest as test} from '../fixtures/loginFixture'


test.describe('Login to shop',()=>{
    test('login test',async({authorizedpage})=>{

        
        await expect(authorizedpage.logoutbtn).toBeVisible();

        await authorizedpage.Logout();
        await expect(authorizedpage.loginbtn).toBeVisible();

    });

    test('Logout Test',async({authorizedpage})=>{
        await authorizedpage.Logout();
        await expect(authorizedpage.loginbtn).toBeVisible();
    });

});