const {test,expect}=require('@playwright/test');
const ids=["overview","company","databases","provisioning","services","licenses","backups","updates","audit","settings"];
for(const width of [390,1280])for(const dark of [false,true])test('operator sections '+width+' '+dark,async({page},info)=>{
 await page.setViewportSize({width,height:900});
 await page.addInitScript(d=>{localStorage.setItem('umds-theme',d?'dark':'light');localStorage.setItem('vms-theme',d?'dark':'light')},dark);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 expect((await page.goto('/modules/operator/index.html')).ok()).toBeTruthy();
 await expect(page.locator('#operator-overview')).toBeVisible();
 await expect.poll(()=>page.locator('body').evaluate(e=>e.classList.contains('dark'))).toBe(dark);
 for(const id of ids){await page.evaluate(id=>location.hash=id,id);await expect(page.locator('#operator-'+id)).toBeVisible();await expect(page.locator('[data-operator-section][aria-current=page]')).toHaveCount(1);await expect(page.locator('[data-operator-section='+id+']')).toHaveAttribute('aria-current','page');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();}
 await page.locator('#operator-refresh').click();await expect(page.locator('#operator-feedback')).toContainText('Серверные запросы не выполнялись');
 await page.evaluate(()=>location.hash='overview');await expect(page.locator('#operator-overview')).toBeVisible();
 await info.attach('operator-overview',{body:await page.screenshot({animations:'disabled'}),contentType:'image/png'});
 expect(errors).toEqual([]);
});
