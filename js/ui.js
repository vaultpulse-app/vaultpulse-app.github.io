/* ===== ui.js : tampilan, motion, alur ===== */
let S=Storage.load(),tab='home',pv={hp:100,tr:100},LK=null,hit=0;
const $=s=>document.querySelector(s),Rp=n=>'Rp '+Math.round(n).toLocaleString('id-ID'),num=v=>parseInt(String(v).replace(/\D/g,''))||0;
const save=()=>Storage.save(S),buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}},sleep=ms=>new Promise(r=>setTimeout(r,ms));
function toast(t){const e=$('#toast');e.textContent=t;e.style.opacity=1;clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.opacity=0,2200)}
function modal(h){$('#md').innerHTML=`<div class="mdl"><div>${h}</div></div>`}const closeM=()=>$('#md').innerHTML='';
const lvl=()=>1+Math.floor(S.xp/100);

const Lock={mode:'unlock',tmp:null,
show(){closeM();$('#lock').classList.remove('h');this.mode=S.patHash?'unlock':'set1';this.draw()},
draw(msg){const m=this.mode,t={unlock:'Masukkan pola untuk membuka brankas',set1:'Buat pola baru (minimal 4 titik)',set2:'Ulangi pola untuk konfirmasi'}[m];
 $('#lock').innerHTML=`<div class="emb">🛡️</div><h1 style="margin:6px 0 0;font-family:Georgia,serif">Vault<i style="color:var(--em);font-style:normal">Pulse</i></h1><p id="lm" style="color:var(--mu)">${msg||t}</p><svg class="pl"></svg>
 ${m==='unlock'?'<button class="sm" onclick="Lock.forgot()">Lupa pola?</button>':'<button class="sm" onclick="Lock.preset()">Pakai pola uji coba (1-2-3-6-9)</button>'}`;
 LK=PatternLock.mount($('#lock svg'),s=>this.done(s))},
done(s){const h=PatternLock.hash(s),m=this.mode;
 if(m==='unlock'){h===S.patHash?this.open():(LK.fail(),$('#lm').textContent='Pola salah, coba lagi')}
 else if(m==='set1'){if(s.length<4){LK.fail();$('#lm').textContent='Minimal 4 titik';return}this.tmp=h;this.mode='set2';setTimeout(()=>this.draw(),250)}
 else{if(h===this.tmp){S.patHash=h;save();toast('Pola tersimpan');this.open()}else{LK.fail();this.mode='set1';setTimeout(()=>this.draw('Tidak cocok, ulangi dari awal'),600)}}},
preset(){S.patHash=PatternLock.hash(PatternLock.PRESET);save();toast('Pola uji coba aktif');this.open()},
open(){buzz(15);$('#lock').classList.add('h');render()},
forgot(){modal(`<h2>Reset pola kunci</h2><p style="color:var(--mu)">Data keuangan tidak dihapus. Hanya pola yang diganti, lalu kamu membuat pola baru. Ketik RESET untuk lanjut.</p><input id="rs" placeholder="RESET"><div class="row" style="margin-top:12px"><button onclick="closeM()">Batal</button><button class="pri" onclick="Lock.doReset()">Reset pola</button></div>`)},
doReset(){if($('#rs').value.trim()!=='RESET'){toast('Ketik RESET dulu');return}S.patHash=null;save();closeM();this.mode='set1';this.draw()}};

function render(){
 $('#hd').textContent='Lv '+lvl()+'  XP '+S.xp+'  Streak '+S.streak;
 $('#nav').innerHTML=[['home','🏰<br><small>Beranda</small>'],['salary','💰<br><small>Gaji</small>'],['assets','🧪<br><small>Aset</small>'],['set','⚙️<br><small>Pengaturan</small>']].map(t=>`<button class="${tab===t[0]?'on':''}" onclick="tab='${t[0]}';render()">${t[1]}</button>`).join('');
 $('#app').innerHTML={home:vHome,salary:vSalary,assets:vAssets,set:vSet}[tab]();
 requestAnimationFrame(()=>setTimeout(motion,30))}
