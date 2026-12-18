import {test as base} from '@playwright/test'
import {shopLoginPage} from '../pages/ShopLoginPage';


type myfixture = {
    authorizedpage :shopLoginPage;
}

export const logintest = base.extend<myfixture>({
    authorizedpage:async ({page},use) => {
       const loginpage=new shopLoginPage(page);
       await loginpage.goto();
       await loginpage.Login('customer@example.com','ShopPass123!'); 
       await use(loginpage);
    }


});