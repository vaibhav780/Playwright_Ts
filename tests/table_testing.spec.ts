import {test,Page,Locator,expect} from '@playwright/test';
import {Eyes, Target} from '@applitools/eyes-playwright';
test('Table Test',async({page})=>{
    await page.goto('http://localhost:3000/tables');

    const table = page.locator('#table1');
    const header = table.locator('thead');

    const row = await table.locator('tbody tr');

    const rowcount = await row.count();
        console.log(rowcount)

    var due =new Array();
    for(let i=0;i<=rowcount-1;i++){
       const value= await row.nth(i).locator('td').nth(3).textContent();
       const numvalue = parseFloat((value ?? '').replace(/[$,]/g,'').trim());
       due.push(numvalue);
    }
    console.log(due)
    var duesort = due.sort();
    console.log(duesort)
    if(due == duesort){
        console.log('its sorted');

    }else{
        console.log('not sorted');
    }





});