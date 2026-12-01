const {test,expect}=require('@playwright/test');
const entries=[["central/login.html","login",true],["operator/login.html","login",false],["tenant/login.html","login",true],["central/invitation.html","reviewer",true],["tenant/invitation.html","first-admin",true]];
for(const [path,kind,mfa] of entries){
 for(const width of [390,1280])for(const dark of [false,true])test(path+' '+width+' '+dark,async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.addInitScript(d=>localStorage.setItem('umds-theme',d?'dark':'light'),dark);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  expect((await page.goto('/modules/auth/'+path)).ok()).toBeTruthy();
  await expect(page.locator('#auth-form')).toBeVisible();
  await expect(page.locator('#mfa')).toHaveCount(mfa?1:0);
  expect(await page.locator('body').evaluate(e=>e.classList.contains('dark'))).toBe(dark);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
  if(kind==='login')await page.locator('#username').fill('demo-user');
  await page.locator('#password').fill('fictional-demo-password');
  if(kind==='reviewer')await page.locator('#repeat').fill('fictional-demo-password');
  if(mfa)await page.locator('#mfa').fill('123456');
  await page.locator('button[type=submit]').click();
  await expect(page.locator('#auth-feedback')).toBeVisible();
  await expect(page.locator('#password')).toHaveValue('');
  expect(await page.evaluate(()=>Object.values(localStorage).join(' ').includes('fictional-demo-password'))).toBeFalsy();
  expect(errors).toEqual([]);
 });
}
test('entry catalog links to five screens',async({page})=>{await page.goto('/modules/index.html');await expect(page.getByRole('link',{name:'Открыть экран'})).toHaveCount(5)});
test('reviewer rejects mismatched passwords',async({page})=>{await page.goto('/modules/auth/central/invitation.html');await page.locator('#password').fill('fictional-password-a');await page.locator('#repeat').fill('fictional-password-b');await page.locator('#mfa').fill('123456');await page.locator('button[type=submit]').click();await expect(page.locator('#auth-feedback')).toHaveAttribute('role','alert')});
