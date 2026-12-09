/* HUNIDAYA 1.9.0-alpha1 | local snapshot guard; no schema or key change. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.HuniMentorGuard=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
function create(storage,key,locks){
 let snapshot=null,readable=false,busy=false,initial={profiles:[]};
 try{snapshot=storage.getItem(key);if(snapshot!==null){const data=JSON.parse(snapshot);if(!data||!Array.isArray(data.profiles))throw Error('format');initial=data;}readable=true;}catch(e){}
 const status=()=>{if(!readable)return 'unreadable';try{return storage.getItem(key)===snapshot?'ready':'stale';}catch(e){return 'unreadable';}};
 const commit=next=>{const state=status();if(state!=='ready')return state;try{const raw=JSON.stringify(next);storage.setItem(key,raw);snapshot=raw;return 'ok';}catch(e){return 'error';}};
 const coordinated=!!(locks&&typeof locks.request==='function');
 async function write(next){if(busy)return 'busy';busy=true;try{return coordinated?await locks.request('hunidaya:write:'+key,()=>commit(next)):commit(next);}catch(e){return 'error';}finally{busy=false;}}
 return {initial,status,write,coordinated,get busy(){return busy;}};
}
return {create};
});
