import {expect, test} from '@playwright/test';
import {mkdir} from 'node:fs/promises';

test('first load, briefing, paths, endings, persistence, and replay', async ({page}, info) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', res => { if (res.status() >= 400) errors.push(res.status() + ' ' + res.url()); });
  const dest = process.env.DARIA_QA_DIR || 'test-results/screenshots';
  await mkdir(dest,{recursive:true});
  const capture = (name) => page.screenshot({path:dest+'/'+info.project.name+'-'+name+'.png',animations:'disabled'});
  await page.goto('./');
  await expect(page.getByRole('heading',{name:'The numbers look good.'})).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await capture('landing');
  await page.getByRole('link',{name:/Read the briefing/}).click();
  await page.getByRole('button',{name:/Enter the office/}).click();
  await expect(page.getByRole('heading',{name:'Dasha’s office'})).toBeFocused();
  await expect(page.locator('.world-metric strong')).toHaveText('100,000');
  await capture('office');
  await page.getByRole('button',{name:/Open the live funnel/}).click();
  await expect(page.getByRole('heading',{name:'Analytics lab'})).toBeVisible();
  await expect(page.locator('.world-metric strong')).toHaveText('60,000');
  await expect(page.locator('.stat-0 b')).toHaveText('64');
  await page.reload();
  await page.getByRole('button',{name:/Resume mission/}).click();
  await expect(page.getByRole('heading',{name:'Analytics lab'})).toBeVisible();
  if (info.project.name === 'desktop') await page.keyboard.press('1');
  else await page.getByRole('button',{name:/Trace the launch cohort/}).tap();
  await expect(page.getByText(/10,000 returned/)).toBeVisible();
  await page.getByRole('button',{name:/Run a 10% pilot/}).click();
  await expect(page.getByRole('heading',{name:'A smaller blast radius'})).toBeVisible();
  await expect(page.locator('.world-metric strong')).toHaveText('10%');
  await expect(page.getByRole('heading',{name:'Debrief'})).toBeVisible();
  await capture('pilot');
  await page.getByRole('button',{name:/Play again/}).click();
  await page.getByRole('button',{name:/Call Inez in Research/}).click();
  await expect(page.getByRole('heading',{name:'Research lab'})).toBeVisible();
  await expect(page.locator('.world-metric strong')).toHaveText('6');
  await page.getByRole('button',{name:/Watch the failed sessions/}).click();
  await expect(page.getByText(/stalled after a permission prompt/)).toBeVisible();
  await page.getByRole('button',{name:/Roll out to everyone/}).click();
  await expect(page.getByRole('heading',{name:'A dashboard worth celebrating'})).toBeVisible();
  await expect(page.locator('.world-metric strong')).toHaveText('+38%');
  await capture('rollout');
  await page.getByRole('button',{name:/Play again/}).click();
  await page.getByRole('button',{name:/Open the live funnel/}).click();
  await page.getByRole('button',{name:/Take the aggregate/}).click();
  await page.getByRole('button',{name:/Hold overnight/}).click();
  await expect(page.getByRole('heading',{name:'One night bought back'})).toBeVisible();
  await expect(page.locator('.world-metric strong')).toHaveText('0%');
  await expect(page.locator('.deck')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth === window.innerWidth)).toBeTruthy();
  expect(errors).toEqual([]);
});

test('debrief follows the evidence on completion, review and replay', async ({page}) => {
  await page.goto('./');
  await page.getByRole('link', {name: /Read the briefing/}).click();
  await page.getByRole('button', {name: /Enter the office/}).click();
  await page.getByRole('button', {name: /Call Inez in Research/}).click();
  await page.getByRole('button', {name: /Take Inez’s report to Release/}).click();
  await page.getByRole('button', {name: /Hold overnight/}).click();

  const debrief = page.getByRole('complementary').filter({has: page.getByRole('heading', {name: 'Debrief'})});
  async function checkReportDebrief() {
    await expect(page.getByRole('heading', {name: 'One night bought back'})).toBeVisible();
    await expect(debrief.getByText(/^Initial research report reviewed/)).toBeVisible();
    await expect(debrief.getByText(/trigger, prevalence/)).toBeVisible();
    await expect(debrief.getByText(/opportunity cost/)).toBeVisible();
    await debrief.getByText('Decision and next step', {exact: true}).click();
    await expect(debrief.getByText(/Inspect the recordings and reproduce setup/)).toBeVisible();
  }
  await checkReportDebrief();

  await page.reload();
  await page.getByRole('button', {name: /Review completed mission/}).click();
  await checkReportDebrief();

  await page.getByRole('button', {name: /Play again/}).click();
  await page.getByRole('button', {name: /Call Inez in Research/}).click();
  await page.getByRole('button', {name: /Watch the failed sessions/}).click();
  await page.getByRole('button', {name: /Hold overnight/}).click();
  await expect(page.getByRole('heading', {name: 'One night bought back'})).toBeVisible();
  await expect(debrief.getByText(/^Setup stall observed/)).toBeVisible();
  await expect(debrief.getByText(/failure rate across/)).toBeVisible();
  await expect(debrief.getByText(/^Initial research report reviewed/)).toHaveCount(0);
});

test('completed mission presents evidence and next step before replay', async ({page},info) => {
  await page.goto('./');
  await page.getByRole('button', {name: /Enter the office/}).click();
  await page.getByRole('button', {name: /Call Inez in Research/}).click();
  await page.getByRole('button', {name: /Watch the failed sessions/}).click();
  await page.getByRole('button', {name: /Hold overnight/}).click();
  const heading = page.getByRole('heading', {name:'One night bought back'});
  const debrief = page.getByRole('complementary').filter({has:page.getByRole('heading',{name:'Debrief'})});
  const replay = page.getByRole('button', {name:/Play again/});
  await expect(heading).toBeFocused();
  await expect(debrief.getByText(/^Setup stall observed/)).toBeVisible();
  const order = await page.evaluate(() => {
    const evidence = document.querySelector('.evidence');
    const replay = document.querySelector('.ending-actions');
    const e = evidence.getBoundingClientRect();
    const r = replay.getBoundingClientRect();
    return {mobile: innerWidth <= 700, before: Boolean(evidence.compareDocumentPosition(replay) & Node.DOCUMENT_POSITION_FOLLOWING), gap: r.top-e.bottom};
  });
  expect(order.before, 'evidence should come before the reset action in DOM and screen-reader order').toBe(true);
  if (order.mobile) expect(order.gap, 'mobile evidence should be fully above the reset action').toBeGreaterThanOrEqual(0);
  await page.keyboard.press('Tab');
  await expect(debrief.getByText('Decision and next step', {exact:true})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(debrief.getByText(/Check prevalence by cohort and device/)).toBeVisible();
  await expect(replay).toBeVisible();
  if (process.env.DARIA_QA_DIR) {
    await mkdir(process.env.DARIA_QA_DIR,{recursive:true});
    await page.screenshot({path:process.env.DARIA_QA_DIR+'/'+info.project.name+'-debrief-ordered.png',animations:'disabled',fullPage:true});
  }
});
