(()=>{'use strict';const key='umds-theme';const toggle=document.getElementById('theme-toggle');const label=document.getElementById('theme-label');const status=document.getElementById('button-feedback');function theme(dark){document.body.classList.toggle('dark',dark);toggle.setAttribute('aria-pressed',String(dark));label.textContent=dark?'Светлая тема':'Тёмная тема'}let stored=null;try{stored=localStorage.getItem(key)||localStorage.getItem('vms-theme')}catch(_){}theme(stored==='dark'||(stored!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches));try{localStorage.setItem(key,document.body.classList.contains('dark')?'dark':'light')}catch(_){};toggle.addEventListener('click',()=>{const d=!document.body.classList.contains('dark');theme(d);try{localStorage.setItem(key,d?'dark':'light');localStorage.setItem('vms-theme',d?'dark':'light')}catch(_){}});window.addEventListener('storage',e=>{if(e.key===key||e.key==='vms-theme')theme(e.newValue==='dark')});document.querySelectorAll('#buttons .button:not(:disabled)').forEach(btn=>btn.addEventListener('click',()=>status.textContent='Нажата кнопка: '+btn.textContent.trim()));document.getElementById('status').addEventListener('change',e=>document.getElementById('status-preview').textContent=e.target.value?'Выбрано: '+e.target.value:'Выбор не сделан.');const check=document.getElementById('notifications');check.addEventListener('change',()=>document.getElementById('check-preview').textContent=check.checked?'Уведомления включены.':'Уведомления отключены.');const partial=document.getElementById('partial');if(partial){partial.indeterminate=true;partial.addEventListener('change',()=>{partial.indeterminate=false;});}})();

/* v0.6 Data Table — no backend, demonstrational records. */
(()=>{
'use strict';
const records=[
{name:'Aurora',id:'9387421',status:'Активен',updated:'2026-10-10'},
{name:'Station B',id:'9283479',status:'Ожидание',updated:'2026-10-09'},
{name:'Gateway C',id:'9418263',status:'Обслуживание',updated:'2026-10-07'},
{name:'Sensor D',id:'9176532',status:'Активен',updated:'2026-10-11'},
{name:'Vega',id:'9531827',status:'Ожидание',updated:'2026-10-08'},
{name:'Node F',id:'9642138',status:'Активен',updated:'2026-10-12'},
{name:'Terminal G',id:'9003456',status:'Обслуживание',updated:'2026-10-03'},
{name:'Device H',id:'9127348',status:'Ожидание',updated:'2026-10-06'}
];
const pageSize=4,selected=new Set();let page=0,sortKey='name',sortDir=1;
const byId=id=>document.getElementById(id);
const tbody=byId('table-body'),all=byId('table-select-all');
const search=byId('table-search'),filter=byId('table-status');
const sorted=()=>{
 const term=search.value.toLocaleLowerCase('ru').trim(),status=filter.value;
 return records.filter(r=>(!status||r.status===status)&&(!term||r.name.toLocaleLowerCase('ru').includes(term)||r.id.includes(term))).sort((a,b)=>sortDir*String(a[sortKey]).localeCompare(String(b[sortKey]),'ru'));
};
const pager=window.UMDSBasic.pagination(byId('table-pagination'),{total:records.length,pageSize,labels:{previous:'Предыдущая страница',next:'Следующая страница',page:n=>'Страница '+n,range:(a,b,t)=>a+'–'+b+' / '+t},onChange:n=>{page=n-1;render(true);}});
function render(fromPager=false){
 const rows=sorted(),pageCount=Math.max(1,Math.ceil(rows.length/pageSize));page=Math.min(page,pageCount-1);
 const visible=rows.slice(page*pageSize,(page+1)*pageSize);
 tbody.replaceChildren();
 if(!visible.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=5;td.className='table-empty';td.textContent='По вашему запросу ничего не найдено';tr.append(td);tbody.append(tr);}
 visible.forEach(row=>{
 const tr=document.createElement('tr');
 const selection=document.createElement('td');const checkbox=document.createElement('input');
 checkbox.type='checkbox';checkbox.checked=selected.has(row.id);checkbox.setAttribute('aria-label','Выбрать объект '+row.name);
 checkbox.addEventListener('change',()=>{checkbox.checked?selected.add(row.id):selected.delete(row.id);syncSelection(visible);});
 selection.append(checkbox);tr.append(selection);
 for(const key of ['name','id','status','updated']){
  const td=document.createElement('td');
  if(key==='status'){const span=document.createElement('span');span.className='table-status-pill';span.dataset.status=row[key];span.textContent=row[key];td.append(span);}
  else td.textContent=row[key];
  tr.append(td);
 }
 tbody.append(tr);
 });
 syncSelection(visible);
 if(!fromPager)pager.update(page+1,rows.length,pageSize);
 byId('table-summary').textContent='Показано '+visible.length+' из '+rows.length+' записей';
 document.querySelectorAll('[data-sort]').forEach(button=>{
  const active=button.dataset.sort===sortKey;
  button.setAttribute('aria-pressed',String(active));
  button.querySelector('span').textContent=active?(sortDir===1?'↑':'↓'):'↕';
  button.closest('th').setAttribute('aria-sort',active?(sortDir===1?'ascending':'descending'):'none');
 });
}
function syncSelection(visible){
 const checked=visible.filter(r=>selected.has(r.id)).length;
 all.checked=visible.length>0&&checked===visible.length;
 all.indeterminate=checked>0&&checked<visible.length;
 all.disabled=!visible.length;
 byId('table-selection').textContent='Выбрано строк: '+selected.size;
}
[search,filter].forEach(el=>el.addEventListener(el===search?'input':'change',()=>{page=0;render();}));
all.addEventListener('change',()=>{sorted().slice(page*pageSize,(page+1)*pageSize).forEach(r=>all.checked?selected.add(r.id):selected.delete(r.id));render();});
document.querySelectorAll('[data-sort]').forEach(button=>button.addEventListener('click',()=>{
 const next=button.dataset.sort;sortDir=next===sortKey?-sortDir:1;sortKey=next;page=0;render();
}));
render();
})();


