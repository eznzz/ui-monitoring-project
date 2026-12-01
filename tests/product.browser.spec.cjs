const {test,expect}=require("@playwright/test");
const widths=[320,360,375,390,428,600,768,1024,1280,1440,1920];
const routes=[
 ["login","/modules/auth/login.html","#login-form"],
 ["platform","/modules/platform/index.html#dashboard","#platform-dashboard"],
 ["tenant","/modules/tenant/index.html?tenant=tenant_db_000001#dashboard","#tenant-dashboard"],
 ["vessel","/modules/tenant/vessel.html?tenant=tenant_db_000001","#ship-shipName"]
];
async function theme(page,dark){
 await page.evaluate(d=>{localStorage.setItem("umds-theme",d?"dark":"light");localStorage.setItem("vms-theme",d?"dark":"light");},dark);
}
async function assertTheme(page,dark){
 await expect.poll(()=>page.locator("body").evaluate(el=>el.classList.contains("dark"))).toBe(dark);
 const c=await page.evaluate(()=>{const s=getComputedStyle(document.body);return [s.getPropertyValue("--umds-color-primary").trim(),s.getPropertyValue("--vms-color-primary").trim()];});
 expect(c).toEqual(Array(2).fill(dark?"#81B4F1":"#24518F"));
}
async function geometry(page,label){
 const report=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,body:document.body.scrollWidth,offenders:[...document.querySelectorAll("main *, .content *")].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&r.right>innerWidth+1;}).slice(0,12).map(e=>({id:e.id,class:e.getAttribute("class")}))}));
 expect(report.scroll,label+" "+JSON.stringify(report)).toBeLessThanOrEqual(report.width+1);
}
async function screenshot(page,info,name,fullPage=false){
 await page.evaluate(()=>document.fonts.ready);
 await info.attach(name,{body:await page.screenshot({animations:"disabled",fullPage}),contentType:"image/png"});
}
for(const [name,route,ready] of routes)for(const width of widths)for(const dark of [false,true]){
 test("product "+name+" "+width+" "+(dark?"dark":"light"),async({page},info)=>{
  await page.setViewportSize({width,height:900});const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.addInitScript(d=>{localStorage.setItem("umds-theme",d?"dark":"light");localStorage.setItem("vms-theme",d?"dark":"light");},dark);
  const response=await page.goto(route);expect(response.ok()).toBe(true);await expect(page.locator(ready)).toBeVisible();
  await assertTheme(page,dark);await geometry(page,name);
  if([390,1280].includes(width))await screenshot(page,info,name+"-"+width+"-"+(dark?"dark":"light"));
  if(name==="platform"){for(const section of ["companies","modules","keys","principles"]){await page.goto("/modules/platform/index.html#"+section);await expect(page.locator('[data-platform-section="'+section+'"][aria-current="page"]')).toHaveCount(1);await geometry(page,"platform "+section);if([390,1280].includes(width))await screenshot(page,info,"platform-"+section+"-"+width);}}
  if(name==="tenant"){for(const section of ["users","vessels","licenses"]){await page.goto("/modules/tenant/index.html?tenant=tenant_db_000001#"+section);await expect(page.locator('[data-tenant-section="'+section+'"][aria-current="page"]')).toHaveCount(1);await geometry(page,"tenant "+section);if([390,1280].includes(width))await screenshot(page,info,"tenant-"+section+"-"+width);}}
  expect(errors).toEqual([]);
 });
}
for(const dark of [false,true])for(const width of [390,1280])test("product mock navigation forms dialogs "+width+" "+(dark?"dark":"light"),async({page},info)=>{
 await page.setViewportSize({width,height:900});const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/");await theme(page,dark);await page.goto(routes[0][1]);await assertTheme(page,dark);
 // Real UI toggle, persistence across both theme APIs, no real credentials.
 await page.locator("[data-theme-toggle]").click();await assertTheme(page,!dark);
 await page.locator('#login-form [value=platform]').check();await page.locator('#login-form button[type=submit]').click();await expect(page).toHaveURL(/platform\/index\.html/);await assertTheme(page,!dark);
 await page.locator('.mp-dashboard-tile[data-platform-section=companies]').click();await expect(page.locator("#platform-work-area")).toBeVisible();
 await page.locator("#add-company-button").click();await expect(page.locator("#company-dialog")).toBeVisible();await expect(page.locator("#new-company-name")).toBeFocused();await geometry(page,"company dialog");
 await page.locator("#company-form button[type=submit]").click();await expect(page.locator("#company-form-error")).toContainText("Укажите");
 await screenshot(page,info,"company-dialog");await page.keyboard.press("Escape");await expect(page.locator("#company-dialog")).toBeHidden();
 await page.locator("#add-company-button").click();await page.locator("#new-company-name").fill("QA Demo Company");await page.locator("#company-object-types").selectOption("vessels");await page.locator("#company-form button[type=submit]").click();await expect(page.locator("#company-dialog")).toBeHidden();await expect(page.locator("#company-list")).toContainText("QA Demo Company");
 await page.locator("#delete-company-button").click();await expect(page.locator(".mp-confirm-dialog")).toBeVisible();await expect(page.locator(".mp-confirm-dialog [value=cancel]")).toBeFocused();await screenshot(page,info,"confirm-dialog");await page.keyboard.press("Escape");await expect(page.locator(".mp-confirm-dialog")).toHaveCount(0);await expect(page.locator("#company-list")).toContainText("QA Demo Company");
 await page.locator("#open-tenant").click();await expect(page).toHaveURL(/tenant\/index\.html/);await assertTheme(page,!dark);
 await page.goto("/modules/tenant/index.html?tenant=tenant_db_000002#users");await page.locator("#add-user-button").click();await expect(page.locator("#user-dialog")).toBeVisible();await expect(page.locator("#tenant-user-name")).toBeFocused();await geometry(page,"user dialog");
 await page.locator("#tenant-user-name").fill("QA Demo User");await page.locator("#tenant-user-email").fill("qa@example.invalid");await page.locator("#tenant-user-password").fill("mock-only-123");await page.locator("#tenant-user-password-confirm").fill("mock-only-456");await page.locator("#tenant-user-role").selectOption("office");
 await page.locator("#tenant-user-form button[type=submit]").click();await expect(page.locator("#user-form-error")).toContainText("не совпадает");await screenshot(page,info,"user-dialog");
 await page.locator("#tenant-user-password-confirm").fill("mock-only-123");await page.locator("#tenant-user-form button[type=submit]").click();await expect(page.locator("#user-dialog")).toBeHidden();await expect(page.locator("#tenant-user-list")).toContainText("QA Demo User");
 expect(await page.evaluate(()=>localStorage.getItem(MP.KEY))).not.toContain("mock-only-123");
 await page.goto("/modules/tenant/index.html?tenant=tenant_db_000002#vessels");await page.locator("#add-vessel-button").click();await expect(page.locator("#ship-shipName")).toBeVisible();await assertTheme(page,!dark);
 await page.locator("#vessel-particulars-form button[type=submit]").click();await expect(page.locator("#editor-feedback")).toContainText("Ship");
 await page.locator("#ship-shipName").fill("QA Demo Vessel");await page.locator("#ship-imo").fill("1234567");await page.locator("#hold-add").click();await expect(page.locator(".mp-hold-card")).toHaveCount(1);await page.locator('[data-hold-key=holdDeck]').fill("1A");await page.locator("#vessel-particulars-form button[type=submit]").click();await expect(page.locator("#editor-feedback")).toContainText("сохранена");
 await page.reload();await expect(page.locator("#ship-shipName")).toHaveValue("QA Demo Vessel");await expect(page.locator('[data-hold-key=holdDeck]')).toHaveValue("1A");await geometry(page,"vessel editor");await screenshot(page,info,"vessel-saved");
 await page.locator("#editor-back").click();await expect(page.locator("#tenant-vessel-list")).toContainText("QA Demo Vessel");await assertTheme(page,!dark);
 await page.goto("/components/");await assertTheme(page,!dark);expect(errors).toEqual([]);
});
test("product mobile shell keyboard",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto(routes[1][1]);await expect(page.locator("#sidebar")).toHaveJSProperty("inert",true);
 await page.locator("#burger").click();await expect(page.locator("#sidebar")).toHaveJSProperty("inert",false);await page.keyboard.press("Escape");await expect(page.locator("#sidebar")).toHaveJSProperty("inert",true);await expect(page.locator("#burger")).toBeFocused();
});
