/* Independent education tools; no persistence, network, financial-engine mutation. */
(function(root){'use strict';
function parseAmount(raw){const s=String(raw).trim();if(!s)return {kind:'unknown'};if(!/^(?:[0-9]+|[0-9]{1,3}(?:\.[0-9]{3})+)$/.test(s))return {kind:'invalid'};const value=Number(s.replace(/\./g,''));return Number.isSafeInteger(value)&&value>=0&&value<=1e12?{kind:'known',value}:{kind:'invalid'};}
function sumCosts(values){let sum=0,known=0,unknown=0,invalid=0;for(const raw of values){const x=parseAmount(raw);if(x.kind==='known'){sum+=x.value;known++;}else if(x.kind==='unknown')unknown++;else invalid++;}return {sum,known,unknown,invalid};}
function countChecks(values){return {checked:values.filter(v=>v==='checked').length,issue:values.filter(v=>v==='issue').length,pending:values.filter(v=>v!=='checked'&&v!=='issue').length};}
const api={parseAmount,sumCosts,countChecks};if(typeof module==='object'&&module.exports){module.exports=api;return;}
const d=root.document, view=d.getElementById('huni-persiapan');if(!view)return;
const by=id=>d.getElementById(id);const rp=n=>'Rp'+n.toLocaleString('id-ID');
view.querySelectorAll('[data-hr-jump]').forEach(b=>b.addEventListener('click',()=>{const h=by(b.dataset.hrJump).querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView({block:'start'});}));
for(const id of ['hr-home','hr-doc']){const section=by(id), fields=[...section.querySelectorAll('[data-hr-check]')];const update=()=>{const c=countChecks(fields.map(f=>f.value));by(id+'-summary').textContent=c.checked+' sudah diperiksa / siap • '+c.issue+' bermasalah / belum siap • '+c.pending+' belum diperiksa. Bukan verifikasi resmi.';};fields.forEach(f=>{f.value='pending';f.addEventListener('change',update);});section.querySelector('[data-hr-reset]').addEventListener('click',()=>{fields.forEach(f=>f.value='pending');update();});update();}
const cf=by('hr-cost-form'), amounts=[...cf.querySelectorAll('[data-hr-cost]')], costResult=by('hr-cost-result');
const clearCosts=()=>{amounts.forEach(f=>f.removeAttribute('aria-invalid'));costResult.textContent='Isi biaya lalu hitung.';};
cf.addEventListener('input',clearCosts);cf.addEventListener('reset',clearCosts);amounts.forEach(f=>f.value='');
cf.addEventListener('submit',e=>{e.preventDefault();let bad=null;amounts.forEach(f=>{const invalid=parseAmount(f.value).kind==='invalid';f.setAttribute('aria-invalid',String(invalid));if(invalid&&!bad)bad=f;});if(bad){costResult.textContent='Periksa nominal yang ditandai. Gunakan rupiah bulat tanpa tanda minus, maksimal Rp1 triliun per pos.';bad.focus();return;}costResult.textContent=['initial','monthly'].map((g,i)=>{const x=sumCosts(amounts.filter(f=>f.dataset.hrCost===g).map(f=>f.value));return (i?'Bulanan':'Awal')+': '+(x.known?rp(x.sum):'belum ada angka')+' ('+x.known+' terisi, '+x.unknown+' belum diketahui'+(x.unknown?'; belum lengkap':'')+').';}).join(' ');});
})(typeof globalThis!=='undefined'?globalThis:this);
