import{Page,Locator} from '@playwright/test'


export class CheckboxPage{

    readonly page :Page;
    readonly chebx1:Locator;
    readonly chebx2:Locator;
    

    constructor(page:page){
        this.page=page;
        const checkboxes = page.locator('#checkboxes').getByRole('checkbox');
        this.chebx1= checkboxes.nth(0);
        this.chebx2 = checkboxes.nth(1);
    }


    async gotocheckbox(){
        await this.page.goto("http://localhost:3000/checkboxes");
    }


    async checkbox(){
      const c1= await this.chebx1.isChecked();
      const c2 = await this.chebx2.isChecked();
            if(c1){
                await this.chebx2.click();
            }else{
                await this.chebx1.click();
            }

    }

}