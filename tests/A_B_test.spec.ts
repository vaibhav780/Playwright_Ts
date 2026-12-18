import {test,Page,expect} from '@playwright/test'

test('A/B testing',async({page})=>{
    await page.goto('http://localhost:3000/abtest');

    await expect(page.getByRole('heading',{name:'No A/B Test'})).toBeVisible();
    await expect(page.locator('p')).toContainText('split testing')



});