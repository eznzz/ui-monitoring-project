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

test("namespace and legacy theme migration",async({page})=>{
 await page.addInitScript(()=>{if(!localStorage.getItem("umds-theme"))localStorage.setItem("vms-theme","dark");});await page.goto("/components/");await expect(page.locator("body")).toHaveClass(/dark/);expect(await page.evaluate(()=>localStorage.getItem("umds-theme"))).toBe("dark");
 expect(await page.evaluate(()=>["Basic","Advanced","Structural","Files","Interaction","Patterns"].every(n=>window["UMDS"+n]&&window["UMDS"+n]===window["VMS"+n]))).toBe(true);
 await page.addStyleTag({url:"/tokens/legacy-vms.css"});expect(await page.evaluate(()=>{const s=getComputedStyle(document.body);return s.getPropertyValue("--vms-color-primary").trim()===s.getPropertyValue("--umds-color-primary").trim()&&s.getPropertyValue("--umds-color-primary").trim()==="#81B4F1";})).toBe(true);
 await page.locator("#theme-toggle").click();expect(await page.evaluate(()=>[localStorage.getItem("umds-theme"),localStorage.getItem("vms-theme")])).toEqual(["light","light"]);
});

test("picker semantics, multi-open accordion and free icons",async({page})=>{await page.goto("/components/");const auto=page.locator("#adv-auto-input"),combo=page.locator("#adv-combo-input");await auto.fill("Custom station");await auto.press("Tab");await expect(auto).toHaveValue("Custom station");await expect(page.locator("#adv-auto-status")).toContainText("Custom station");await combo.fill("Invalid station");await combo.press("Tab");await expect(combo).toHaveValue("");await page.locator("#adv-combo .umds-picker-toggle").click();await expect(page.locator("#adv-combo-list [role=option]")).toHaveCount(4);await page.locator("#adv-combo-list [role=option]").first().click();await expect(combo).toHaveValue("Aurora");const items=page.locator("#struct-accordion details");await items.nth(1).locator("summary").click();await items.nth(2).locator("summary").click();await expect(page.locator("#struct-accordion details[open]")).toHaveCount(3);await expect(page.locator("#notification-demo .fa-bell")).toHaveCount(1);await expect(page.locator("#context-trigger .fa-ellipsis-vertical")).toHaveCount(1);await expect(page.locator("#pattern-editable")).toHaveCount(0);});

test("combobox disclosure icon and flat radius specimens",async({page})=>{await page.goto("/components/");const toggle=page.locator("#adv-combo .umds-picker-toggle");await expect(toggle.locator(".fa-chevron-down")).toHaveCount(1);await toggle.click();await expect(toggle).toHaveAttribute("aria-expanded","true");await expect(toggle.locator(".fa-chevron-up")).toHaveCount(1);await page.locator("#adv-combo-input").press("Escape");await expect(toggle).toHaveAttribute("aria-expanded","false");await expect(toggle.locator(".fa-chevron-down")).toHaveCount(1);const specimens=page.locator("#foundations .foundation-sample[style*='border-radius']");await expect(specimens).toHaveCount(4);for(const el of await specimens.all())await expect(el).toHaveCSS("box-shadow","none");});

for(const dark of [false,true])test("flat UI visual review "+(dark?"dark":"light"),async({page},info)=>{await page.addInitScript(d=>localStorage.setItem("umds-theme",d?"dark":"light"),dark);for(const width of [390,1280]){await page.setViewportSize({width,height:900});await page.goto("/");await page.evaluate(()=>document.fonts.ready);await expect(page.locator(".topbar")).toHaveCSS("box-shadow","none");for(const card of await page.locator(".content__card").all())await expect(card).toHaveCSS("box-shadow","none");await info.attach("dashboard-"+width,{body:await page.screenshot({animations:"disabled",fullPage:true}),contentType:"image/png"});await page.goto("/components/");await page.evaluate(()=>document.fonts.ready);await expect(page.locator("#foundations .panel").first()).toHaveCSS("box-shadow","none");await info.attach("foundations-"+width,{body:await page.locator("#foundations").screenshot({animations:"disabled"}),contentType:"image/png"});await page.locator("#adv-combo .umds-picker-toggle").click();await info.attach("combobox-"+width,{body:await page.locator("#combobox").screenshot({animations:"disabled"}),contentType:"image/png"});await page.locator("#adv-combo-input").press("Escape");await page.locator("#struct-accordion details").nth(1).locator("summary").click();await info.attach("accordion-"+width,{body:await page.locator("#accordion").screenshot({animations:"disabled"}),contentType:"image/png"});await page.locator(".umds-notification-trigger").click();await info.attach("notifications-"+width,{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});await page.keyboard.press("Escape");await page.locator("#context-trigger").click();await info.attach("context-"+width,{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});await page.keyboard.press("Escape");}});

for(const route of ["/modules/auth/login.html","/modules/platform/index.html","/modules/tenant/index.html","/modules/tenant/vessel.html"])for(const theme of ["light","dark"])test("consumer "+route+" "+theme,async({page})=>{await page.setViewportSize({width:390,height:844});const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.addInitScript(t=>localStorage.setItem("vms-theme",t),theme);const response=await page.goto(route);expect(response.ok()).toBe(true);await expect(page.locator("body")).toBeVisible();expect(errors).toEqual([]);});
