/* HUNIDAYA: local decorative action icons. No network, storage or action handlers. */
(()=>{
'use strict';
const NS='http://www.w3.org/2000/svg';
const paths={
 action:'M9 18l6-6-6-6 M3 12h12',home:'M3 11l9-8 9 8v10H3z M9 21v-7h6v7',book:'M3 5h6a3 3 0 013 3v13a4 4 0 00-4-4H3z M21 5h-6a3 3 0 00-3 3 M21 5v12h-5a4 4 0 00-4 4',shield:'M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z M8 12l3 3 5-6',calc:'M5 3h14v18H5z M8 7h8 M8 11h2 M14 11h2 M8 15h2 M14 15h2 M8 18h2 M14 18h2',user:'M12 11a4 4 0 100-8 4 4 0 000 8 M4 21v-2a8 8 0 0116 0v2',users:'M9 11a4 4 0 100-8 4 4 0 000 8 M2 21v-2a7 7 0 0114 0v2 M17 4a4 4 0 010 8 M18 15a5 5 0 014 5',moon:'M20 15A9 9 0 019 4a9 9 0 1011 11z',sun:'M12 8a4 4 0 100 8 4 4 0 000-8 M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M19 5l-2 2 M7 17l-2 2',help:'M12 3a9 9 0 100 18 9 9 0 000-18 M9 9a3 3 0 116 0c0 2-3 2-3 4 M12 17h.01',check:'M4 12l5 5L20 6',list:'M9 6h12 M9 12h12 M9 18h12 M3 6h2 M3 12h2 M3 18h2',file:'M5 3h9l5 5v13H5z M14 3v6h5 M8 13h8 M8 17h8',download:'M12 3v12 M7 10l5 5 5-5 M4 16v5h16v-5',upload:'M12 16V4 M7 9l5-5 5 5 M4 16v5h16v-5',print:'M6 9V3h12v6 M6 17H3V9h18v8h-3 M6 14h12v7H6z',share:'M7 12l10-6 M7 12l10 6 M4 9a3 3 0 100 6 3 3 0 000-6 M20 2a3 3 0 100 6 3 3 0 000-6 M20 16a3 3 0 100 6 3 3 0 000-6',qr:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h-3z M21 14v7h-4 M14 21h1',calendar:'M3 5h18v16H3z M3 10h18 M7 3v4 M17 3v4 M7 14h3 M14 14h3 M7 17h3',audio:'M3 9h4l5-5v16l-5-5H3z M15 9a4 4 0 010 6 M18 6a8 8 0 010 12',stop:'M5 5h14v14H5z',play:'M6 4l14 8-14 8z',pause:'M8 5v14 M16 5v14',back:'M15 18l-6-6 6-6 M9 12h12',next:'M9 18l6-6-6-6 M3 12h12',close:'M6 6l12 12 M18 6L6 18',reset:'M3 11a9 9 0 119 10 M3 4v7h7',trash:'M4 6h16 M9 6V3h6v3 M6 6l1 15h10l1-15 M10 10v7 M14 10v7',copy:'M8 8h13v13H8z M16 8V3H3v13h5',lock:'M5 10h14v11H5z M8 10V7a4 4 0 018 0v3',external:'M13 3h8v8 M21 3L10 14 M10 3H3v18h18v-7',link:'M10 7l2-2a5 5 0 017 7l-3 3 M14 17l-2 2a5 5 0 01-7-7l3-3 M8 16l8-8',filter:'M3 4h18l-7 8v7l-4 2v-9z',wallet:'M3 5h17v14H3z M20 9h-6v6h6 M16 12h.01',target:'M12 3a9 9 0 100 18 9 9 0 000-18 M12 7a5 5 0 100 10 5 5 0 000-10 M12 12h.01',chart:'M3 3v18h18 M7 16l4-5 4 3 5-7',bank:'M3 8l9-5 9 5z M5 10v8 M10 10v8 M14 10v8 M19 10v8 M3 21h18',search:'M10 3a7 7 0 100 14 7 7 0 000-14 M15 15l6 6',edit:'M4 16l12-12 4 4L8 20H4z M13 7l4 4',quiz:'M5 3h14v18H5z M8 8l1 1 2-2 M13 8h3 M8 14l1 1 2-2 M13 14h3'
};
const selector='button,a[href],a.btn,a.download,[role="button"]';
const steps={profile:'user',cashflow:'wallet',simulator:'calc',programs:'bank',report:'file',method:'book'};
function choose(el){
 const step=el.getAttribute('data-step');if(steps[step])return steps[step];
 if(el.classList.contains('qhelp')||el.classList.contains('linkhelp'))return 'help';
 if(el.classList.contains('next'))return 'next';if(el.classList.contains('prev'))return 'back';
 const label=(el.textContent+' '+(el.getAttribute('aria-label')||'')).trim().toLowerCase();
 if(el.id==='huniTheme'||el.id==='theme')return label.includes('terang')?'sun':'moon';
 if(el.hasAttribute('data-g'))return el.dataset.g==='semua'?'list':({program:'bank',cicilan:'calc',keuangan:'wallet',hasil:'chart',dokumen:'file',umum:'book',properti:'home',privasi:'shield'}[el.dataset.g]||'book');
 if(/hapus/.test(label))return 'trash';if(/hentikan|berhenti|selesai demo/.test(label))return 'stop';if(/jeda/.test(label))return 'pause';if(/tutup|batal|selesai$/.test(label))return 'close';
 if(/reset|ulangi|kosongkan|bersihkan|kembalikan|mulai ulang/.test(label))return 'reset';if(/kembali|sebelumnya/.test(label))return 'back';if(/selanjutnya|berikutnya|^lanjut/.test(label))return 'next';
 if(/cetak|pdf/.test(label))return 'print';if(/unduh|ekspor|simpan data/.test(label))return 'download';if(/kode qr/.test(label))return 'qr';if(/bagikan/.test(label))return 'share';if(/salin/.test(label))return 'copy';if(/bacakan|suara/.test(label))return 'audio';if(/kalender/.test(label))return 'calendar';if(/cadangan|terkunci|proses file/.test(label))return 'lock';
 if(/demo|contoh|putar/.test(label))return 'play';if(/pendamping|anggota/.test(label))return 'users';if(/kuis|uji pengguna|jawaban/.test(label))return 'quiz';if(/kamus|pedia|istilah|bantuan/.test(label))return 'help';if(/panduan|sumber/.test(label))return 'book';if(/keamanan|privasi/.test(label))return 'shield';if(/dokumen|ringkasan|laporan/.test(label))return 'file';if(/biaya|tabungan|catatan keuangan/.test(label))return 'wallet';if(/target/.test(label))return 'target';if(/simulasi|hitung|bandingkan|cicilan/.test(label))return 'calc';if(/rumah|beranda|persiapan/.test(label))return 'home';if(/simpan|periksa/.test(label))return 'check';if(/edit|isi data/.test(label))return 'edit';if(/filter/.test(label))return 'filter';if(/cari/.test(label))return 'search';
 if(el.tagName==='A')return /^https?:\/\//i.test(el.getAttribute('href')||'')?'external':'link';return 'action';
}
function enhance(el){
 if(!el.matches(selector))return;
 const existing=el.querySelector(':scope > svg.huni-action-icon, :scope > .numb > svg.huni-action-icon');
 if(!existing&&el.querySelector('svg,img'))return; // Existing visual symbol is already present.
 const key=choose(el);if(existing&&existing.getAttribute('data-icon')===key)return;
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','18');svg.setAttribute('height','18');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','2');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.setAttribute('class','huni-action-icon');svg.setAttribute('data-icon',key);
 const p=document.createElementNS(NS,'path');p.setAttribute('d',paths[key]||paths.action);svg.append(p);
 if(existing)existing.replaceWith(svg);else (el.querySelector(':scope > .numb')||el).prepend(svg);
}
function scan(node){if(node.nodeType!==1)return;if(node.matches(selector))enhance(node);node.querySelectorAll(selector).forEach(enhance);}
function start(){scan(document.body);new MutationObserver(records=>{const pending=new Set();for(const r of records){const target=r.target.nodeType===1?r.target:r.target.parentElement;const button=target?.closest(selector);if(button)pending.add(button);for(const n of r.addedNodes)if(n.nodeType===1&&!n.matches('.huni-action-icon'))scan(n);}pending.forEach(enhance);}).observe(document.body,{childList:true,subtree:true,characterData:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
