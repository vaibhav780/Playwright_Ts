import {Page,Locator} from '@playwright/test'

export class shopLoginPage{
    readonly page :Page;
    readonly username:Locator;
    readonly password :Locator;
    readonly loginbtn :Locator;
    readonly logoutbtn : Locator;

    constructor(page:Page){
        this.page = page;
        this.username = page.locator('#login-email');
        this.password = page.locator('#login-password');
        this.loginbtn = page.getByRole('button',{name:'Sign In'});
        this.logoutbtn = page.locator('#logout-btn');
    }

    async goto(){
        await this.page.goto('http://localhost:3000/shop/account');
    }


    async Login(username : string, password : string){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginbtn.click();
    }

    async Logout(){
        await this.logoutbtn.click();
    }
}