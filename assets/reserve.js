/* HUNIDAYA educational no-income scenario. No storage, network or status mutation. */
(function(root){'use strict';
 function runway(d,h,f){
   if(!d||!h||!f)return null;
   const values=[d.oldRent,d.newCosts,d.maintenance,h.avgExpense,f.payment];
   if(!values.every(n=>Number.isFinite(n)&&n>=0)||!Number.isFinite(f.reserve)||d.oldRent>h.avgExpense||f.payment<=0)return null;
   const outflow=h.avgExpense-d.oldRent+d.newCosts+d.maintenance+f.payment;
   if(!Number.isFinite(outflow)||outflow<=0)return null;
   const months=Math.floor(Math.max(0,f.reserve)/outflow);
   return Number.isSafeInteger(months)?{outflow,months}:null;
 }
 const api={runway};if(typeof module==='object'&&module.exports)module.exports=api;else root.HuniReserve=api;
})(typeof globalThis!=='undefined'?globalThis:this);
