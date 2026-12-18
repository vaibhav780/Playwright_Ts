import {test,expect} from '@playwright/test';
import {CheckboxPage} from '../pages/Checkbox';

test.describe('Check box test',()=>{
    test('Checkbox1',async({page})=>{
        const Checkboxpage = new CheckboxPage(page);
        await Checkboxpage.gotocheckbox();
        await Checkboxpage.checkbox();
    });
})