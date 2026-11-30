const {test,expect}=require("@playwright/test");
test("map selection and object summary",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/maps/");
 await page.locator("#markers button").first().click();await expect(page.locator("#object-title")).toHaveText("Station A");
 await expect(page.locator("#summary")).toBeVisible();await page.locator("#summary [data-actions] button").first().click();
 await expect(page.locator("#action-feedback")).toContainText("history");await page.locator("#summary [data-close]").click();
 await expect(page.locator("#summary")).toBeHidden();await expect(page.locator("#markers button").first()).toBeFocused();expect(errors).toEqual([]);
});
test("map interface theme and basemap independent",async({page})=>{
 await page.goto("/maps/");await page.locator("#basemap").selectOption("dark");
 const before=await page.locator("#theme").getAttribute("aria-pressed");await page.locator("#theme").click();
 await expect(page.locator("#theme")).toHaveAttribute("aria-pressed",String(before!=="true"));await expect(page.locator("#demo-map")).toHaveAttribute("data-basemap","dark");
});
// Compare pixels within the same browser/run; no platform-specific golden images.
// SVG descendants may retain geometry even when an ancestor has display:none.
async function pixelDiff(page,a,b){
 return page.evaluate(async ({a,b})=>{
  async function decode(data){const image=new Image();image.src="data:image/png;base64,"+data;await image.decode();const canvas=document.createElement("canvas");canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;const ctx=canvas.getContext("2d");ctx.drawImage(image,0,0);return {width:canvas.width,height:canvas.height,pixels:ctx.getImageData(0,0,canvas.width,canvas.height).data};}
  const x=await decode(a),y=await decode(b);if(x.width!==y.width||x.height!==y.height)throw Error("Map screenshot dimensions changed");
  let changed=0;for(let i=0;i<x.pixels.length;i+=4){if(x.pixels[i]!==y.pixels[i]||x.pixels[i+1]!==y.pixels[i+1]||x.pixels[i+2]!==y.pixels[i+2]||x.pixels[i+3]!==y.pixels[i+3])changed++;}
  return changed;
 },{a:a.toString("base64"),b:b.toString("base64")});
}
for(const [control,group,other] of [["tracks","route-layer","zone-layer"],["zones","zone-layer","route-layer"]]){
 test("SVG layer "+group+" hides and restores",async({page},testInfo)=>{
  await page.setViewportSize({width:1280,height:900});
  await page.goto("/maps/");
  const toggle=page.locator("#"+control),layer=page.locator("#"+group),otherLayer=page.locator("#"+other),scene=page.locator("#scene");
  async function capture(name){const png=await scene.screenshot({animations:"disabled",caret:"hide",scale:"css"});await testInfo.attach(group+"-"+name,{body:png,contentType:"image/png"});return png;}
  await expect(toggle).toBeChecked();await expect(layer).toHaveAttribute("data-visible","true");await expect(layer).toHaveCSS("display","inline");await expect(otherLayer).toHaveCSS("display","inline");
  await page.mouse.move(0,0);
  const visible=await capture("visible");
  await toggle.uncheck();await expect(toggle).not.toBeChecked();await expect(layer).toHaveAttribute("data-visible","false");await expect(layer).toHaveAttribute("display","none");await expect(layer).toHaveCSS("display","none");await expect(otherLayer).toHaveCSS("display","inline");
  await page.mouse.move(0,0);
  const hidden=await capture("hidden");
  // An independent reference: remove precisely this group from the rendered scene.
  // Keep the same live DOM node and restore its original position before toggling.
  const slot=await layer.evaluateHandle(el=>{const slot=document.createComment("layer QA reference");el.replaceWith(slot);return {el,slot};});
  let removed;
  try{await expect(layer).toHaveCount(0);removed=await capture("removed-reference");}
  finally{await slot.evaluate(({el,slot})=>slot.replaceWith(el));await slot.dispose();}
  expect(await pixelDiff(page,visible,hidden),"Hiding a layer must visibly change the map").toBeGreaterThan(100);
  expect(await pixelDiff(page,hidden,removed),"Hidden layer must render exactly as if removed").toBe(0);
  await toggle.check();await expect(toggle).toBeChecked();await expect(layer).toHaveAttribute("data-visible","true");await expect(layer).toHaveAttribute("display","inline");await expect(layer).toHaveCSS("display","inline");await expect(otherLayer).toHaveCSS("display","inline");
  await page.mouse.move(0,0);
  const restored=await capture("restored");
  expect(await pixelDiff(page,visible,restored),"Restoring a layer must restore the original pixels").toBe(0);
 });
}
test("map filtering and registry",async({page})=>{
 await page.goto("/maps/");await page.locator("#filter").selectOption("warning");await expect(page.locator("#count")).toHaveText("Объектов: 1");
 await expect(page.locator("#markers button:visible")).toHaveCount(1);await expect(page.locator("#registry button:visible")).toHaveCount(1);
 await page.locator("#registry button:visible").click();await expect(page.locator("#object-title")).toHaveText("Event C");
 await page.locator("#filter").selectOption("offline");await expect(page.locator("#summary")).toBeHidden();
 await page.locator("#filter").selectOption("all");await expect(page.locator("#markers button:visible")).toHaveCount(5);
});
test("map timeline and states",async({page})=>{
 await page.goto("/maps/");await page.locator("#time").fill("1");await expect(page.locator("#time-label")).toHaveText("12:15");
 for(const state of ["loading","empty","error","offline"]){await page.locator("#state").selectOption(state);await expect(page.locator("#map-state")).toBeVisible();}
 await page.locator("#state").selectOption("ready");await expect(page.locator("#map-state")).toBeHidden();
});
test("fullscreen retains object selection and layers",async({page})=>{await page.goto("/maps/");await page.locator("#markers button").first().click();await page.locator("#basemap").selectOption("gray");await page.locator("#tracks").uncheck();await page.locator("#zoom-in").click();const transform=await page.locator("#scene").getAttribute("style");await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","true");await expect(page.locator("#summary")).toBeVisible();await expect(page.locator("#object-title")).toHaveText("Station A");await expect(page.locator("#basemap")).toHaveValue("gray");await expect(page.locator("#tracks")).not.toBeChecked();await expect(page.locator("#route-layer")).toHaveCSS("display","none");await expect(page.locator("#scene")).toHaveAttribute("style",transform);await page.locator("#fullscreen").click();await expect(page.locator("#demo-map")).toHaveAttribute("data-expanded","false");await expect(page.locator("#fullscreen")).toBeFocused();});
test("forced viewport fallback, escape and safe text",async({page})=>{await page.goto("/maps/");await page.evaluate(()=>{const c=document.createElement("div"),b=document.createElement("button");c.append(b);document.body.append(c);window.fallback=UMDSMap.fullscreen(c,b,{native:false});b.id="fallback-button";b.focus();window.fallback.enter();});await expect(page.locator("#fallback-button")).toBeFocused();await page.keyboard.press("Escape");expect(await page.evaluate(()=>window.fallback.expanded)).toBe(false);await expect(page.locator("#fallback-button")).toBeFocused();expect(await page.evaluate(()=>document.querySelector("main").inert)).toBe(false);await page.evaluate(()=>{const panel=document.querySelector("#summary");UMDSMap.objectSummary(panel).show({title:"<img src=x>",fields:[{label:"Test",value:"<script>"}]});});await expect(page.locator("#object-title")).toHaveText("<img src=x>");await expect(page.locator("#summary img")).toHaveCount(0);});
for(const width of [320,360,375,390,428,600,768,1024,1280,1440,1920])test("map responsive "+width,async({page})=>{await page.setViewportSize({width,height:900});await page.goto("/maps/");expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);await page.locator("#registry button").first().click();await expect(page.locator("#summary")).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);});
