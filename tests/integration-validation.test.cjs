// Original synthetic test harness authored for HUN-INTEG-01. Only new/replaced code executes.
const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');
const base=path.join(__dirname,'..');const {create,valid}=require('../assets/test-store.js');
const K='hunidaya.uji.v1',L='jejakcicil.uji.v1';const empty={records:[],pending:null};const score=[1,2,3,4,5];const entry={kode:'P01',pre:score,post:score,easy:3};const fixture={records:[entry],pending:null};
function storage(init={}){const m=new Map(Object.entries(init));return {m,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};}
test('S01 fresh write, round trip unchanged schema',()=>{const s=storage(),g=create(s,K,L);assert.deepEqual(g.initial,empty);assert.equal(g.write(fixture),'ok');assert.deepEqual(create(s,K,L).initial,fixture);});
test('S02 write failure leaves previous bytes intact',()=>{const s=storage({[K]:JSON.stringify(fixture)}),g=create(s,K,L);s.setItem=()=>{throw Error('quota')};assert.equal(g.write(empty),'error');assert.deepEqual(JSON.parse(s.m.get(K)),fixture);});
test('S03 stale snapshot prevents overwrite',()=>{const s=storage(),a=create(s,K,L),b=create(s,K,L);assert.equal(a.write(fixture),'ok');assert.equal(b.write(empty),'stale');assert.deepEqual(JSON.parse(s.m.get(K)),fixture);});
test('S04 malformed existing data preserved',()=>{const s=storage({[K]:'{broken'}),g=create(s,K,L);assert.equal(g.status(),'unreadable');assert.equal(g.write(empty),'unreadable');assert.equal(s.m.get(K),'{broken');});
test('S05 legacy source read only until explicit write, retained after write',()=>{const raw=JSON.stringify(fixture),s=storage({[L]:raw}),g=create(s,K,L);assert.deepEqual(g.initial,fixture);assert.equal(s.m.has(K),false);assert.equal(g.write(empty),'ok');assert.equal(s.m.get(L),raw);assert.deepEqual(create(s,K,L).initial,empty);});
test('S06 legacy change before first save rejected',()=>{const s=storage({[L]:JSON.stringify(fixture)}),g=create(s,K,L);s.m.set(L,JSON.stringify(empty));assert.equal(g.write(fixture),'stale');assert.equal(s.m.has(K),false);});
test('S07 malformed numeric score blocked',()=>{const s=storage(),g=create(s,K,L);assert.equal(g.write({records:[{...entry,easy:9}],pending:null}),'invalid');assert.equal(s.m.size,0);assert.equal(valid({records:[{...entry,pre:['=1',2,3,4,5]}]}),false);});
test('S08 valid pre-use-post transitions and incomplete phase rejected',()=>{const s=storage(),g=create(s,K,L);assert.equal(g.write({...empty,pending:{kode:'P01',phase:'pre'}}),'ok');assert.equal(g.write({...empty,pending:{kode:'P01',phase:'use'}}),'invalid');assert.equal(g.write({...empty,pending:{kode:'P01',phase:'use',pre:score}}),'ok');assert.equal(g.write({...empty,pending:{kode:'P01',phase:'post',pre:score}}),'ok');assert.equal(g.write(fixture),'ok');});
test('S09 blocked reads cannot write',()=>{const s=storage();s.getItem=()=>{throw Error('blocked')};const g=create(s,K,L);assert.equal(g.write(fixture),'unreadable');assert.equal(s.m.size,0);});
test('S10 current empty data takes precedence over legacy',()=>{const g=create(storage({[K]:JSON.stringify(empty),[L]:JSON.stringify(fixture)}),K,L);assert.deepEqual(g.initial,empty);});
const scope='https://example.invalid/hunidaya/',prefix='hunidaya-shell:'+scope+':',cache=prefix+'1.9.0-beta1';
function worker(){const handlers={},cached=new Map([[scope+'index.html',new Response('installed index')],[scope+'backup.html',new Response('installed backup')],[scope+'assets/quiz.js',new Response('installed script')]]),deleted=[],added=[];let claims=0;
 const self={registration:{scope},clients:{claim:async()=>{claims++}},addEventListener:(k,f)=>handlers[k]=f};
 const caches={open:async name=>{assert.equal(name,cache);return {match:async url=>cached.get(url)?.clone(),addAll:async reqs=>added.push(...reqs.map(x=>x.url))}},keys:async()=>[cache,prefix+'old','other-app', 'hunidaya-shell:https://example.invalid/other/:old'],delete:async k=>{deleted.push(k);return true}};
 vm.runInNewContext(fs.readFileSync(path.join(base,'sw.js'),'utf8'),{self,caches,URL,Request,Response,fetch:()=>{throw Error('unexpected network')}});
 async function dispatch(url,mode='navigate',method='GET'){let res;handlers.fetch({request:{url,mode,method},respondWith:p=>res=p});return res?await res:undefined;}
 async function lifecycle(k){let promise;handlers[k]({waitUntil:p=>promise=p});await promise;}
 return {dispatch,lifecycle,cached,deleted,added,get claims(){return claims}};
}
test('W01 root and index query same cached shell',async()=>{const w=worker();for(const url of [scope,scope+'?demo=1',scope+'index.html?demo=1'])assert.equal(await (await w.dispatch(url)).text(),'installed index');});
test('W02 backup query returns cached backup, not index',async()=>{const w=worker();assert.equal(await(await w.dispatch(scope+'backup.html?from=security')).text(),'installed backup');});
test('W03 static asset uses same version cache',async()=>{const w=worker();assert.equal(await(await w.dispatch(scope+'assets/quiz.js','cors')).text(),'installed script');});
test('W04 missing asset returns 503, no network',async()=>{const w=worker();w.cached.delete(scope+'assets/quiz.js');assert.equal((await w.dispatch(scope+'assets/quiz.js','cors')).status,503);});
test('W05 missing navigation returns 503, no network',async()=>{const w=worker();w.cached.delete(scope+'index.html');assert.equal((await w.dispatch(scope)).status,503);});
test('W06 unrelated scopes, origins, methods unaffected',async()=>{const w=worker();for(const [url,method] of [['https://example.invalid/other/','GET'],['https://outside.invalid/','GET'],[scope,'POST']])assert.equal(await w.dispatch(url,'navigate',method),undefined);});
test('W07 activation only removes older same-scope cache',async()=>{const w=worker();await w.lifecycle('activate');assert.deepEqual(w.deleted,[prefix+'old']);assert.equal(w.claims,1);});
test('W08 install includes new store and backup dependencies',async()=>{const w=worker();await w.lifecycle('install');for(const p of ['index.html','backup.html','assets/test-store.js','assets/backup-crypto.js','assets/quiz.js','assets/Housing.webp'])assert.ok(w.added.includes(scope+p));});
