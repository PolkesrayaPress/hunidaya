/* HUNIDAYA 1.9.0-alpha3 | descriptive mentor dashboard, no storage or network. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.HuniMentorDashboard=api;})(globalThis,function(){
'use strict';
const statuses=['good','warn','bad','na'];
const labels={good:'Aman',warn:'Waspada',bad:'Berisiko',na:'Belum dapat dinilai'};
const actions={incomplete:'Periksa data / simulasi belum dapat dinilai',deficit:'Bahas defisit bulan normal',reserve:'Bahas sisa dana cadangan nol atau kurang',docs:'Lengkapi catatan dan bukti dokumentasi'};
function status(fin){return fin&&statuses.slice(0,3).includes(fin.status)?fin.status:'na';}
function describe(m){
 const f=m?.flpp,k=m?.kpp;
 const flpp=status(f),kpp=status(k);
 return {flpp,kpp,flags:{incomplete:flpp==='na'||kpp==='na',deficit:[f,k].some(x=>Number.isFinite(x?.normal)&&x.normal<0),reserve:[f,k].some(x=>Number.isFinite(x?.reserve)&&x.reserve<=0),docs:Number.isFinite(m?.docsIndex)&&m.docsIndex>=0&&m.docsIndex<75}};
}
function summarize(records){const result={total:records.length,flpp:{good:0,warn:0,bad:0,na:0},kpp:{good:0,warn:0,bad:0,na:0},actions:{incomplete:0,deficit:0,reserve:0,docs:0}};
 for(const r of records){result.flpp[r.flpp]++;result.kpp[r.kpp]++;for(const key of Object.keys(actions))if(r.flags[key])result.actions[key]++;}return result;}
function matches(record,filter){if(filter==='all')return true;if(Object.hasOwn(actions,filter))return record.flags[filter]===true;const [program,s,...rest]=String(filter).split(':');return !rest.length&&['flpp','kpp'].includes(program)&&statuses.includes(s)&&record[program]===s;}
function mount(root,records,onFilter){
 const doc=root.ownerDocument;const el=(tag,text,cls)=>{const e=doc.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
 const result=summarize(records);root.replaceChildren();root.classList.add('mdash');
 root.append(el('h3','Ringkasan pendampingan'),el('p',result.total+' profil tersimpan pada perangkat ini. Status berasal dari simulasi kemampuan bayar, bukan kelulusan syarat atau keputusan bank.','muted'));
 const grid=el('div',undefined,'mdash-grid');
 for(const program of ['flpp','kpp']){const group=el('section',undefined,'mdash-group');group.append(el('h4',program.toUpperCase()+' · kemampuan bayar'));
 for(const s of statuses){const row=el('div',undefined,'mdash-line');row.append(el('span',labels[s]),el('strong',String(result[program][s]),'mdash-'+s));group.append(row);}grid.append(group);}root.append(grid);
 root.append(el('h4','Hal yang perlu dibahas bersama anggota'),el('p','Angka ini dapat tumpang tindih: satu anggota bisa memiliki beberapa kebutuhan. Defisit dan cadangan melihat kedua simulasi; dokumentasi di bawah 75 hanya menunjukkan catatan/bukti yang dilaporkan sendiri belum lengkap menurut model.','muted'));
 const list=el('ul',undefined,'mdash-actions');for(const key of Object.keys(actions)){const li=el('li');li.append(el('span',actions[key]),el('strong',String(result.actions[key])));list.append(li);}root.append(list);
 const label=el('label','Tampilkan anggota berdasarkan');label.htmlFor='mDashFilter';const select=el('select');select.id='mDashFilter';select.className='btn';select.disabled=!records.length;
 const option=(parent,value,text)=>{const o=el('option',text);o.value=value;parent.append(o);};option(select,'all','Semua anggota');for(const p of ['flpp','kpp']){const group=el('optgroup');group.label=p.toUpperCase();for(const s of statuses)option(group,p+':'+s,labels[s]);select.append(group);}const a=el('optgroup');a.label='Tindak lanjut';for(const key of Object.keys(actions))option(a,key,actions[key]);select.append(a);
 const field=el('div',undefined,'mdash-filter');field.append(label,select);root.append(field);
 const live=el('p',undefined,'muted');live.setAttribute('role','status');root.append(live);
 const update=()=>{const show=records.map(r=>matches(r,select.value));if(onFilter(show)===false)return;live.textContent='Menampilkan '+show.filter(Boolean).length+' dari '+records.length+' anggota. Ekspor dan hapus semua tetap berlaku untuk seluruh profil.';};select.addEventListener('change',update);update();
}
return {describe,summarize,matches,mount};
});
