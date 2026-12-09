/* HUNIDAYA 1.7: local educational planning, no persistence or network. */
(function(root){'use strict';
 const validMoney=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e12;
 function parseMoney(raw){if(typeof raw!=='string'||!/^\d+$/.test(raw.trim()))return null;const n=Number(raw);return validMoney(n)?n:null;}
 function actualWorst(d,payment){
   if(!d||!Array.isArray(d.rows)||d.rows.length!==6||![payment,d.oldRent,d.newCosts,d.maintenance].every(n=>Number.isFinite(n)&&n>=0))return null;
   if(!d.rows.every(r=>r&&[r.income,r.expense].every(n=>Number.isFinite(n)&&n>=0)&&r.expense>=d.oldRent))return null;
   const values=d.rows.map(r=>r.income-r.expense+d.oldRent-d.newCosts-d.maintenance-payment);
   if(!values.every(Number.isFinite))return null;
   const residual=Math.min(...values);return {residual,month:values.indexOf(residual)+1};
 }
 function goal(target,saved,monthly){
   if(![target,saved,monthly].every(validMoney)||target===0)return null;
   const gap=Math.max(0,target-saved);return {gap,percent:Math.min(100,saved/target*100),months:gap===0?0:monthly===0?null:Math.ceil(gap/monthly)};
 }
 function compare(d,m,prices,engine){
   if(!d||!m||!m.valid||!m.history?.meaningful||!m.flpp||!Array.isArray(prices)||prices.length<2||prices.length>3||!prices.every(n=>validMoney(n)&&n>0))return null;
   if(!Number.isFinite(d.region?.cap)||!Number.isFinite(d.flppTerm)||d.flppTerm<=0||!Number.isFinite(d.flppDp)||d.flppDp<0||d.flppDp>90)return null;
   const rows=prices.map(price=>{
     const candidate={...d,price};const f=engine.classifyFinancial(candidate,m.history,engine.amortization(price*(1-d.flppDp/100),5,d.flppTerm),price*d.flppDp/100);
     const actual=actualWorst(candidate,f.payment);
     if(!actual||![f.payment,f.upfront,f.reserve,f.normal,f.low].every(Number.isFinite))return null;
     return {price,payment:f.payment,upfront:f.upfront,reserve:f.reserve,normal:f.normal,extreme:f.low,actual,aboveCap:price>d.region.cap};
   });return rows.every(Boolean)?rows:null;
 }
 function init(getModel,engine){
   const el=id=>document.getElementById(id), fmt=n=>(n<0?'−':'')+'Rp'+Math.round(Math.abs(n)).toLocaleString('id-ID');
   const clearCompare=()=>{el('hpCompareResult').replaceChildren();el('hpCompareMsg').textContent='Tekan Bandingkan untuk melihat hasil berdasarkan isian utama saat ini.';};
   const clearGoal=()=>{el('hpGoalResult').replaceChildren();el('hpGoalMsg').textContent='Tekan Hitung target untuk melihat perkiraan.';};
   const comparisonFields=['hpPriceA','hpPriceB','hpPriceC'];
   const goalFields=['hpTarget','hpSaved','hpMonthly'];
   function item(parent,label,value){const row=document.createElement('div');row.className='summaryrow hp-row';const s=document.createElement('span'),b=document.createElement('b');s.textContent=label;b.textContent=value;row.append(s,b);parent.append(row);}
   function reset(ids,clear){ids.forEach(id=>{el(id).value='';});clear();}
   comparisonFields.forEach(id=>el(id).addEventListener('input',clearCompare));goalFields.forEach(id=>el(id).addEventListener('input',clearGoal));
   el('hpUsePrice').addEventListener('click',()=>{const p=getModel()?.d?.price;if(validMoney(p)&&p>0){el('hpPriceA').value=String(p);clearCompare();}else{clearCompare();el('hpCompareMsg').textContent='Harga pada Langkah 1 belum valid.';}});
   el('hpCompareReset').addEventListener('click',()=>reset(comparisonFields,clearCompare));
   el('hpGoalReset').addEventListener('click',()=>reset(goalFields,clearGoal));
   el('hpCompareRun').addEventListener('click',()=>{
     clearCompare();const current=getModel();const values=comparisonFields.map(id=>el(id).value);const prices=values.slice(0,2).map(parseMoney);if(values[2].trim()!=='')prices.push(parseMoney(values[2]));
     if(prices.some(n=>n===null||n===0)){el('hpCompareMsg').textContent='Isi harga A dan B lebih dari nol (rupiah bulat, paling banyak Rp1 triliun). Harga C boleh kosong.';return;}
     const result=compare(current?.d,current?.m,prices,engine);if(!result){el('hpCompareMsg').textContent='Lengkapi dan periksa Langkah 1–3 dahulu. Perbandingan belum dapat dihitung.';return;}
     const d=current.d;el('hpCompareMsg').textContent=current.m.dataOrigin+' • Acuan model: FLPP 5%, tenor '+d.flppTerm+' tahun, uang muka '+d.flppDp+'%, biaya awal lain '+fmt(d.closingCosts)+', tanpa SBUM. Parameter belum diverifikasi menyeluruh.';
     result.forEach((r,i)=>{const card=document.createElement('article');card.className='hp-result';const h=document.createElement('h4');h.textContent='Rumah '+String.fromCharCode(65+i)+' — '+fmt(r.price);card.append(h);item(card,'Perkiraan cicilan per bulan',fmt(r.payment));item(card,'Dana awal (DP + biaya lain)',fmt(r.upfront));item(card,'Sisa tabungan setelah biaya awal',fmt(r.reserve));item(card,'Sisa kas bulan biasa',fmt(r.normal));item(card,'Bulan terburuk tercatat (bulan '+r.actual.month+')',fmt(r.actual.residual));item(card,'Sisa kas skenario ekstrem gabungan',fmt(r.extreme));const p=document.createElement('p');p.className='muted';p.textContent=r.aboveCap?'Di atas batas harga wilayah dalam model. Ini bukan pemeriksaan resmi.':'Tidak melebihi batas harga wilayah dalam model. Syarat lain belum dinilai di sini.';card.append(p);el('hpCompareResult').append(card);});
   });
   el('hpGoalRun').addEventListener('click',()=>{clearGoal();const g=goal(...goalFields.map(id=>parseMoney(el(id).value)));if(!g){el('hpGoalMsg').textContent='Isi semua angka rupiah bulat (0 sampai Rp1 triliun); target harus lebih dari nol. Nol hanya bila memang nol.';return;}el('hpGoalMsg').textContent='Perkiraan sederhana, tanpa bunga, inflasi atau perubahan pemasukan.';const out=el('hpGoalResult');item(out,'Target terkumpul',g.percent.toLocaleString('id-ID',{maximumFractionDigits:1})+'%');item(out,'Kekurangan tabungan',fmt(g.gap));item(out,'Perkiraan waktu',g.months===0?'Target sudah tercapai':g.months===null?'Belum dapat tercapai bila menabung Rp0':g.months.toLocaleString('id-ID')+' bulan');});
   // Clear output whenever the existing application renders a new input state.
   api.invalidate=clearCompare;
   api.reset=()=>{reset(comparisonFields,clearCompare);reset(goalFields,clearGoal);};
 }
 const api={actualWorst,goal,compare,parseMoney,init,invalidate:()=>{},reset:()=>{}};
 if(typeof module==='object'&&module.exports)module.exports=api;else root.HuniPlanning=api;
})(typeof globalThis!=='undefined'?globalThis:this);
