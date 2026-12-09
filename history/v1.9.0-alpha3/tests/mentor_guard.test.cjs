const test=require('node:test');const assert=require('node:assert/strict');
const {create}=require('../assets/mentor-guard.js');
function storage(raw=null){return {raw,fail:false,getItem(){if(this.fail==='read')throw Error('read');return this.raw},setItem(k,v){if(this.fail==='write')throw Error('write');this.raw=v}}}
const old={profiles:[{kode:'A01',data:{}}]}, next={profiles:[{kode:'A02',data:{}}]};
function lock(){let chain=Promise.resolve();return {request(k,fn){let p=chain.then(fn);chain=p.catch(()=>{});return p}}}
test('empty storage accepted, original schema written',async()=>{let s=storage(),g=create(s,'x',null);assert.equal(g.status(),'ready');assert.equal(await g.write(next),'ok');assert.deepEqual(JSON.parse(s.raw),next)});
test('old data untouched on read',()=>{let s=storage(JSON.stringify(old)),g=create(s,'x',null);assert.deepEqual(g.initial,old);assert.equal(s.raw,JSON.stringify(old))});
test('invalid JSON never overwritten',async()=>{let s=storage('{'),g=create(s,'x',null);assert.equal(g.status(),'unreadable');assert.equal(await g.write(next),'unreadable');assert.equal(s.raw,'{')});
test('stale snapshot refuses write',async()=>{let s=storage(JSON.stringify(old)),g=create(s,'x',null);s.raw='{"profiles":[]}';assert.equal(g.status(),'stale');assert.equal(await g.write(next),'stale');assert.equal(s.raw,'{"profiles":[]}')});
test('failed write retains snapshot',async()=>{let s=storage(JSON.stringify(old)),g=create(s,'x',null);s.fail='write';assert.equal(await g.write(next),'error');s.fail=false;assert.equal(g.status(),'ready');assert.equal(s.raw,JSON.stringify(old))});
test('serialized competing writers: only first commits',async()=>{let s=storage(),l=lock(),a=create(s,'x',l),b=create(s,'x',l);assert.deepEqual(await Promise.all([a.write(old),b.write(next)]),['ok','stale']);assert.deepEqual(JSON.parse(s.raw),old)});
test('double click refused while pending',async()=>{let s=storage(),g=create(s,'x',lock());let a=g.write(old);assert.equal(await g.write(next),'busy');assert.equal(await a,'ok')});
test('lock error not treated as success',async()=>{let s=storage(),g=create(s,'x',{request(){throw Error('blocked')}});assert.equal(await g.write(next),'error');assert.equal(s.raw,null)});
test('external clear recognized',()=>{let s=storage(JSON.stringify(old)),g=create(s,'x',null);s.raw=null;assert.equal(g.status(),'stale')});
test('storage blocked on boot',async()=>{let s=storage();s.fail='read';let g=create(s,'x',null);assert.equal(g.status(),'unreadable');assert.equal(await g.write(next),'unreadable')});