function motion(){if(hit){fl(hit);hit=0}const c=S.cap,r=Math.max(0,c-S.spent),p=c?r/c*100:0,hp=$('.hp'),tr=$('.trail'),us=$('.use'),cm=$('.cap');
 if(hp){hp.style.width=p+'%';hp.style.background=p<20?'var(--co)':p<45?'var(--am)':'var(--em)';tr.style.width=p+'%';pv={hp:p,tr:p}}
 if(us){const sc=Math.max(c*1.25,S.spent*1.05)||1;us.style.width=Math.min(100,S.spent/sc*100)+'%';cm.style.left=(c/sc*100)+'%'}
 document.querySelectorAll('.liq').forEach(e=>e.style.transform=`translateY(${e.dataset.y}px)`)}

function fl(a){const c=$('#hpc');if(!c)return;const e=document.createElement('div');e.className='fl';e.textContent='-'+Rp(a);c.appendChild(e);c.classList.add('hit');setTimeout(()=>{e.remove();c.classList.remove('hit')},1100)}
function hero(L){const xp=S.xp%100,col={ok:'#10B981',mid:'#F59E0B',low:'#F4645F',over:'#F4645F',none:'#4F8CFF'}[L],ko=L==='over',
 eye=ko?'<path d="M-9-2l6 6m0-6l-6 6M3-2l6 6m0-6l-6 6" stroke="#0F1419" stroke-width="2"/>':'<circle cx="-6" cy="1" r="2.2" fill="#0F1419"/><circle cx="6" cy="1" r="2.2" fill="#0F1419"/>',
 mo=L==='ok'?'M-5 9q5 5 10 0':ko?'M-5 11q5-5 10 0':'M-4 10h8';
 return`<section class="card hero full"><svg class="av" viewBox="-40 -50 80 100"><ellipse cx="0" cy="46" rx="26" ry="5" fill="#000" opacity=".4"/><g class="bob"><circle r="40" cy="-2" fill="${col}" opacity=".14"/><path d="M-16 14h32v26h-32z" fill="#2a3846" stroke="${col}" stroke-width="2"/><path d="M-4 18h8v18h-8z" fill="${col}"/><rect x="-14" y="-24" width="28" height="34" rx="10" fill="#E9C9A0"/><path d="M-16-6v-14q16-16 32 0v14h-5v-6h-22v6z" fill="#3a4a5c" stroke="${col}" stroke-width="2"/><path d="M0-30v10" stroke="${col}" stroke-width="3"/><g transform="translate(0 -8)">${eye}<path d="${mo}" fill="none" stroke="#0F1419" stroke-width="2"/></g><path d="M22 4l8-22" stroke="#cbd5e1" stroke-width="4"/><path d="M19 4h10" stroke="${col}" stroke-width="3"/></g></svg>
 <div class="hi"><b style="font-family:Georgia,serif;font-size:18px">Penjaga Brankas</b><div class="n" style="color:var(--go)">Level ${lvl()} · 🔥 Streak ${S.streak} hari</div><div class="bar xp"><div style="width:${xp}%;background:var(--go)"></div></div><small class="n" style="color:var(--mu)">${xp}/100 XP ke level berikutnya</small></div></section>`}
function quests(){const q=[['Proses gaji bulan ini',S.cap>0],['Catat pengeluaran hari ini',S.tx.length>0],['Jaga jajan di bawah batas',S.cap>0&&S.spent<=S.cap]];
 return`<section class="card full"><h2>⚔ Misi Harian</h2>${q.map(a=>`<div class="q ${a[1]?'dn':''}"><span class="ck">${a[1]?'✔':''}</span>${a[0]}</div>`).join('')}<small style="color:var(--mu)">Tutup hari dengan AMAN untuk XP dan streak.</small></section>`}
