/* HUNIDAYA: read-only operational diagnostics. No user data or network calls. */
(function(root){'use strict';
  const VERSION='3.0.0-alpha1';
  const PATHS=["assets/Housing.webp", "assets/action-icons.js", "assets/action-plan.js", "assets/action-ui.css", "assets/backup-crypto.js", "assets/backup-ui.js", "assets/backup.css", "assets/device-check.js", "assets/ecosystem.js", "assets/hero-fallback.svg", "assets/journey.js", "assets/mentor-dashboard.css", "assets/mentor-dashboard.js", "assets/mentor-guard.js", "assets/planning.js", "assets/quiz.js", "assets/readiness.css", "assets/readiness.js", "assets/reserve.js", "assets/test-store.js", "assets/ux.css", "assets/ux.js", "backup.html", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "manifest.webmanifest"];
  async function inspect(env){
    const {secure,href,sw,cache,crypto,locks,online}=env;
    const result={worker:'Belum dapat diperiksa.',cache:'Belum dapat diperiksa.',network:online===true?'Browser melaporkan online (akses internet belum diuji).':online===false?'Browser melaporkan offline.':'Status jaringan tidak diketahui.',crypto:secure&&crypto?'Web Crypto tersedia.':'Web Crypto tidak tersedia atau konteks tidak aman.',locks:secure&&locks?'Web Locks tersedia.':'Web Locks tidak tersedia atau konteks tidak aman.'};
    const scope=new URL('./',href).href, script=new URL('sw.js',scope).href;
    if(!secure){result.worker='Konteks tidak aman. Gunakan HTTPS.';result.cache='Tidak diperiksa pada konteks tidak aman.';return result;}
    if(!sw){result.worker='Service worker tidak tersedia pada browser ini.';}
    else try{
      const reg=await sw.getRegistration(scope);
      if(!reg)result.worker='PWA belum terdaftar pada lokasi ini. Buka aplikasi saat online.';
      else if(reg.scope!==scope||[reg.active,reg.waiting,reg.installing,sw.controller].some(w=>w&&w.scriptURL!==script))result.worker='Worker atau scope berbeda. Hubungi pengelola; jangan hapus data situs.';
      else{
        const controlled=!!(reg.active&&sw.controller===reg.active&&reg.active.state==='activated');
        const base=controlled?'Halaman dikendalikan oleh worker HUNIDAYA.':'Halaman belum dikendalikan oleh worker HUNIDAYA yang aktif.';
        result.worker=base+(reg.waiting?' Pembaruan menunggu. Setelah menyimpan isian yang diperlukan, tutup semua tab/jendela HUNIDAYA dan buka ulang saat online.':reg.installing?' Pemasangan atau pembaruan sedang berlangsung. Periksa lagi nanti.':'');
      }
    }catch(e){result.worker='Status worker tidak dapat dibaca. Periksa izin browser atau hubungi pengelola.';}
    if(!cache){result.cache='Cache API tidak tersedia.';return result;}
    try{
      const name='hunidaya-shell:'+scope+':'+VERSION;
      let count=0;
      for(const path of PATHS){const response=await cache.match(new URL(path,scope).href,{cacheName:name});if(response&&response.ok)count++;}
      result.cache=`${count}/${PATHS.length} aset kandidat ditemukan dalam cache versi ini. Ini hanya pemeriksaan keberadaan respons, bukan verifikasi ulang hash atau bukti fungsi offline.`;
    }catch(e){result.cache='Isi cache kandidat tidak dapat diperiksa; jumlah aset tidak diketahui.';}
    return result;
  }
  function mount(doc,env){
    const button=doc.getElementById('huniDeviceCheck');if(!button)return;
    const output=doc.getElementById('huniDeviceResult');
    button.addEventListener('click',async()=>{
      if(button.disabled)return;
      button.disabled=true;output.textContent='Sedang memeriksa status perangkat…';
      try{const r=await inspect(env());output.textContent=[r.worker,r.cache,r.network,r.crypto,r.locks].join('\n');}
      catch(e){output.textContent='Status perangkat belum dapat diperiksa. Coba lagi atau hubungi pengelola.';}
      finally{button.disabled=false;}
    });
  }
  const api={inspect,mount,VERSION,PATHS};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else mount(root.document,()=>{const read=f=>{try{return f();}catch(e){return undefined;}};return {secure:root.isSecureContext,href:root.location.href,sw:read(()=>root.navigator.serviceWorker),cache:read(()=>root.caches),crypto:read(()=>!!root.crypto.subtle),locks:read(()=>!!root.navigator.locks?.request),online:root.navigator.onLine};});
})(globalThis);
