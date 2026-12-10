/* HUNIDAYA Personal Home Journey. In-memory educational plan; no financial amounts or persistence. */
(function(root){'use strict';
  const DURATIONS=[30,60,90];
  const TITLES=['Kenali kemampuan dan kebutuhan','Siapkan rencana dana dan bukti','Periksa rumah, biaya dan dokumen','Tinjau rencana bersama pihak tepercaya'];
  function buildPlan(duration,done){
    if(!DURATIONS.includes(duration)||!Array.isArray(done)||done.length!==4||done.some(v=>typeof v!=='boolean'))throw new TypeError('Pilihan rencana tidak valid.');
    const steps=TITLES.map((title,i)=>({title,from:Math.floor(duration*i/4)+1,to:Math.floor(duration*(i+1)/4),done:done[i]}));
    return {steps,completed:done.filter(Boolean).length,next:done.indexOf(false)};
  }
  function summarize(values){
    if(!Array.isArray(values))throw new TypeError('Status tidak valid.');
    const result={checked:0,issue:0,pending:0};
    for(const v of values){if(v==='checked')result.checked++;else if(v==='issue')result.issue++;else result.pending++;}
    return result;
  }
  function mount(doc){
    const panel=doc.getElementById('hr-journey');if(!panel)return;
    const view=doc.getElementById('huni-persiapan');
    const duration=doc.getElementById('hj-duration'),boxes=[...panel.querySelectorAll('[data-hj-done]')],ranges=[...panel.querySelectorAll('[data-hj-range]')];
    const progress=doc.getElementById('hj-progress'),status=doc.getElementById('hj-status'),checks=doc.getElementById('hj-checks'),reset=doc.getElementById('hj-reset');
    function render(){
      const p=buildPlan(Number(duration.value),boxes.map(b=>b.checked));
      p.steps.forEach((s,i)=>{ranges[i].textContent='Hari '+s.from+' sampai '+s.to;});
      progress.value=p.completed;
      status.textContent=p.completed+' dari 4 aktivitas ditandai selesai. '+(p.next===-1?'Tinjau kembali rencana jika kondisi berubah. Bukan tanda siap membeli rumah.':'Aktivitas berikutnya: '+p.steps[p.next].title+'.');
      checks.textContent=[['HomeCheck','hr-home'],['DocCheck','hr-doc']].map(([name,id])=>{const c=summarize([...doc.getElementById(id).querySelectorAll('[data-hr-check]')].map(f=>f.value));return name+': '+c.checked+' diperiksa / siap, '+c.issue+' bermasalah / belum siap, '+c.pending+' belum diperiksa.';}).join(' ');
    }
    function clear(){duration.value='30';boxes.forEach(b=>{b.checked=false;});render();}
    duration.addEventListener('change',render);boxes.forEach(b=>b.addEventListener('change',render));
    view.addEventListener('change',e=>{if(e.target.matches('#hr-home [data-hr-check],#hr-doc [data-hr-check]'))render();});
    // Existing reset handlers are installed before this module; bubbling observes updated controls.
    view.addEventListener('click',e=>{if(e.target.closest('[data-hr-reset="hr-home"],[data-hr-reset="hr-doc"]'))render();});
    reset.addEventListener('click',clear);clear();
  }
  if(typeof module==='object'&&module.exports)module.exports={buildPlan,summarize,mount};else mount(root.document);
})(globalThis);
