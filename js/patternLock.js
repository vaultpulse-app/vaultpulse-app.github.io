/* ===== patternLock.js : grid 3x3, titik tengah otomatis, hash ===== */
const PatternLock={
hash(seq){let h1=0xdeadbeef,h2=0x41c6ce57,s=seq.join('-')+'|vp1';for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}
 h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return(4294967296*(2097151&h2)+(h1>>>0)).toString(36)},
PRESET:[0,1,2,5,8],
mount(svg,done){
 const P=[...Array(9)].map((_,i)=>[50+(i%3)*100,50+Math.floor(i/3)*100]);let seq=[],drag=false,bad=false;
 svg.setAttribute('viewBox','0 0 300 300');
 svg.innerHTML='<polyline fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><line stroke-width="7" stroke-linecap="round" opacity=".5"/>'+P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="30" fill="none" stroke="#10B981" stroke-width="2" opacity="0"/><circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#8A98A8"/>`).join('');
 const pl=svg.children[0],ln=svg.children[1],ring=i=>svg.children[2+i*2],dot=i=>svg.children[3+i*2];
 const draw=(cur)=>{const col=bad?'#F4645F':'#10B981';pl.setAttribute('stroke',col);ln.setAttribute('stroke',col);
  pl.setAttribute('points',seq.map(i=>P[i].join(',')).join(' '));
  for(let i=0;i<9;i++){const on=seq.includes(i);ring(i).style.opacity=on?1:0;ring(i).setAttribute('stroke',col);dot(i).setAttribute('fill',on?col:'#8A98A8')}
  if(cur&&seq.length){const a=P[seq.at(-1)];ln.setAttribute('x1',a[0]);ln.setAttribute('y1',a[1]);ln.setAttribute('x2',cur[0]);ln.setAttribute('y2',cur[1])}else ln.setAttribute('x2',ln.getAttribute('x1')||0)&&ln.setAttribute('y2',ln.getAttribute('y1')||0)};
 const xy=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)/r.width*300,(e.clientY-r.top)/r.height*300]};
 const add=i=>{if(seq.includes(i))return;
  if(seq.length){const a=seq.at(-1),ra=a/3|0,ca=a%3,rb=i/3|0,cb=i%3;
   if((ra+rb)%2==0&&(ca+cb)%2==0){const m=(ra+rb)/2*3+(ca+cb)/2;if(!seq.includes(m))seq.push(m)}}
  seq.push(i);buzz(8)};
 const hit=p=>P.findIndex(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<36);
 svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);api.clear();drag=true;const p=xy(e),i=hit(p);if(i>=0)add(i);draw(p)};
 svg.onpointermove=e=>{if(!drag)return;const p=xy(e),i=hit(p);if(i>=0)add(i);draw(p)};
 svg.onpointerup=svg.onpointercancel=()=>{if(!drag)return;drag=false;draw();if(seq.length)done([...seq])};
 const api={clear(){seq=[];bad=false;ln.setAttribute('x2',0);ln.setAttribute('y2',0);ln.setAttribute('x1',0);ln.setAttribute('y1',0);draw()},
  fail(){bad=true;draw();svg.classList.add('shake');buzz([40,40,40]);setTimeout(()=>{svg.classList.remove('shake');api.clear()},550)}};
 api.clear();return api}};
