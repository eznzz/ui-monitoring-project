/** UMDS Dashboard Template — v0.2.0 */
(function () {
  'use strict';
  const STORAGE_KEY = 'umds-theme';
  function getStoredTheme() { try { return localStorage.getItem(STORAGE_KEY) || localStorage.getItem('vms-theme'); } catch (_) { return null; } }
  function setStoredTheme(theme) { try { localStorage.setItem(STORAGE_KEY, theme); localStorage.setItem('vms-theme', theme); } catch (_) {} }
  function applyTheme(dark) {
    document.body.classList.toggle('dark', dark);
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    const toggle = document.getElementById('themeToggle');
    if (icon) icon.className = dark ? 'fa-solid fa-sun icon' : 'fa-solid fa-moon icon';
    if (label) label.textContent = dark ? 'Светлая тема' : 'Тёмная тема';
    if (toggle) toggle.setAttribute('aria-pressed', String(dark));
  }
  function initTheme() {
    const stored = getStoredTheme();
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(stored === 'dark' || (stored !== 'light' && prefersDark));
    setStoredTheme(document.body.classList.contains('dark') ? 'dark' : 'light');
    const toggle = document.getElementById('themeToggle');
    if (toggle) toggle.addEventListener('click', () => {
      const dark = !document.body.classList.contains('dark');
      applyTheme(dark);
      setStoredTheme(dark ? 'dark' : 'light');
    });
  }
  function initSidebar() {
    const burger = document.getElementById('burger');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    if (!burger || !sidebar || !overlay) return;
    const mobile=window.matchMedia('(max-width: 900px)');
    function sync(){sidebar.inert=mobile.matches&&!sidebar.classList.contains('open');}
    function close(restoreFocus) {
      const wasOpen = sidebar.classList.contains('open');
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      sync();
      if (restoreFocus && wasOpen) burger.focus();
    }
    burger.addEventListener('click', () => {
      const open = sidebar.classList.toggle('open');
      overlay.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      sync();
      if(open)sidebar.querySelector('a')?.focus();
    });
    sync();
    overlay.addEventListener('click', () => close(true));
    sidebar.addEventListener('click', (e) => {
      if (e.target.closest('a') && mobile.matches) close(true);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) close(true);
    });
    window.addEventListener('resize', () => { if (!mobile.matches) close(false); else sync(); });
  }
  function initUserMenu() {
    const menu = document.getElementById('userMenu');
    const trigger = document.getElementById('userTrigger');
    if (!menu || !trigger) return;
    function close(restoreFocus) {
      const wasOpen = menu.classList.contains('open');
      menu.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus && wasOpen) trigger.focus();
    }
    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const open = menu.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', e => { if (!menu.contains(e.target)) close(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(true); });
  }
  function init() { initTheme(); initSidebar(); initUserMenu(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('storage', e => { if (e.key === STORAGE_KEY || e.key === 'vms-theme') applyTheme(e.newValue === 'dark'); });
})();