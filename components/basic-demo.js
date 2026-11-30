(()=>{"use strict";const $=id=>document.getElementById(id),api=window.UMDSBasic;
api.textareaCounter($("basic-comment"),$("basic-comment-count"));
api.toggleChip($("basic-toggle-chip"));
api.removableChip($("basic-remove-chip"),$("basic-remove-button"),{fallback:$("basic-toggle-chip"),onRemove:()=>{$("basic-chip-status").textContent="Метка удалена";}});
const progress=$("basic-progress"),range=$("basic-progress-range"),value=$("basic-progress-value");
range.addEventListener("input",()=>{progress.value=Number(range.value);value.textContent=range.value+"%";});
api.pagination($("basic-pagination"),{total:124,pageSize:20,page:1,labels:{previous:"Предыдущая страница",next:"Следующая страница",page:n=>"Страница "+n,range:(a,b,t)=>"Показано "+a+"–"+b+" из "+t},onChange:n=>{$("basic-page-status").textContent="Открыта страница "+n;}});
})();