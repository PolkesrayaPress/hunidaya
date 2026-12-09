/* HUNIDAYA: validated, non-destructive test-session storage. No new keys. */
(function(root){'use strict';
 const score=n=>Number.isInteger(n)&&n>=1&&n<=5;
 const scores=a=>Array.isArray(a)&&a.length===5&&a.every(score);
 function valid(x){return !!x&&Array.isArray(x.records)&&x.records.every(r=>r&&typeof r.kode==='string'&&scores(r.pre)&&scores(r.post)&&score(r.easy))&&(x.pending==null||(typeof x.pending.kode==='string'&&['pre','use','post'].includes(x.pending.phase)&&(x.pending.phase==='pre'||scores(x.pending.pre))));}
 function create(storage,key,legacy){let raw=null,old=null,readable=false,initial={records:[],pending:null};
  try{raw=storage.getItem(key);if(raw===null)old=storage.getItem(legacy);const source=raw??old;if(source!==null){const x=JSON.parse(source);if(!valid(x))throw Error('format');initial=x;}readable=true;}catch(e){}
  function status(){if(!readable)return 'unreadable';try{return storage.getItem(key)===raw&&(raw!==null||storage.getItem(legacy)===old)?'ready':'stale';}catch(e){return 'unreadable';}}
  function write(next){const state=status();if(state!=='ready')return state;if(!valid(next))return 'invalid';try{const value=JSON.stringify(next);storage.setItem(key,value);raw=value;return 'ok';}catch(e){return 'error';}}
  return {initial,status,write};
 }
 const api={create,valid};if(typeof module==='object'&&module.exports)module.exports=api;else root.HuniTestStore=api;
})(globalThis);