function vHome(){const c=S.cap,r=Math.max(0,c-S.spent),L=Splitter.level(S.spent,c),prev=pv.hp;
 const B={none:['wr','Belum ada batas harian. Buka tab Gaji dan proses gaji dulu.'],ok:['ok','Stamina aman. Jajan bijak hari ini.'],mid:['wr','Sisa di bawah 45%. Mulai hemat, tahan jajan tambahan.'],low:['dg','Sisa di bawah 20%. Hampir habis, tahan semua jajan.'],over:['dg','Batas harian terlewati. Hentikan jajan, tutup hari saat siap.']}[L];
 return hero(L)+`<div class="ban full ${B[0]}">${B[1]}</div>
 <section class="card" id="hpc"><h2>❤ HP Stamina Jajan</h2><div class="stats n"><div><b>${Rp(c)}</b><span>Batas hari ini</span></div><div><b>${Rp(S.spent)}</b><span>Terpakai</span></div><div><b class="${L==='over'?'neg':'pos'}">${Rp(r)}</b><span>Sisa aman</span></div></div>
 <h3>Sisa aman</h3><div class="bar hpb"><div class="trail" style="width:${prev}%"></div><div class="hp" style="width:${prev}%"></div></div>
 <h3>Terpakai (garis emas = batas)</h3><div class="bar"><div class="use"></div><div class="cap" style="left:100%"></div></div>
 <small style="color:var(--mu)">Hari: ${new Date(S.date).toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})}</small></section>
 <section class="card"><h2>Catat Pengeluaran</h2><label>Nominal (Rp)</label><input id="ea" class="n" inputmode="numeric" placeholder="25000"><label>Catatan</label><input id="en" placeholder="Makan siang">
 <div class="row" style="margin-top:12px"><button class="pri" onclick="addExp()">Catat</button><button onclick="closeDay()">Tutup Hari</button></div></section>
 ${quests()}<section class="card full"><h2>Transaksi Hari Ini</h2>${S.tx.length?S.tx.slice(0,6).map(t=>`<div class="tx n"><span>${esc(t.note||'Jajan')}${t.over?`<br><small>Melewati batas: ${esc(t.reason)}</small>`:''}</span><b>${Rp(t.amt)}</b></div>`).join(''):'<small style="color:var(--mu)">Belum ada pengeluaran hari ini.</small>'}</section>`}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function addExp(){const a=num($('#ea').value),n=$('#en').value.trim();if(!S.cap)return toast('Proses gaji dulu di tab Gaji');if(!a)return toast('Isi nominal');
 if(S.spent+a>S.cap){buzz([30,30,60]);modal(`<h2 class="neg">Menembus batas harian</h2><p class="n">Pengeluaran ${Rp(a)} membuat total ${Rp(S.spent+a)} dari batas ${Rp(S.cap)}. Lebih ${Rp(S.spent+a-S.cap)}.</p><label>Alasan (wajib)</label><input id="rz"><div class="row" style="margin-top:12px"><button onclick="closeM()">Batal</button><button class="dng" onclick="forceExp(${a},'${esc(n).replace(/'/g,'’')}')">Lanjut</button></div>`);return}
 commit(a,n)}
function forceExp(a,n){const z=$('#rz').value.trim();if(!z)return toast('Isi alasan dulu');closeM();commit(a,n,z)}
function commit(a,n,z){hit=a;S.spent+=a;S.tx.unshift({amt:a,note:n,over:!!z,reason:z||''});save();buzz(z?[50,30,50]:12);render()}
function closeDay(){if(!S.cap)return toast('Belum ada batas harian');const ok=S.spent<=S.cap,r=Math.max(0,S.cap-S.spent);
 modal(`<h2>Rekap Akhir Hari</h2><p class="n"><b style="font-size:22px" class="${ok?'pos':'neg'}">${ok?'AMAN':'OVER'}</b><br>Terpakai ${Rp(S.spent)} dari ${Rp(S.cap)}</p>
 ${ok&&r>0?`<label style="display:flex;gap:8px;align-items:center;color:var(--tx);font-size:14px"><input type="checkbox" id="ro" checked style="width:auto">Pindahkan sisa ${Rp(r)} ke Toples Bonus</label>`:''}
 <p style="color:var(--mu)">${ok?'Streak bertambah dan kamu dapat XP.':'Streak kembali ke 0, XP hiburan kecil.'}</p><div class="row"><button onclick="closeM()">Batal</button><button class="pri" onclick="doClose()">Tutup hari</button></div>`)}
