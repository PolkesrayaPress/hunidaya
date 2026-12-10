/* HUNIDAYA 3.0: session-only education, no new persistence or network calls. */
(function(root){'use strict';
 const integer=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
 const fields=[['done',4,[true,false]],['home',12,['checked','issue','pending']],['doc',12,['checked','issue','pending']],['cost',17,['known','invalid','unknown']]];
 const limits={done:4,home:12,homeIssue:12,doc:12,docIssue:12,cost:17,costInvalid:17};
 function capture(x){
   for(const [key,n,allowed] of fields){const a=x&&x[key];if(!Array.isArray(a)||a.length!==n||Array.from(a).some(v=>!allowed.includes(v)))throw new TypeError('Pemeriksaan belum lengkap secara teknis.');}
   const count=(a,v)=>a.filter(y=>y===v).length;
   return {done:count(x.done,true),home:count(x.home,'checked'),homeIssue:count(x.home,'issue'),doc:count(x.doc,'checked'),docIssue:count(x.doc,'issue'),cost:count(x.cost,'known'),costInvalid:count(x.cost,'invalid')};
 }
 function delta(before,after){const out={};for(const [k,max] of Object.entries(limits)){if(!before||!after||!integer(before[k],max)||!integer(after[k],max))throw new TypeError('Catatan tidak valid.');out[k]=after[k]-before[k];}return out;}
 function stress(income,outflow,drop,extra){
   if(![income,outflow,extra].every(x=>integer(x,1e12))||!integer(drop,100))throw new TypeError('Gunakan angka bulat yang valid.');
   const stressedIncome=Math.floor(income*(100-drop)/100),stressedOutflow=outflow+extra;
   return {base:income-outflow,income:stressedIncome,outflow:stressedOutflow,remaining:stressedIncome-stressedOutflow};
 }
 function community(attended,paired,improved,followup){
   if(![attended,paired,improved,followup].every(x=>integer(x,100000))||paired>attended||improved>paired||followup>attended)throw new TypeError('Periksa hubungan jumlah peserta.');
   const pct=(n,d)=>d<5?null:Math.round(n*1000/d)/10;
   return {paired:pct(paired,attended),improved:pct(improved,paired),followup:pct(followup,attended)};
 }
 function mount(doc,parseAmount){
   const panel=doc.getElementById('hr-ecosystem');if(!panel)return;
   const by=id=>doc.getElementById(id),rp=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
   const labels={done:'Aktivitas ditandai selesai',home:'Rumah: diperiksa',homeIssue:'Rumah: masalah',doc:'Dokumen: siap',docIssue:'Dokumen: masalah',cost:'Biaya: angka valid',costInvalid:'Biaya: angka tidak valid'};
   let snapshot=null;
   const read=()=>capture({done:[...doc.querySelectorAll('#hr-journey [data-hj-done]')].map(x=>x.checked),home:[...doc.querySelectorAll('#hr-home [data-hr-check]')].map(x=>x.value),doc:[...doc.querySelectorAll('#hr-doc [data-hr-check]')].map(x=>x.value),cost:[...doc.querySelectorAll('#hr-cost [data-hr-cost]')].map(x=>parseAmount(x.value).kind)});
   const show=(id,msg)=>{by(id).textContent=msg;};
   const compare=by('eco-compare'),clear=by('eco-clear'),take=by('eco-take');
   function clearSnapshot(){snapshot=null;compare.disabled=true;clear.disabled=true;by('eco-progress-rows').replaceChildren();show('eco-progress-status','Belum ada catatan pembanding.');}
   function renderProgress(before,after){const rows=Object.keys(labels).map(k=>{const li=doc.createElement('li');const d=after?delta(before,after)[k]:0;li.textContent=labels[k]+': '+before[k]+(after?' → '+after[k]+' (selisih '+(d>0?'+':'')+d+')':'');return li;});by('eco-progress-rows').replaceChildren(...rows);}
   take.addEventListener('click',()=>{if(snapshot&&!root.confirm('Ganti catatan pembanding sesi ini?'))return;try{const x=read();snapshot=x;renderProgress(x);compare.disabled=false;clear.disabled=false;show('eco-progress-status','Catatan awal diambil. Ubah isian lalu tekan Bandingkan sekarang. Catatan hanya ada selama halaman ini terbuka.');}catch(e){show('eco-progress-status','Catatan belum dapat diambil. Periksa alat persiapan. Catatan awal sebelumnya tidak diganti.');}});
   compare.addEventListener('click',()=>{if(!snapshot)return;try{renderProgress(snapshot,read());show('eco-progress-status','Perbandingan saat tombol ditekan. Perubahan jumlah bukan bukti peningkatan kelayakan kredit.');}catch(e){by('eco-progress-rows').replaceChildren();show('eco-progress-status','Isian saat ini tidak dapat dibandingkan. Catatan awal tetap ada.');}});
   clear.addEventListener('click',clearSnapshot);clearSnapshot();
   function integerInput(id,max){const s=by(id).value.trim();if(!/^[0-9]+$/.test(s))throw new TypeError('missing/invalid');const n=Number(s);if(!integer(n,max))throw new TypeError('range');return n;}
   function amount(id){const x=parseAmount(by(id).value);if(x.kind!=='known')throw new TypeError('missing/invalid');return x.value;}
   by('eco-stress-run').addEventListener('click',()=>{try{const r=stress(amount('eco-income'),amount('eco-outflow'),integerInput('eco-drop',100),amount('eco-extra'));show('eco-stress-result','Sisa kas awal: '+rp(r.base)+'. Pemasukan setelah tekanan: '+rp(r.income)+'. Total pengeluaran setelah tekanan: '+rp(r.outflow)+'. Sisa kas setelah tekanan: '+rp(r.remaining)+'. '+(r.remaining<0?'Pada contoh ini pengeluaran melebihi pemasukan.':'Ini hanya hasil skenario, bukan jaminan kemampuan bayar.'));}catch(e){show('eco-stress-result','Isi semua angka secara valid. Gunakan 0 jika memang nol; persentase 0 sampai 100.');}});
   by('eco-community-run').addEventListener('click',()=>{try{const r=community(...['eco-attended','eco-paired','eco-improved','eco-followup'].map(id=>integerInput(id,100000)));const fmt=n=>n===null?'tidak ditampilkan (penyebut kurang dari 5)':n.toLocaleString('id-ID')+'%';show('eco-community-result','Tes berpasangan / peserta hadir: '+fmt(r.paired)+'. Skor meningkat / peserta dengan tes berpasangan: '+fmt(r.improved)+'. Rencana tindak lanjut / peserta hadir: '+fmt(r.followup)+'. Tidak membuktikan dampak sebab-akibat.');}catch(e){show('eco-community-result','Isi jumlah bulat 0 sampai 100.000. Tes berpasangan dan tindak lanjut tidak boleh melebihi peserta hadir; skor meningkat tidak boleh melebihi tes berpasangan.');}});
   for(const [group,result] of [['stress','eco-stress-result'],['community','eco-community-result']]){
     const fields=[...by('eco-'+group).querySelectorAll('input')];const reset=()=>{fields.forEach(x=>x.value='');show(result,'Belum dihitung.');};
     fields.forEach(x=>x.addEventListener('input',()=>show(result,'Isian berubah. Hitung kembali.')));by('eco-'+group+'-reset').addEventListener('click',reset);reset();
   }
 }
 const api={capture,delta,stress,community,mount};if(typeof module==='object'&&module.exports)module.exports=api;else mount(root.document,root.HuniReadiness&&root.HuniReadiness.parseAmount);
})(globalThis);
