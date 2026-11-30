/* v0.7.0 — reusable, no catalog IDs or application data. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else {root.UMDSBasic=api;root.VMSBasic=api;}})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function pageItems(page,count){if(count<=7)return Array.from({length:count},(_,i)=>i+1);if(page<=4)return [1,2,3,4,5,"…",count];if(page>=count-3)return [1,"…",count-4,count-3,count-2,count-1,count];return [1,"…",page-1,page,page+1,"…",count];}
function pagination(container,{total=0,pageSize=20,page=1,labels,onChange=()=>{}}={}){
 const doc=container.ownerDocument;let current=1,count=0;const L=Object.assign({previous:"Previous",next:"Next",page:n=>"Page "+n,range:(a,b,t)=>a+"–"+b+" / "+t},labels);
 function update(next= current, nextTotal=total,nextSize=pageSize,focus=false){
  total=Math.max(0,Math.floor(Number(nextTotal)||0));pageSize=Math.max(1,Math.floor(Number(nextSize)||1));count=Math.ceil(total/pageSize);current=Math.max(1,Math.min(count||1,Math.floor(Number(next)||1)));
  container.replaceChildren();let active;
  function button(label,value,disabled,aria){const b=doc.createElement("button");b.type="button";b.textContent=label;b.disabled=disabled;b.setAttribute("aria-label",aria);if(value===current&&!disabled&&label===String(value)){b.setAttribute("aria-current","page");active=b;}b.addEventListener("click",()=>{if(value===current)return;update(value,total,pageSize,true);onChange(current);});container.append(b);}
  button("‹",current-1,current<=1,L.previous);
  if(count)pageItems(current,count).forEach(n=>{if(typeof n==="number")button(String(n),n,false,L.page(n));else{const s=doc.createElement("span");s.textContent=n;s.setAttribute("aria-hidden","true");container.append(s);}});
  button("›",current+1,current>=count,L.next);
  const status=doc.createElement("span");status.className="umds-pagination-status";status.textContent=L.range(total?(current-1)*pageSize+1:0,Math.min(current*pageSize,total),total);container.append(status);
  if(focus&&active)active.focus();
 }
 update(page);return {update,get page(){return current;}};
}
function textareaCounter(input,output){const update=()=>{output.textContent=input.maxLength>=0?input.value.length+" / "+input.maxLength:String(input.value.length);};input.addEventListener("input",update);update();return ()=>input.removeEventListener("input",update);}
function toggleChip(button,onChange=()=>{}){const click=()=>{const next=button.getAttribute("aria-pressed")!=="true";button.setAttribute("aria-pressed",String(next));onChange(next);};button.addEventListener("click",click);return ()=>button.removeEventListener("click",click);}
function removableChip(chip,button,{onRemove=()=>{},fallback}={}){const click=()=>{const parent=chip.parentElement;const buttons=parent?[...parent.querySelectorAll("button:not(:disabled)")]:[];const index=buttons.indexOf(button);const target=buttons.slice(index+1).find(b=>!chip.contains(b))||buttons.slice(0,index).reverse().find(b=>!chip.contains(b))||fallback;chip.remove();if(target&&target.isConnected)target.focus();onRemove();};button.addEventListener("click",click);return ()=>button.removeEventListener("click",click);}
return {pageItems,pagination,textareaCounter,toggleChip,removableChip};
});
