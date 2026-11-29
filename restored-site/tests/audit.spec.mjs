import {test,expect} from '@playwright/test';
async function enter(page){await page.goto('/');await page.getByRole('button',{name:'Enter the office',exact:true}).click();}
test('exit remains reachable, resume preserves work, completed runs offer review or a fresh run',async({page})=>{
 await enter(page);await page.getByRole('button',{name:/Open the live funnel/}).click();
 await expect(page.getByRole('heading',{name:'Analytics lab',exact:true})).toBeInViewport();
 await page.getByRole('button',{name:'Save and exit to title',exact:true}).click();
 await page.getByRole('button',{name:'Resume mission',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Analytics lab',exact:true})).toBeVisible();
 await page.getByRole('button',{name:/Trace the launch cohort/}).click();await page.getByRole('button',{name:/Run a 10% pilot/}).click();
 await page.getByRole('button',{name:'Save and exit to title',exact:true}).click();
 await expect(page.getByRole('button',{name:'Resume mission',exact:true})).toHaveCount(0);
 await page.getByRole('button',{name:'Review completed mission',exact:true}).click();
 await expect(page.getByRole('heading',{name:'A smaller blast radius',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Save and exit to title',exact:true}).click();
 await page.getByRole('button',{name:'Start a new run',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Dasha’s office',exact:true})).toBeVisible();
 await page.keyboard.press('End');
 await expect(page.getByRole('button',{name:'Save and exit to title',exact:true})).toBeInViewport();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
test('blocked saves are reported while the mission remains playable',async({page})=>{
 await page.addInitScript(()=>{Storage.prototype.setItem=function(){throw new DOMException('blocked','QuotaExceededError');};});
 await enter(page);await page.getByRole('button',{name:/Call Inez in Research/}).click();
 await expect(page.getByRole('status')).toContainText('Progress cannot be saved');
 await expect(page.getByRole('heading',{name:'Research lab',exact:true})).toBeVisible();
});
test('sound off stops both ambient audio and the previous action effect',async({page})=>{
 await page.addInitScript(()=>{window.__playingAudio=new Set();HTMLMediaElement.prototype.play=function(){window.__playingAudio.add(this);return Promise.resolve();};HTMLMediaElement.prototype.pause=function(){window.__playingAudio.delete(this);};});
 await enter(page);await page.getByRole('button',{name:'Sound off',exact:true}).click();
 await page.getByRole('button',{name:/Open the live funnel/}).click();
 await expect.poll(()=>page.evaluate(()=>window.__playingAudio.size)).toBeGreaterThan(0);
 await page.getByRole('button',{name:'Sound on',exact:true}).click();
 await expect.poll(()=>page.evaluate(()=>window.__playingAudio.size)).toBe(0);
});
