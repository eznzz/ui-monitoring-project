/* Engine-neutral presentation helpers. No geographic calculations or data transport. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.UMDSMap=api;})(globalThis,function(){
"use strict";
const statuses=new Set(["default","success","warning","critical","unknown","offline"]);
function normalizeStatus(value){return statuses.has(value)?value:"unknown";}
function validCoordinate(lat,lon){return typeof lat==="number"&&typeof lon==="number"&&Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180;}
function fullscreen(container,button,{labels={enter:"Full screen",exit:"Exit full screen"},onResize=()=>{},native=true}={}){
 const doc=container.ownerDocument;let expanded=false,previous=null,overflow="",siblings=[],destroyed=false;
 function isolate(){for(let node=container;node&&node!==doc.body;node=node.parentElement){for(const el of node.parentElement?.children||[]){if(el!==node){siblings.push([el,el.inert]);el.inert=true;}}}overflow=doc.body.style.overflow;doc.body.style.overflow="hidden";}
 function restore(){for(const [el,value] of siblings)el.inert=value;siblings=[];doc.body.style.overflow=overflow;}
 function sync(next){if(destroyed)return;const changed=next!==expanded;expanded=next;container.dataset.expanded=String(next);button.setAttribute("aria-pressed",String(next));button.textContent=next?labels.exit:labels.enter;if(changed){if(next){isolate();button.focus();}else{restore();if(previous?.isConnected)previous.focus();previous=null;}requestAnimationFrame(()=>onResize(next));}}
 async function enter(){if(expanded||destroyed)return;previous=doc.activeElement;if(native&&container.requestFullscreen){try{await container.requestFullscreen();}catch(_){}}sync(true);}
 async function exit(){if(doc.fullscreenElement===container){try{await doc.exitFullscreen();}catch(_){return;}}sync(false);}
 const change=()=>{if(doc.fullscreenElement===container)sync(true);else if(expanded&&nativeMode){sync(false);}nativeMode=doc.fullscreenElement===container;};let nativeMode=false;
 const key=e=>{if(e.key==="Escape"&&expanded&&!e.defaultPrevented){e.preventDefault();exit();}};
 const click=()=>expanded?exit():enter();button.addEventListener("click",click);doc.addEventListener("fullscreenchange",change);doc.addEventListener("keydown",key);
 return {enter,exit,get expanded(){return expanded;},destroy(){if(expanded)sync(false);if(doc.fullscreenElement===container)doc.exitFullscreen().catch(()=>{});destroyed=true;button.removeEventListener("click",click);doc.removeEventListener("fullscreenchange",change);doc.removeEventListener("keydown",key);}};
}
function objectSummary(panel,{onAction=()=>{},onClose=()=>{}}={}){
 const doc=panel.ownerDocument,title=panel.querySelector("[data-title]"),rows=panel.querySelector("tbody"),close=panel.querySelector("[data-close]"),actions=panel.querySelector("[data-actions]");let current=null,trigger=null;
 function hide(){panel.hidden=true;current=null;if(trigger?.isConnected)trigger.focus();trigger=null;onClose();}
 function show(object,source){current=object;trigger=source||null;title.textContent=String(object.title??"");rows.replaceChildren();for(const field of object.fields||[]){const tr=doc.createElement("tr"),th=doc.createElement("th"),td=doc.createElement("td");th.scope="row";th.textContent=String(field.label??"");td.textContent=String(field.value??"");tr.append(th,td);rows.append(tr);}actions.replaceChildren();for(const action of object.actions||[]){const b=doc.createElement("button");b.type="button";b.className="umds-pattern-button";b.textContent=String(action.label??"");b.addEventListener("click",()=>onAction(action.id,current));actions.append(b);}panel.hidden=false;}
 close.addEventListener("click",hide);const key=e=>{if(e.key==="Escape"&&!panel.hidden){e.stopPropagation();e.preventDefault();hide();}};panel.addEventListener("keydown",key);
 return {show,hide,get current(){return current;},destroy(){close.removeEventListener("click",hide);panel.removeEventListener("keydown",key);actions.replaceChildren();panel.hidden=true;}};
}
return {normalizeStatus,validCoordinate,fullscreen,objectSummary};
});
