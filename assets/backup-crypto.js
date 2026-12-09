/* HUNIDAYA backup format v1: 8-byte magic, 16-byte salt, 12-byte IV, AES-GCM ciphertext + 16-byte tag. */
(function(root){'use strict';
function createBackupCodec(crypto){
  if(!crypto || !crypto.subtle) throw new Error('Browser tidak mendukung enkripsi ini.');
  const MAX=2*1024*1024, HEADER=36, TAG=16, magic=new TextEncoder().encode('HUNIBAK1');
  function checkPassword(p){if(typeof p!=='string'||Array.from(p).length<12||Array.from(p).length>128)throw new Error('Gunakan frasa sandi 12 sampai 128 karakter.');}
  function checkPlain(data){
    if(!(data instanceof Uint8Array)||data.length<1||data.length>MAX)throw new Error('Ukuran JSON harus 1 byte sampai 2 MiB.');
    let obj;try{obj=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data));}catch{throw new Error('File bukan JSON UTF-8 yang valid.');}
    if(!obj||obj.aplikasi!=='HUNIDAYA'||!(Array.isArray(obj.profil)||Array.isArray(obj.sesi)))throw new Error('Pilih JSON ekspor Mode pendamping atau Uji pengguna HUNIDAYA.');
  }
  async function derive(p,salt,usage){
    const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey']);
    return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},key,{name:'AES-GCM',length:256},false,[usage]);
  }
  async function encrypt(data,p){checkPassword(p);checkPlain(data);const header=new Uint8Array(HEADER);header.set(magic);header.set(crypto.getRandomValues(new Uint8Array(16)),8);header.set(crypto.getRandomValues(new Uint8Array(12)),24);
    const key=await derive(p,header.slice(8,24),'encrypt');const enc=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:header.slice(24,36),additionalData:header,tagLength:128},key,data));const out=new Uint8Array(HEADER+enc.length);out.set(header);out.set(enc,HEADER);return out;}
  async function decrypt(data,p){checkPassword(p);if(!(data instanceof Uint8Array)||data.length<=HEADER+TAG||data.length>MAX+HEADER+TAG||!magic.every((v,i)=>data[i]===v))throw new Error('Format cadangan tidak valid, terlalu besar, atau tidak didukung.');
    const header=data.slice(0,HEADER),key=await derive(p,header.slice(8,24),'decrypt');let plain;try{plain=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:header.slice(24,36),additionalData:header,tagLength:128},key,data.slice(HEADER)));}catch{throw new Error('Frasa sandi salah atau file rusak.');}checkPlain(plain);return plain;}
  return Object.freeze({MAX,encrypt,decrypt});
}
if(typeof module==='object'&&module.exports)module.exports={createBackupCodec};else root.HuniBackupCodec=createBackupCodec;
})(globalThis);
