(function(){
'use strict';
// Theme preference only. No credentials, tokens, network calls or authenticated session.
const toggle=document.querySelector('[data-theme-toggle]');
let theme;try{theme=localStorage.getItem('umds-theme')}catch(_){}
function apply(dark){document.body.classList.toggle('dark',dark);if(toggle){toggle.setAttribute('aria-pressed',String(dark));toggle.textContent=dark?'Светлая тема':'Тёмная тема'}}
apply(theme==='dark'||(theme!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches));
toggle?.addEventListener('click',()=>{const dark=!document.body.classList.contains('dark');apply(dark);try{localStorage.setItem('umds-theme',dark?'dark':'light')}catch(_){}});
const form=document.getElementById('auth-form');if(!form)return;
const feedback=document.getElementById('auth-feedback'),repeat=document.getElementById('repeat'),password=document.getElementById('password');
function clearMismatch(){if(repeat){repeat.setCustomValidity('');repeat.removeAttribute('aria-invalid')}}
repeat?.addEventListener('input',clearMismatch);password?.addEventListener('input',clearMismatch);
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(repeat&&password.value!==repeat.value){repeat.setCustomValidity('Пароли не совпадают.');repeat.setAttribute('aria-invalid','true');feedback.hidden=false;feedback.setAttribute('role','alert');feedback.textContent='Пароли не совпадают.';repeat.reportValidity();return}
 form.reset();clearMismatch();feedback.hidden=false;feedback.setAttribute('role','status');
 feedback.textContent=document.body.dataset.authKind==='reviewer'?'Демо: форма заполнена. Следующий этап — подтверждение владельцем платформы. Аккаунт не создан.':document.body.dataset.authKind==='first-admin'?'Демо: форма заполнена. Аккаунт не создан; можно вернуться ко входу.':'Демо: формат формы корректен. Вход не выполнялся.';
});
window.addEventListener('pagehide',()=>{form.reset();clearMismatch()});
})();