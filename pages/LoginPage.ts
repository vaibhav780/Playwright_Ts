import{Page,Locator} from '@playwright/test';

export class LoginPage{

    readonly page :Page;
    readonly username:Locator;
    readonly password:Locator;
    readonly loginbtn:Locator;
    readonly logoutbtn:Locator;

    constructor(page:Page){
        this.page = page;
        this.username=page.getByLabel('username');
        this.password = page.getByLabel('password');
        this.loginbtn = page.getByRole('button',{name:'Login'});
        this.logoutbtn = page.getByRole('link',{name:'Logout'});
    }



    async goto(){
        await this.page.goto("https://the-internet.herokuapp.com/login");
    }

    async Login(username : string,password:string){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginbtn.click();
    }

}

