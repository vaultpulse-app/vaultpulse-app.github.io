/* ===== storage.js : simpan, muat, ekspor, impor ===== */
const Storage=(()=>{const K='vaultpulse.v1',mem={};
const iso=(d=new Date())=>d.toISOString().slice(0,10);
const def=()=>({patHash:null,income:5000000,days:30,bills:[{id:1,name:'Cicilan Motor',amt:1500000}],pct:{jajan:50,dana:30,invest:20},
cap:0,spent:0,tx:[],date:iso(),pend:{dana:0,invest:0},dana:{bal:0,target:10000000},bonus:0,inv:[],streak:0,xp:0,hist:[]});
return{def,iso,
load(){try{const r=localStorage.getItem(K)||mem[K];if(r)return Object.assign(def(),JSON.parse(r))}catch(e){}return def()},
save(s){const j=JSON.stringify(s);mem[K]=j;try{localStorage.setItem(K,j)}catch(e){}},
export(s){return JSON.stringify({app:'VaultPulse',ver:1,data:s},null,2)},
parse(t){const o=JSON.parse(t);if(o.app!=='VaultPulse'||!o.data)throw new Error('Berkas bukan backup VaultPulse');return Object.assign(def(),o.data)}}})();
