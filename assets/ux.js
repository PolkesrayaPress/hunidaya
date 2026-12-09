/* HUNIDAYA UI route and theme, independent of the financial engine. */
(function(){'use strict';
const root=document.documentElement, key='hunidaya.ui.theme.v1', btn=document.getElementById('huniTheme');
const app=document.querySelector('.shell'), publicMain=document.getElementById('huni-main'), views=[...document.querySelectorAll('[data-huni-view]')];
const setTheme=(theme,store)=>{theme=theme==='dark'?'dark':'light';root.dataset.huniTheme=theme;btn.textContent=theme==='dark'?'Mode terang':'Mode gelap';btn.setAttribute('aria-pressed',String(theme==='dark'));if(store){try{localStorage.setItem(key,theme);}catch(e){}}};
let initial;try{initial=localStorage.getItem(key);}catch(e){}setTheme(initial==='dark'||initial==='light'?initial:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),false);
btn.addEventListener('click',()=>setTheme(root.dataset.huniTheme==='dark'?'light':'dark',true));
const getRoute=()=>{const h=location.hash.slice(1);if(h==='app'||h==='demo'||(!h&&/[?&]demo=1/.test(location.search)))return 'app';return ['panduan','keamanan','beranda','persiapan'].includes(h)?h:'beranda';};
let lastRoute=null;
function route(focus){const p=getRoute(), isApp=p==='app';if(!isApp&&lastRoute==='app'&&window.JC_DEMO&&!document.getElementById('demoBar').hidden)window.JC_DEMO.stop();app.hidden=!isApp;publicMain.hidden=isApp;document.body.classList.toggle('huni-in-app',isApp);views.forEach(v=>v.hidden=v.dataset.huniView!==p);document.querySelectorAll('[data-huni-page]').forEach(a=>{if(a.dataset.huniPage===p)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});document.querySelector('.huni-skip').href=isApp?'#huni-app-main':'#huni-main';if(focus&&p!==lastRoute){window.scrollTo(0,0);(isApp?document.getElementById('huni-app-main'):publicMain).focus({preventScroll:true});}lastRoute=p;}
window.addEventListener('hashchange',()=>{if(location.hash==='#huni-main'||location.hash==='#huni-app-main')return;route(true);});
// Skip links focus without changing the route fragment.
document.querySelector('.huni-skip').addEventListener('click',e=>{e.preventDefault();(lastRoute==='app'?document.getElementById('huni-app-main'):publicMain).focus();});
document.querySelectorAll('[data-huni-start]').forEach(b=>b.addEventListener('click',()=>{if(lastRoute!=='app'&&window.JC_TEST?.mem?.pending){location.hash='app';route(true);notify('Sesi uji masih berjalan. Lanjutkan melalui Uji pengguna.');return;}if(lastRoute!=='app'&&window.confirm&&window.__huniEntered&&!confirm('Mulai simulasi baru? Isian simulasi yang sedang dibuka akan diganti. Profil pendamping tersimpan tidak dihapus.'))return;location.hash='app';route(true);window.__huniEntered=true;const mode=b.dataset.huniStart;if(mode==='own')window.blankForm();else{document.getElementById('preset').value='rina';document.getElementById('btnPreset').click();navigate('profile');}}));
const photo=document.getElementById('huniHeroPhoto');function fallback(){photo.hidden=true;}photo.addEventListener('error',fallback);if(photo.complete&&!photo.naturalWidth)fallback();
// Collapse the secondary menu when choosing a main task; it remains available in every step.
const tools=document.getElementById('huniTools');document.querySelectorAll('#mainNav button').forEach(b=>b.addEventListener('click',()=>{tools.open=false;}));
route(false);if(lastRoute==='app')window.__huniEntered=true;window.addEventListener('hashchange',()=>{if(getRoute()==='app')window.__huniEntered=true;});
})();