/* v0.6.3 Advanced components */
(()=>{
'use strict';
const tabs=[...document.querySelectorAll('.umds-tab')];
function activate(index,moveFocus=false){
 tabs.forEach((tab,i)=>{
  const active=i===index;
  tab.setAttribute('aria-selected',String(active));
  tab.tabIndex=active?0:-1;
  document.getElementById(tab.getAttribute('aria-controls')).hidden=!active;
 });
 if(moveFocus)tabs[index].focus();
}
tabs.forEach((tab,i)=>{
 tab.addEventListener('click',()=>activate(i));
 tab.addEventListener('keydown',e=>{
  let next=null;
  if(e.key==='ArrowRight')next=(i+1)%tabs.length;
  if(e.key==='ArrowLeft')next=(i-1+tabs.length)%tabs.length;
  if(e.key==='Home')next=0;
  if(e.key==='End')next=tabs.length-1;
  if(next!==null){e.preventDefault();activate(next,true);}
 });
});
const dialog=document.getElementById('demo-modal');
const open=document.getElementById('open-demo-modal');
if(dialog && open){
 open.addEventListener('click',()=>dialog.showModal());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close('cancel');});
}
const region=document.getElementById('umds-toast-region');
const texts={success:'Действие выполнено успешно.',error:'Не удалось выполнить действие.',info:'Это информационное уведомление.'};
document.querySelectorAll('[data-toast]').forEach(btn=>btn.addEventListener('click',()=>{
 const kind=btn.dataset.toast;
 const toast=document.createElement('div');toast.className='umds-toast';toast.dataset.kind=kind;
 const description=document.createElement('p');description.textContent=texts[kind];
 const close=document.createElement('button');close.type='button';close.className='umds-toast-close';close.setAttribute('aria-label','Закрыть уведомление');close.textContent='×';
 close.addEventListener('click',()=>toast.remove());
 toast.append(description,close);region.append(toast);
 setTimeout(()=>toast.remove(),7000);
}));
})();