function doClose(){const ok=S.spent<=S.cap,r=Math.max(0,S.cap-S.spent),L0=lvl(),ro=$('#ro');
 if(ok){S.streak++;S.xp+=10+Math.round(r/S.cap*20);if(ro&&ro.checked)S.bonus+=r}else{S.streak=0;S.xp+=2}
 S.hist.unshift({date:S.date,spent:S.spent,cap:S.cap,status:ok?'AMAN':'OVER'});S.hist=S.hist.slice(0,60);
 S.date=Storage.iso(new Date(new Date(S.date).getTime()+864e5));S.spent=0;S.tx=[];save();closeM();pv={hp:0,tr:0};buzz(ok?[20,40,20]:[60,40,60]);toast(lvl()>L0?'Naik level!':ok?'Hari ditutup: AMAN':'Hari ditutup: OVER');render()}

function vSalary(){return`<section class="card"><h2>Auto-Split Gaji</h2><label>Gaji masuk (Rp)</label><input class="n" inputmode="numeric" value="${S.income.toLocaleString('id-ID')}" onchange="S.income=num(this.value);this.value=S.income.toLocaleString('id-ID');upd()">
 <label>Hari aktif per bulan</label><input class="n" inputmode="numeric" value="${S.days}" onchange="S.days=num(this.value);upd()">
 <h3 style="margin-top:14px">Persentase kantong (total 100)</h3><div class="row n">${[['jajan','Jajan'],['dana','Dana & Tabungan'],['invest','Investasi']].map(k=>`<div><label>${k[1]}</label><input inputmode="numeric" value="${S.pct[k[0]]}" onchange="S.pct.${k[0]}=num(this.value);upd()"></div>`).join('')}</div></section>
 <section class="card"><h2>Brankas Tagihan</h2><div id="bl">${billsH()}</div><button class="sm" style="margin-top:8px" onclick="S.bills.push({id:Date.now(),name:'Tagihan baru',amt:0});save();billsR()">+ Tambah tagihan</button></section>
 <section class="card full"><h2>Pratinjau 3 Tahap</h2><div id="pv"></div><button class="pri" style="width:100%;margin-top:12px" onclick="runSplit()">Proses Gaji &amp; Bagi Otomatis</button></section>`}
const billsH=()=>S.bills.map((b,i)=>`<div class="row" style="margin-bottom:6px"><input value="${esc(b.name)}" onchange="S.bills[${i}].name=this.value;upd()"><input class="n" inputmode="numeric" value="${b.amt.toLocaleString('id-ID')}" onchange="S.bills[${i}].amt=num(this.value);this.value=S.bills[${i}].amt.toLocaleString('id-ID');upd()"><button class="sm dng" onclick="S.bills.splice(${i},1);save();billsR()">Hapus</button></div>`).join('')||'<small style="color:var(--mu)">Belum ada tagihan tetap.</small>';
function billsR(){$('#bl').innerHTML=billsH();upd()}
function upd(){save();const r=Splitter.calc(S.income,S.bills,S.pct,S.days),e=$('#pv');if(!e)return;
 e.innerHTML=r.err?`<div class="ban dg">${r.err}</div>`:`<div class="tx n"><span>1. Tagihan terkunci</span><b>${Rp(r.bt)}</b></div><div class="tx n"><span>Sisa dibagi</span><b>${Rp(r.rem)}</b></div><div class="tx n"><span>2. Jajan (${S.pct.jajan}%)</span><b>${Rp(r.jajan)}</b></div><div class="tx n"><span>Dana Darurat &amp; Tabungan (${S.pct.dana}%)</span><b>${Rp(r.dana)}</b></div><div class="tx n"><span>Investasi (${S.pct.invest}%)</span><b>${Rp(r.invest)}</b></div><div class="tx n"><span>3. Batas aman harian (${S.days} hari)</span><b class="pos">${Rp(r.cap)}</b></div>`}
