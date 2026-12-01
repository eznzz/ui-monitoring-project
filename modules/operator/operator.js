(function(){'use strict';
const links=[...document.querySelectorAll('[data-operator-section]')],panes=[...document.querySelectorAll('[data-operator-pane]')];
function render(){const requested=location.hash.slice(1),id=links.some(a=>a.dataset.operatorSection===requested)?requested:'overview';
for(const a of links){const active=a.dataset.operatorSection===id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
for(const p of panes)p.hidden=p.dataset.operatorPane!==id;
document.getElementById('operator-top-name').textContent='Tenant Operator / '+links.find(a=>a.dataset.operatorSection===id).textContent.trim();
}
window.addEventListener('hashchange',render);render();
document.getElementById('operator-refresh').addEventListener('click',()=>{document.getElementById('operator-feedback').textContent='Демо обновлено. Серверные запросы не выполнялись.'});
})();