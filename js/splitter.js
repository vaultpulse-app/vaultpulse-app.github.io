/* ===== splitter.js : aturan auto-split dan batas harian (fungsi murni) ===== */
const Splitter={
calc(income,bills,pct,days){
 const bt=bills.reduce((a,b)=>a+(+b.amt||0),0),rem=income-bt;
 if(!(income>0))return{err:'Isi gaji lebih dulu'};
 if(rem<0)return{err:'Tagihan tetap melebihi gaji'};
 if(pct.jajan+pct.dana+pct.invest!==100)return{err:'Total persentase harus 100'};
 if(!(days>=1))return{err:'Hari aktif minimal 1'};
 const jajan=Math.floor(rem*pct.jajan/100),dana=Math.floor(rem*pct.dana/100),invest=rem-jajan-dana;
 return{bt,rem,jajan,dana,invest,cap:Math.floor(jajan/days)}},
level(spent,cap){if(cap<=0)return'none';if(spent>cap)return'over';const r=(cap-spent)/cap;return r<.2?'low':r<.45?'mid':'ok'}};
