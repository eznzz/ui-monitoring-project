const {test,expect}=require("@playwright/test");
test("catalog interactions and keyboard",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/components/");
 const row=page.locator("#table-body input").first();await row.focus();await row.press("Space");await expect(row).toBeFocused();await expect(row).toBeChecked();
 await page.locator("#table-pagination button[aria-label='Страница 2']").click();
 await expect(page.locator("#table-pagination [aria-current=page]")).toHaveText("2");
 await page.locator("#table-search").fill("not-present");await expect(page.locator("#table-body")).toContainText("ничего не найдено");
 await page.locator("#basic-comment").fill("test");await expect(page.locator("#basic-comment-count")).toHaveText("4 / 500");
 await page.locator("#adv-combo-input").fill("Aur");await page.locator("#adv-combo-input").press("Enter");await expect(page.locator("#adv-combo-input")).toHaveValue("Aurora");
 await page.locator("#adv-menu-button").click();await page.keyboard.press("Escape");await expect(page.locator("#adv-menu-button")).toBeFocused();
 await page.locator("#pattern-delete").click();await expect(page.locator("#pattern-confirm [data-cancel]")).toBeFocused();await page.keyboard.press("Escape");await expect(page.locator("#pattern-delete")).toBeFocused();await expect(page.locator("#pattern-result")).toHaveText("Отменено");
 await page.locator("#theme-toggle").click();const theme=await page.locator("#theme-toggle").getAttribute("aria-pressed");await page.reload();await expect(page.locator("#theme-toggle")).toHaveAttribute("aria-pressed",theme);
 expect(errors).toEqual([]);
});
for(const width of [320,360,375,390,428,600,768,1024,1280,1440,1920])test("responsive "+width,async({page})=>{
 await page.setViewportSize({width,height:900});await page.goto("/components/");await expect(page.locator("html")).toBeVisible();
 await page.evaluate(()=>document.fonts.ready);
 const report=await page.evaluate(()=>{
  const viewport=document.documentElement.clientWidth,scrollWidth=document.documentElement.scrollWidth;
  const offenders=[...document.querySelectorAll("body *")].filter(el=>{
   const r=el.getBoundingClientRect();if(!r.width||!r.height||r.right<=viewport+1)return false;
   for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p);if(["auto","scroll","hidden","clip"].includes(s.overflowX)&&p.getBoundingClientRect().right<=viewport+1)return false;}
   return true;
  }).slice(0,25).map(el=>({tag:el.tagName,id:el.id,classes:el.getAttribute("class"),right:Math.round(el.getBoundingClientRect().right),width:Math.round(el.getBoundingClientRect().width)}));
  return {viewport,scrollWidth,offenders};
 });
 expect(report.scrollWidth,JSON.stringify(report,null,2)).toBeLessThanOrEqual(report.viewport+1);
});
test("mobile shell",async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto("/");await expect(page.locator("#sidebar")).toHaveJSProperty("inert",true);await page.locator("#burger").click();await expect(page.locator("#sidebar")).toHaveJSProperty("inert",false);await page.keyboard.press("Escape");await expect(page.locator("#burger")).toBeFocused();});

for(const route of ["/modules/auth/login.html","/modules/platform/index.html","/modules/tenant/index.html","/modules/tenant/vessel.html"])for(const theme of ["light","dark"])test("consumer "+route+" "+theme,async({page})=>{await page.setViewportSize({width:390,height:844});const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.addInitScript(t=>localStorage.setItem("vms-theme",t),theme);const response=await page.goto(route);expect(response.ok()).toBe(true);await expect(page.locator("body")).toBeVisible();expect(errors).toEqual([]);});