async function runSplit(){const r=Splitter.calc(S.income,S.bills,S.pct,S.days);if(r.err)return toast(r.err);
 const st=['Tahap 1: Brankas Tagihan mengunci '+Rp(r.bt),'Tahap 2: Sisa '+Rp(r.rem)+' dibagi ke kantong','Tahap 3: Batas harian '+Rp(r.cap)];
 modal(`<h2>Memproses gaji</h2><div class="coins">${[...Array(9)].map((_,i)=>`<i class="coin" style="left:${6+i*11}%;animation-delay:${i*.12}s"></i>`).join('')}</div>${st.map((t,i)=>`<div class="st n" id="s${i}">${t}</div>`).join('')}<div id="fin"></div>`);
 for(let i=0;i<3;i++){await sleep(700);$('#s'+i).classList.add('on');buzz(15)}
 S.cap=r.cap;S.spent=0;S.tx=[];S.pend.dana+=r.dana;S.pend.invest+=r.invest;save();pv={hp:0,tr:0};await sleep(500);
 $('#fin').innerHTML='<button class="pri" style="width:100%;margin-top:8px" onclick="closeM();tab=\'home\';render()">Selesai, ke Beranda</button>'}

function jar(p,col,id,lab,val){const y=Math.round(150-Math.min(1,Math.max(0,p))*130);
 return`<div class="jw"><svg viewBox="0 0 120 160"><defs><clipPath id="c${id}"><path d="M25 10h70v12q12 8 12 28v90q0 14-14 14H27q-14 0-14-14V50q0-20 12-28z"/></clipPath></defs><g clip-path="url(#c${id})"><g class="liq" style="transform:translateY(165px)" data-y="${y}"><path class="w" fill="${col}" opacity=".55" d="M-120 0q30-10 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0V200H-120z"/><path class="w w2" fill="${col}" opacity=".4" d="M-120 4q30 10 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0V200H-120z"/></g></g><path d="M25 10h70v12q12 8 12 28v90q0 14-14 14H27q-14 0-14-14V50q0-20 12-28z" fill="none" stroke="#2a3846" stroke-width="3"/></svg><div class="pc n">${Math.round(Math.min(1,p)*100)}%</div><b class="n">${val}</b><br><small>${lab}</small></div>`}
function vAssets(){const d=S.dana;
 return`<section class="card full"><h2>Toples Cairan</h2><div class="jars">${jar(d.target?d.bal/d.target:0,'#10B981','d','Dana Darurat &amp; Tabungan',Rp(d.bal))}${jar(S.cap?S.bonus/(S.cap*7):0,'#E9B949','b','Toples Bonus (rollover)',Rp(S.bonus))}</div>
 <label>Target dana darurat (Rp)</label><input class="n" inputmode="numeric" value="${d.target.toLocaleString('id-ID')}" onchange="S.dana.target=num(this.value)||1;save();render()"><small style="color:var(--mu)">Toples bonus penuh saat setara 7 hari batas harian.</small></section>
 <section class="card"><h2>Setor ke Aset</h2><p class="n" style="color:var(--mu);margin:0 0 6px">Jatah belum disetor: Dana ${Rp(S.pend.dana)}, Investasi ${Rp(S.pend.invest)}. Setoran tidak masuk statistik jajan.</p>
 <label>Tujuan</label><select id="st" onchange="$('#sn').style.display=this.value==='inv'?'block':'none'"><option value="dana">Dana Darurat &amp; Tabungan</option><option value="inv">Investasi</option></select>
 <input id="sn" list="il" placeholder="Nama aset, mis. Reksa dana" style="display:none;margin-top:6px"><datalist id="il">${S.inv.map(i=>`<option value="${esc(i.name)}">`).join('')}</datalist>
 <label>Nominal (Rp)</label><input id="sa" class="n" inputmode="numeric"><button class="pri" style="margin-top:12px;width:100%" onclick="deposit()">Setor</button></section>
 <section class="card"><h2>Peta Investasi</h2>${S.inv.length?S.inv.map((v,i)=>{const pl=v.value-v.cost,pc=v.cost?pl/v.cost*100:0;return`<div class="tx n" style="display:block"><div class="row"><b>${esc(v.name)}</b><span class="${pl>=0?'pos':'neg'}" style="text-align:right">${pl>=0?'+':''}${Rp(pl)} (${pc.toFixed(1)}%)</span></div><small>Modal ${Rp(v.cost)} · Nilai ${Rp(v.value)}</small><div class="row" style="margin-top:6px"><input class="n" inputmode="numeric" id="mv${i}" placeholder="Nilai pasar baru"><button class="sm" onclick="setVal(${i})">Update</button></div></div>`}).join(''):'<small style="color:var(--mu)">Belum ada investasi. Setor dari jatah investasi.</small>'}</section>`}
