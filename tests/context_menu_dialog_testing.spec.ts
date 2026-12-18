import {test,expect,Page,Locator} from '@playwright/test';

test('Context Menu', async({page})=>{
await page.goto('http://localhost:3000/context_menu');

const hotSpot = page.locator('#hot-spot');
  await expect(hotSpot).toBeVisible();

  await hotSpot.click({ button: 'right' });

  page.once('dialog',async(dialog)=>{
     expect(dialog.type()).toBe('alert');
     expect(dialog.message()).toBe('You selected a context menu')
     await dialog.accept();

  });
});