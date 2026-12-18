import {test,expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';




test.describe('Login Test ',()=>{
    test('Positive Flow',async({page})=>{
        const loginpage=new LoginPage(page);
      await  loginpage.goto();
      await  loginpage.Login('tomsmith','SuperSecretPassword!');

      await expect(loginpage.logoutbtn).toBeVisible();
    });
})