function deposit(){const a=num($('#sa').value),t=$('#st').value;if(!a)return toast('Isi nominal');
 if(t==='dana'){if(a>S.pend.dana)return toast('Melebihi jatah dana belum disetor');S.pend.dana-=a;S.dana.bal+=a}
 else{const n=$('#sn').value.trim();if(!n)return toast('Isi nama aset');if(a>S.pend.invest)return toast('Melebihi jatah investasi belum disetor');S.pend.invest-=a;
  const x=S.inv.find(i=>i.name.toLowerCase()===n.toLowerCase());x?(x.cost+=a,x.value+=a):S.inv.push({name:n,cost:a,value:a})}
 save();buzz(20);toast('Setoran tercatat');render()}
function setVal(i){const v=num($('#mv'+i).value);if(!v)return toast('Isi nilai pasar');S.inv[i].value=v;save();render()}

function vSet(){return`<section class="card"><h2>Pola Kunci</h2><p style="color:var(--mu);margin:0 0 8px">Ganti pola kapan saja. Kamu langsung menggambar pola baru.</p><button onclick="S.patHash=null;save();Lock.show()">Ganti pola</button></section>
 <section class="card"><h2>Backup Lokal (JSON)</h2><div class="row"><button onclick="bk()">Buat backup</button><button onclick="$('#fi').click()">Pilih berkas</button></div><input id="fi" type="file" accept=".json,application/json" hidden onchange="rf(this)">
 <textarea id="bt" placeholder="JSON backup muncul di sini. Tempel JSON lalu tekan Pulihkan."></textarea><div class="row"><button onclick="navigator.clipboard&&navigator.clipboard.writeText($('#bt').value).then(()=>toast('Disalin'))">Salin</button><button onclick="dl()">Unduh</button><button class="pri" onclick="rs()">Pulihkan</button></div></section>
 <section class="card full"><h2>Data</h2><button class="dng" onclick="modal('<h2>Hapus semua data?</h2><p style=&quot;color:var(--mu)&quot;>Semua data dan pola dihapus. Buat backup dulu.</p><div class=&quot;row&quot;><button onclick=&quot;closeM()&quot;>Batal</button><button class=&quot;dng&quot; onclick=&quot;wipe()&quot;>Hapus</button></div>')">Hapus semua data</button></section>`}
const bk=()=>{$('#bt').value=Storage.export(S)};
function dl(){bk();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([$('#bt').value],{type:'application/json'}));a.download='vaultpulse-backup-'+Storage.iso()+'.json';a.click();toast('Jika tidak terunduh, gunakan Salin')}
function rf(i){const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{$('#bt').value=r.result;toast('Berkas dimuat, tekan Pulihkan')};r.readAsText(f)}
function rs(){try{const n=Storage.parse($('#bt').value);S=n;save();toast('Backup dipulihkan');pv={hp:0,tr:0};if(!S.patHash)Lock.show();else render()}catch(e){toast('Backup tidak valid')}}
function wipe(){S=Storage.def();save();closeM();pv={hp:0,tr:0};Lock.show()}

Lock.show();
