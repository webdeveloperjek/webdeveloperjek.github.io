// UI (projects, skills, certificates, viewer, form, scrollspy) and the hero animation. Needs data.js loaded first.

// ---------- projects
const L=P.map((x,i)=>({t:x.t,tag:x.k,imgs:x.i.map(f=>B+f),d:x.d,u:x.u,s:STACKS[i]||[]}));
const ks=['All',...new Set(P.map(x=>x.k))];
fl.innerHTML=ks.map((k,n)=>`<button class="${n?'':'on'}" data-k="${k}">${k}</button>`).join('');
function rp(k){pg.innerHTML=P.map((x,n)=>({x,n})).filter(o=>k==='All'||o.x.k===k).map(({x,n})=>`<button class="pc sp" data-n="${n}"><img src="${B+x.i[0]}" alt="${x.t}" loading="lazy"><span class="tag">${x.k}</span><span class="go">↗</span><h3>${x.t}</h3></button>`).join('')}
rp('All');
fl.onclick=e=>{const b=e.target.closest('button');if(!b)return;fl.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));rp(b.dataset.k)};
pg.onclick=e=>{const b=e.target.closest('.pc');if(b)openV(L,+b.dataset.n)};

// ---------- viewer (projects and certificates)
let VL=[],vi=0,vj=0;
function openV(list,i,j=0){VL=list;vi=i;vj=j;paintV();if(!dlg.open)dlg.showModal()}
function paintV(focus){
const x=VL[vi],n=x.imgs?x.imgs.length:0,multi=VL.length>1;
const media=x.pdf?`<div class="vm vpf"><iframe class="vpdf" src="${x.pdf}#view=FitH" title="${x.t}"></iframe></div>`
:`<figure class="vm"><img src="${x.imgs[vj]}" alt="${x.t}">${n>1?`<button class="vp" data-a="ip" aria-label="Previous image">‹</button><button class="vn" data-a="in" aria-label="Next image">›</button><span class="vk mono">${vj+1} / ${n}</span>`:''}</figure>`;
const thumbs=!x.pdf&&n>1?`<div class="vt">${x.imgs.map((s,k)=>`<button data-j="${k}" aria-label="Image ${k+1}" aria-pressed="${k===vj}"><img src="${s}" alt="" loading="lazy"></button>`).join('')}</div>`:'';
vw.innerHTML=`<header class="vh"><span class="mono">${x.tag}${multi?` · ${vi+1} / ${VL.length}`:''}</span><div class="vc">${multi?'<button data-a="p" aria-label="Previous item">←</button><button data-a="n" aria-label="Next item">→</button>':''}<button data-a="x">Close</button></div></header>
<div class="vb"><div class="vg">${media}${thumbs}</div>
<aside class="vi"><h3>${x.t}</h3>${x.s&&x.s.length?`<div class="vs">${x.s.map(s=>`<span>${s}</span>`).join('')}</div>`:''}<div class="vd">${x.d}</div><div class="va">${x.u?`<a class="btn pri" href="${x.u}" target="_blank" rel="noopener">${x.ul||'Visit project'} ↗</a>`:''}${x.pdf?`<a class="btn" href="${x.pdf}" target="_blank" rel="noopener">Open in new tab ↗</a>`:''}</div></aside></div>`;
dlg.querySelector('.vi').scrollTop=0;if(focus){const f=vw.querySelector(`[data-a="${focus}"]`);f&&f.focus()}}
function stepV(a){const n=VL[vi].imgs.length;
if(a==='ip')vj=(vj-1+n)%n;else if(a==='in')vj=(vj+1)%n;
else{vi=(vi+(a==='p'?-1:1)+VL.length)%VL.length;vj=0}
paintV(a)}
dlg.onclick=e=>{const b=e.target.closest('[data-a],[data-j]');
if(!b){if(e.target===dlg)dlg.close();return}
if(b.dataset.j!=null){vj=+b.dataset.j;paintV();return}
b.dataset.a==='x'?dlg.close():stepV(b.dataset.a)};
addEventListener('keydown',e=>{if(!dlg.open||(e.key!=='ArrowLeft'&&e.key!=='ArrowRight'))return;
const r=e.key==='ArrowRight';stepV(VL[vi].imgs.length>1?(r?'in':'ip'):(r?'n':'p'))});

// ---------- skills, certificates, Behance, form
const CL=C.map(([f,t,u])=>({t,tag:'Certificate',imgs:[I+encodeURI(f)],d:`<p>${t}</p><p>Issued to Jeric Yambot.</p>`,u,ul:'Verify certificate',s:[]}));
cg.innerHTML=C.map(([f,t,u],n)=>`<figure><button data-n="${n}" aria-label="Enlarge ${t}"><img src="${I+encodeURI(f)}" alt="${t}" loading="lazy"></button><figcaption>${t}${u?` · <a href="${u}" target="_blank" rel="noopener">Verify</a>`:''}</figcaption></figure>`).join('');
cg.onclick=e=>{const b=e.target.closest('button');if(b)openV(CL,+b.dataset.n)};
bh.innerHTML=BEHANCE_IDS.map(i=>`<iframe sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" src="https://www.behance.net/embed/project/${i}?ilo0=1" loading="lazy" allowfullscreen allow="clipboard-write" referrerpolicy="strict-origin-when-cross-origin" title="Behance project ${i}"></iframe>`).join('');
// packages (Services) and the quote form
svc.innerHTML=PACKAGES.map(p=>`<div class="t sp pkg"><h3>${p.n}</h3><p>${p.d}</p><ul>${p.inc.map(x=>`<li>${x}</li>`).join('')}</ul><button class="btn" data-pk="${p.id}">${p.id==='custom-request'?'Describe it':'Get a quote'}</button></div>`).join('');
pk.innerHTML=PACKAGES.map(p=>`<label class="pkc" title="${p.d}"><input type="checkbox" name="pk" value="${p.id}"><span><b>${p.n}</b><small>${p.d}</small></span></label>`).join('');
svc.onclick=e=>{const b=e.target.closest('[data-pk]');if(!b)return;const c=pk.querySelector(`input[value="${b.dataset.pk}"]`);if(c){c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))}document.getElementById('contact').scrollIntoView({behavior:'smooth'});setTimeout(()=>f.elements['name'].focus({preventScroll:true}),700)};
pk.addEventListener('change',()=>{const on=pk.querySelector('input[value="custom-request"]').checked;cxw.hidden=!on;f.elements['custom'].required=on;if(on)f.elements['custom'].focus({preventScroll:true})});
const say=(cls,html)=>{fs.className=cls;fs.innerHTML=html};
f.onsubmit=async e=>{e.preventDefault();
const d=new FormData(f),B2={name:d.get('name'),email:d.get('email'),phone:d.get('phone'),custom:d.get('custom'),timeline:d.get('timeline'),message:d.get('message'),packages:d.getAll('pk'),website:d.get('website')};
if(!B2.packages.length){say('err','Pick at least one package so I can quote it.');return}
if(!f.checkValidity()){f.reportValidity();return}
const names=PACKAGES.filter(p=>B2.packages.includes(p.id)).map(p=>p.n).join(', '),
mailto=()=>`mailto:jericyambot134@gmail.com?subject=${encodeURIComponent('Quote request: '+names)}&body=${encodeURIComponent(B2.message+'\n\nPackages: '+names+(B2.custom?' ('+B2.custom+')':'')+'\nTimeline: '+(B2.timeline||'-')+'\n'+B2.name+' ('+B2.email+(B2.phone?', '+B2.phone:'')+')')}`;
if(!FORM_ENDPOINT){location.href=mailto();say('ok','Opening your email app with the request filled in...');return}
fbtn.disabled=true;fbtn.textContent='Sending...';say('','');
try{const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(B2)}),j=await r.json();
if(!r.ok||!j.ok)throw new Error(j.error||'Request failed');
say('ok',`Thanks ${B2.name.split(' ')[0]}, your request is in (ref ${j.ref}). ${j.client_copy===false?'I could not email your copy, but I received everything and will reply soon.':`A quote summary is on its way to ${B2.email}, check spam if you do not see it.`}`);f.reset()}
catch(err){say('err',`${err.message==='Request failed'||err instanceof TypeError?'Could not send right now.':err.message} <a href="${mailto()}">Email me directly</a> instead.`)}
finally{fbtn.disabled=false;fbtn.textContent='Send request'}};
yr.textContent=new Date().getFullYear();
// CV viewer
const CVL=[{t:'Jeric Yambot: CV 2026',tag:'CV',pdf:CV,u:CV,ul:'Download CV',s:['Full-stack','WooCommerce','Technical SEO'],d:'<p>The complete 2026 CV: professional experience, skills and proficiency, education, training and certificates.</p><p>If the preview is blank on your device, use Open in new tab.</p>'}];
document.addEventListener('click',e=>{if(e.target.closest('[data-cv]')){e.preventDefault();openV(CVL,0)}});
// brands and clients
bk.innerHTML=BRANDS.map(b=>`<a class="bc t sp" href="${b.u}" target="_blank" rel="noopener"><span class="lg${b.logo?'':' wm'}">${b.logo?`<img src="${I}brands/${b.logo}" alt="${b.n} logo" loading="lazy" onerror="this.parentNode.classList.add('wm');this.replaceWith(document.createTextNode('${b.n.replace(/'/g,'')}'))">`:b.n}</span>${b.logo?`<b>${b.n}</b>`:''}<span class="mono">${b.r}</span></a>`).join('');
// mobile menu (native popover, with a fallback)
const closeM=()=>{try{mm.hidePopover()}catch(e){mm.hidden=true}};
if(!('popover' in HTMLElement.prototype)){mm.hidden=true;mb.onclick=()=>{mm.hidden=!mm.hidden}}
mm.addEventListener('click',e=>{if(e.target.closest('a,[data-cv],.mx'))closeM()});

// ---------- hero: fold the box, explode it, skills connect to the centered name
const rv=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const cols=[rv('--acc'),rv('--acc2'),rv('--acc3'),'#ffffff',rv('--panel2')],CC=[rv('--acc'),rv('--acc2'),rv('--ink'),rv('--hot'),rv('--acc4')];
const hexA=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`};
const hero=document.getElementById('hero'),stage=hero.querySelector('.stage'),fc=fx.getContext('2d'),gc=gx.getContext('2d'),li=[...steps.children];
const h1=stage.querySelector('h1'),n1=h1.children[0],n2=h1.children[1],sub=stage.querySelector('.sub'),rd=stage.querySelector('.read');
// the name as letters (gradient wave on each letter; letters drop in once per visit)
[...h1.children].forEach((s,k)=>{const t=s.textContent;s.textContent='';[...t].forEach((ch,i)=>{const e=document.createElement('i');e.className='ch';e.textContent=ch;e.setAttribute('aria-hidden','true');e.style.setProperty('--i',k*5+i);s.appendChild(e)})});
h1.setAttribute('aria-label','Jeric Yambot');
{let seen=null;try{seen=sessionStorage.getItem('jyIntro')}catch(e){}if(!seen&&!matchMedia('(prefers-reduced-motion:reduce)').matches){h1.classList.add('intro');try{sessionStorage.setItem('jyIntro','1')}catch(e){}}}
const FK=['front','top','bot','left','right','back'],el=Object.fromEntries(FK.map(k=>[k,cube.querySelector('.'+k)]));
const cl=v=>Math.min(1,Math.max(0,v)),ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,eb=t=>{const c1=1.1,c3=c1+1;return t<=0?0:t>=1?1:1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
const HINT=['Scroll to start folding','Folding left and right','Folding top and bottom','Closing the back','Drag to rotate, keep scrolling to explode','Skills connect to my name','Keep scrolling'];
const rnd=(s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(7);
// each face folds on its own hinge, so on explode each flies out along its own normal
const NR={front:[0,0,1],top:[0,-1,0],bot:[0,1,0],left:[-1,0,0],right:[1,0,0],back:[0,0,-1]};
const CE={front:()=>[0,0,0],top:h=>[0,-h,-h],bot:h=>[0,h,-h],left:h=>[-h,0,-h],right:h=>[h,0,-h],back:(h,S)=>[0,0,-S]};
const AX={front:[.3,1,.2,380],top:[1,.2,.4,-300],bot:[1,-.3,.2,340],left:[.2,1,.5,-360],right:[.4,1,-.3,320],back:[1,.5,.3,-420]};
const DR={front:[0,.1],top:[.3,0],bot:[-.3,0],left:[0,.3],right:[0,-.35],back:[.25,-.2]};
const T=(x,y,z=0)=>`translate3d(${x}px,${y}px,${z}px)`;
function blast(k,S,u){if(u<=0)return'';const e=1-Math.pow(1-u,2.6),h=S/2,c=CE[k](h,S),n=NR[k],a=AX[k],D=S*2.6*e,sc=1-.85*ez(cl((u-.4)/.6));
return `${T(n[0]*D+DR[k][0]*S*e*2,n[1]*D+DR[k][1]*S*e*2+S*1.1*u*u,n[2]*D)} ${T(c[0],c[1],c[2])} rotate3d(${a[0]},${a[1]},${a[2]},${a[3]*e}deg) scale(${sc}) ${T(-c[0],-c[1],-c[2])} `}
function fold(k,h,a1,a2,a3){switch(k){
case'top':return `${T(0,-h)} rotateX(${a2}deg) ${T(0,-h)}`;case'bot':return `${T(0,h)} rotateX(${-a2}deg) ${T(0,h)}`;
case'left':return `${T(-h,0)} rotateY(${-a1}deg) ${T(-h,0)}`;case'right':return `${T(h,0)} rotateY(${a1}deg) ${T(h,0)}`;
case'back':return `${T(h,0)} rotateY(${a1}deg) ${T(h,0)} ${T(h,0)} rotateY(${a3}deg) ${T(h,0)}`;default:return''}}
// blast effects on a canvas: flash, ring, smoke, sparks (pure function of scroll, so it reverses cleanly)
const SP=Array.from({length:110},()=>({a:rnd()*6.283,v:180+rnd()*700,w:1+rnd()*2.6,c:Math.floor(rnd()*4),l:.4+rnd()*.6}));
const PF=Array.from({length:9},()=>({a:rnd()*6.283,d:rnd()*.8,r:.7+rnd()*1.3}));
function drawFx(u,cx,cy,S,W,H){fc.clearRect(0,0,W,H);if(u<=0||u>=1)return;
PF.forEach(p=>{const r=S*(.5+u*2.1*p.r),x=cx+Math.cos(p.a)*p.d*S*u*1.5,y=cy+Math.sin(p.a)*p.d*S*u*1.5-S*u*.6,g=fc.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,hexA(cols[4],.3*(1-u)*(1-u)));g.addColorStop(1,hexA(cols[4],0));fc.fillStyle=g;fc.fillRect(x-r,y-r,2*r,2*r)});
fc.globalCompositeOperation='lighter';
const fa=Math.max(0,1-u/.3);if(fa>0){const r=S*(.8+u*5),g=fc.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,`rgba(255,255,255,${.9*fa*fa})`);g.addColorStop(.25,hexA(cols[2],.6*fa));g.addColorStop(1,hexA(cols[0],0));fc.fillStyle=g;fc.fillRect(cx-r,cy-r,2*r,2*r)}
fc.lineWidth=1+4*(1-u);fc.strokeStyle=hexA(cols[1],.6*Math.pow(1-u,2.2));fc.beginPath();fc.arc(cx,cy,S*(.4+u*4.2),0,6.283);fc.stroke();
fc.lineCap='round';
SP.forEach(s=>{if(u>s.l)return;const k=u/s.l,f=1-Math.pow(1-u,2.5),u2=Math.max(0,u-.05),f2=1-Math.pow(1-u2,2.5),ca=Math.cos(s.a),sa=Math.sin(s.a),x=cx+ca*s.v*f,y=cy+sa*s.v*f+280*u*u,x0=cx+ca*s.v*f2,y0=cy+sa*s.v*f2+280*u2*u2;
fc.strokeStyle=hexA(cols[s.c],.9*(1-k));fc.lineWidth=s.w*(1-k*.6);fc.beginPath();fc.moveTo(x0,y0);fc.lineTo(x,y);fc.stroke()});
fc.globalCompositeOperation='source-over'}
// skill chips sit on three rings around the centered name, grouped by category
let chips=[],NM={x:0,y:0,w:300,h:150,w1:0,w2:0},CX=0,CY=0;
function build(){
splat.innerHTML='';const W=stage.clientWidth,H=stage.clientHeight,dpr=Math.min(devicePixelRatio||1,2),mob=W<800;
fx.width=W*dpr;fx.height=H*dpr;fc.setTransform(dpr,0,0,dpr,0,0);gx.width=W*dpr;gx.height=H*dpr;gc.setTransform(dpr,0,0,dpr,0,0);buildGalaxy(mob);
h1.style.transform='none';n1.style.transform='none';
const sr=stage.getBoundingClientRect(),hr=h1.getBoundingClientRect();
NM={x:hr.left-sr.left+hr.width/2,y:hr.top-sr.top+hr.height/2,w:hr.width,h:hr.height,w1:n1.offsetWidth,w2:n2.offsetWidth};
CX=W/2;CY=H*.5+(mob?-12:6);
const list=mob?SPLAT.filter((_,i)=>i%2===0):SPLAT;
chips=list.map(([n,c])=>{const e=document.createElement('div');e.className='sc2 k'+c;e.innerHTML=`<span>${n}</span>`;e._c=c;splat.appendChild(e);return e});
const N=chips.length,rx=W*(mob?.38:.27),ry=H*(mob?.28:.27),F=mob?[1,1.3,1.6]:[1,1.3,1.6];
chips.forEach((e,i)=>{const w=e.offsetWidth,h=e.offsetHeight,a=(i+.5)/N*6.2832-1.5708,f=F[i%3];
let x=CX+rx*f*Math.cos(a),y=CY+ry*f*Math.sin(a);
x=Math.min(W-w/2-10,Math.max(w/2+10,x));y=Math.min(H-(mob?100:76)-h/2,Math.max(100+h/2,y));
e._=[x-w/2,y-h/2,w,h,e._c]})}
document.fonts.ready.then(build);let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(build,200)});
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;let vis=true,running=true;
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!running){running=true;pt=performance.now();requestAnimationFrame(frame)}}).observe(hero);
let ptx=0,pty=0,wsp=0;
let dx=0,dy=0,dr=false,lx,ly,t0=performance.now(),last=-1,ps=null,pt=performance.now();
stage.addEventListener('pointerdown',e=>{dr=true;lx=e.clientX;ly=e.clientY});
addEventListener('pointerup',()=>dr=false);
addEventListener('pointermove',e=>{if(!dr)return;dx+=(e.clientX-lx)*.5;dy-=(e.clientY-ly)*.4;lx=e.clientX;ly=e.clientY});
// spring easing: the name is pulled in, overshoots a little, settles
const spr=t=>t<=0?0:t>=1?1:1-Math.exp(-5.2*t)*(Math.cos(8.5*t)+.61*Math.sin(8.5*t));
// galaxy: log-spiral arms of particles that wind up into shape, with the name as the core
let gp=[],gcl=[],gst=[],SPR=[];
function mkSprite(c3){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,`rgba(${c3},.9)`);g.addColorStop(.35,`rgba(${c3},.25)`);g.addColorStop(1,`rgba(${c3},0)`);x.fillStyle=g;x.fillRect(0,0,64,64);return c}
// the pixels of the name itself, so the letters can shatter into the galaxy
function sampleName(mob){const cs=getComputedStyle(h1),f=parseFloat(cs.fontSize)*(mob?.7:1)*.78,lh=f*.82,ww=Math.ceil(f*7),hh=Math.ceil(lh*2+f*.5),c=document.createElement('canvas');c.width=ww;c.height=hh;const x=c.getContext('2d');
x.fillStyle='#fff';x.font=`900 ${f}px ${cs.fontFamily}`;x.textAlign='center';x.textBaseline='middle';x.fillText('JERIC',ww/2,hh/2-lh/2);x.fillText('YAMBOT',ww/2,hh/2+lh/2);
const d=x.getImageData(0,0,ww,hh).data,pts=[],st=mob?2:3;for(let y=0;y<hh;y+=st)for(let xx=0;xx<ww;xx+=st)if(d[(y*ww+xx)*4+3]>140)pts.push([xx-ww/2+(rnd()-.5)*st,y-hh/2+(rnd()-.5)*st]);
for(let i=pts.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[pts[i],pts[j]]=[pts[j],pts[i]]}return pts}
function buildGalaxy(mob){const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]},core=[250,238,214],sand=rgb(cols[1]),em=rgb(cols[0]),st=rgb(CC[4]),wh=[222,244,236];
SPR=[em,st,sand,wh].map(c=>mkSprite(c.join(',')));
const mk=(ox,oy,text)=>{const r=Math.pow(rnd(),1.7)*.98+.005,k=rnd();
return{ox,oy,text,da:text?Math.atan2(oy,ox)+(rnd()-.5)*1.1:rnd()*6.283,bd:.12+rnd()*.5,arm:Math.floor(rnd()*4),r,s:(rnd()-.5)*(1.1*(1-r)+.55),c:r<.2?(k<.6?core:sand):r<.5?(k<.45?em:k<.8?wh:sand):(k<.4?st:k<.75?em:wh),spr:r<.25?2:r<.55?(k<.5?0:3):(k<.5?1:0),sz:text?1+rnd()*1.8:1+rnd()*2.2,tw:rnd()*6.28}};
gp=sampleName(mob).slice(0,mob?900:2100).map(p=>mk(p[0],p[1],true));
for(let i=0;i<(mob?1000:2700);i++)gp.push(mk((rnd()-.5)*30,(rnd()-.5)*30,false));
gcl=Array.from({length:mob?140:340},()=>{const q=mk(0,0,false);q.sz=34+rnd()*60;return q});
gst=Array.from({length:mob?90:220},()=>({x:rnd(),y:rnd(),sz:.6+rnd()*1.3,tw:rnd()*6.28}))}
// pg .50 the name bursts, .56 to .82 the pieces swirl into spiral arms, then the galaxy zooms past and fades to empty space
function drawGalaxy(pg,now,W,H){gc.clearRect(0,0,W,H);if(pg<=.49)return;
const e=cl((pg-.50)/.12),be=1-Math.pow(1-e,3),m=ez(cl((pg-.56)/.26)),zoom=1+ez(cl((pg-.82)/.18))*1.8,fade=1-cl((pg-.88)/.12),R=Math.min(W*.46,H*.62)*zoom,t=RM?0:now*.00009,
ta=-.38*m,ct=Math.cos(ta),sn=Math.sin(ta),ys=1-.45*m,sa=ez(cl((pg-.5)/.2))*fade,fl=ez(cl((pg-.49)/.025))*(1-ez(cl((pg-.51)/.1)));
gc.globalCompositeOperation='lighter';
gst.forEach(s=>{gc.fillStyle=`rgba(235,245,240,${(.5*sa*(.5+.5*Math.sin(now*.0015+s.tw))).toFixed(3)})`;gc.fillRect(s.x*W,s.y*H,s.sz,s.sz)});
const cr=R*(.1+.34*m)+1,cg=gc.createRadialGradient(CX,CY,0,CX,CY,cr);cg.addColorStop(0,`rgba(255,244,222,${(.6*m+.9*fl)*fade})`);cg.addColorStop(.4,hexA(cols[1],(.26*m+.3*fl)*fade));cg.addColorStop(1,hexA(cols[1],0));gc.fillStyle=cg;gc.fillRect(CX-cr,CY-cr,2*cr,2*cr);
const P=q=>{const bd=q.bd*R,px=q.ox+Math.cos(q.da)*bd*be,py=q.oy+Math.sin(q.da)*bd*be,rb=Math.hypot(px,py),tb=Math.atan2(py,px),tg=q.arm*1.5708+2.7*Math.log(1+q.r*5)+q.s*1.1+t/(q.r+.18)*8,
dth=((tg-tb)%6.2832+6.2832)%6.2832+6.2832,th=tb+dth*m,rr=rb+(R*q.r-rb)*m,x0=rr*Math.cos(th),y0=rr*Math.sin(th)*ys;return[CX+x0*ct-y0*sn,CY+x0*sn+y0*ct]};
gcl.forEach(q=>{if(m<=0)return;const[x,y]=P(q),s=q.sz*(zoom*.7+.3);gc.globalAlpha=.2*m*fade*(1-q.r*.4);gc.drawImage(SPR[q.spr],x-s/2,y-s/2,s,s)});
gc.globalAlpha=1;
const T0=[239,244,240],D0=[250,238,214];
gp.forEach(q=>{const[x,y]=P(q),c0=q.text?T0:D0,tw=.7+.3*Math.sin(now*.002+q.tw)*m+.3*(1-m),sz=(q.sz*m+(q.text?2.2:1.2)*(1-m))*(zoom*.8+.2),al=(q.text?1:cl(e*3))*.95*tw*fade*(1-q.r*.3*m);
gc.fillStyle=`rgba(${(c0[0]+(q.c[0]-c0[0])*m)|0},${(c0[1]+(q.c[1]-c0[1])*m)|0},${(c0[2]+(q.c[2]-c0[2])*m)|0},${al.toFixed(3)})`;gc.fillRect(x-sz/2,y-sz/2,sz,sz)});
gc.globalCompositeOperation='source-over'}
function frame(now){
if(!vis){running=false;return}
const dt=Math.min(64,now-pt);pt=now;const p0=cl(scrollY/(hero.offsetHeight-innerHeight));
ps=ps===null||RM?p0:ps+(p0-ps)*(1-Math.exp(-dt/110));if(Math.abs(p0-ps)<2e-4)ps=p0;
const p=cl(ps/.72),pg=cl((ps-.72)/.28);
const S=cube.offsetWidth,h=S/2,W=stage.clientWidth,H=stage.clientHeight,mob=W<=800;
const s1=ez(cl((p-.04)/.13)),s2=ez(cl((p-.17)/.13)),s3=ez(cl((p-.30)/.13)),r=ez(cl((p-.43)/.12)),tilt=ez(cl((p-.03)/.3)),u=cl((p-.60)/.14);
FK.forEach(k=>{const e=el[k];e.style.transform=blast(k,S,u)+fold(k,h,90*s1,90*s2,90*s3);e.style.visibility=u>=1?'hidden':''});
let idle=0;if(p>.55&&!RM)idle=(now-t0)*.015;else t0=now;
const sk=RM?0:Math.max(0,Math.sin(Math.PI*cl(u/.35)))*5;
cube.style.transform=`translate(${Math.sin(now*.11)*sk}px,${Math.cos(now*.13)*sk}px) translateX(${S*.5*ez(cl((p-.04)/.4))}px) rotateX(${-22*tilt+dy*r}deg) rotateY(${-32*tilt+360*r+idle+dx}deg)`;
sh.style.opacity=s3*(1-cl(u*3));
const cx=W*(mob?.5:.64),cy=H*(mob?.4:.52)-S/2;
drawFx(RM?0:u,cx,cy,S,W,H);
// the name is pulled to the center: spring, stretch along the pull, chromatic drag and a liquid warp while it moves
const spl=cl((p-.66)/.3),tn=spr(cl((p-.70)/.2)),g=ez(cl((pg-.3)/.3)),im=ez(cl((pg-.10)/.28));
const tx=(CX-NM.x)*tn,ty=(CY-NM.y)*tn,nx=NM.x+tx,ny=NM.y+ty,vx=tx-ptx,vy=ty-pty;ptx=tx;pty=ty;
wsp=wsp*.6+Math.hypot(vx,vy)/(dt/16.7||1)*.4;
const s0=RM?0:Math.min(.32,wsp*.009),ang=Math.atan2(vy,vx)*57.2958,ns=(mob?1-.3*tn:1)*(1-.22*ez(cl((pg-.1)/.15))),sp1=cl((pg-.34)/.16),spin=pg<.5?1080*sp1*sp1:0,jit=RM?0:6*sp1*sp1*sp1;
h1.style.transform=`translate(${tx+Math.sin(now*.09)*jit}px,${ty+Math.cos(now*.11)*jit}px) rotate(${ang}deg) scale(${(1+s0)*ns},${(1-s0*.45)*ns}) rotate(${-ang}deg) rotateY(${spin}deg) rotateX(${Math.sin(spin*.0175)*14}deg)`;
n1.style.transform=`translateX(${(NM.w2-NM.w1)/2*tn}px)`;
const wx=Math.max(-9,Math.min(9,vx*.5)),wy=Math.max(-9,Math.min(9,vy*.5)),gl=ez(cl((pg-.15)/.3)),ox=Math.max(0,1-now/1600)*12;
const ws=Math.min(30,wsp*1.5),wpf=!RM&&ws>2;if(wpf)wdm.setAttribute('scale',ws.toFixed(1));
const shd=[];if(Math.abs(ox+wx)+Math.abs(wy)>.4)shd.push(`drop-shadow(${ox+wx}px ${wy}px 0 ${hexA(cols[0],.8)})`,`drop-shadow(${-wx}px ${-wy}px 0 ${hexA(CC[4],.55)})`);
if(gl>.02)shd.push(`drop-shadow(0 0 ${gl*30}px ${hexA(cols[1],gl*.5)})`);
h1.style.filter=(wpf?'url(#warp) ':'')+shd.join(' ');
h1.style.opacity=pg>=.5?0:1;
sub.style.opacity=1-cl((p-.68)/.08);
const fo=1-cl((p-.80)/.08);steps.style.opacity=fo;rd.style.opacity=fo;lg.style.opacity=cl((p-.9)/.06)*(1-cl(pg/.1));cue.style.opacity=cl((pg-.62)/.12)*(1-cl((pg-.86)/.08));
// chips fly out, link to the name, then spiral into it
const hw=NM.w*ns/2+18,hh=NM.h*ns/2+14;fc.lineWidth=1.2;
chips.forEach((e,i)=>{const[x,y,w,hc,c]=e._,t=cl((spl-i/chips.length*.55)/.45),q=eb(t),fy=t>=1&&!RM?Math.sin(now/900+i)*3:0;
let ex=cx-w/2+(x-cx+w/2)*q+w/2,ey=cy-hc/2+(y-cy+hc/2)*q+fy+hc/2;
if(im>0){const vx2=ex-CX,vy2=ey-CY,rr=Math.hypot(vx2,vy2)*(1-im),a=Math.atan2(vy2,vx2)+im*2.4;ex=CX+rr*Math.cos(a);ey=CY+rr*Math.sin(a)}
e.style.opacity=Math.min(1,t*4)*(1-cl((im-.75)/.25));e.style.transform=`translate(${ex-w/2}px,${ey-hc/2}px) scale(${Math.max(.01,q)*(1-.9*im)})`;
if(t<=0||im>=.98)return;
const ddx=ex-nx,ddy=ey-ny,d=Math.hypot(ddx,ddy)||1,k=Math.min(hw/(Math.abs(ddx)||1e-6),hh/(Math.abs(ddy)||1e-6));
if(k>=1)return;
const sx=nx+ddx*k,sy=ny+ddy*k,o=(i%2?1:-1)*d*.06,qx=(sx+ex)/2-ddy/d*o,qy=(sy+ey)/2+ddx/d*o;
fc.strokeStyle=hexA(CC[c],.4*Math.min(1,t*2)*(1-im));fc.beginPath();fc.moveTo(sx,sy);fc.quadraticCurveTo(qx,qy,ex,ey);fc.stroke();
if(t>=1&&!RM&&im<.6){const s=(now*.00035+i*.137)%1,m1=1-s,bx=m1*m1*sx+2*m1*s*qx+s*s*ex,by=m1*m1*sy+2*m1*s*qy+s*s*ey;fc.fillStyle=hexA(CC[c],.95);fc.beginPath();fc.arc(bx,by,2.3,0,6.283);fc.fill()}});
drawGalaxy(pg,now,W,H);
const st=pg>0?6:p<.04?0:p<.17?1:p<.30?2:p<.43?3:p<.60?4:5;
if(st!==last){last=st;li.forEach((l,i)=>l.className=i<st?'d':i===st?'on':'');hint.textContent=HINT[st]}
deg.textContent=String(Math.round((s1+s2+s3)/3*90)).padStart(3,'0')+'°';
requestAnimationFrame(frame)}requestAnimationFrame(frame);

// mouse glow
const mg=document.getElementById('mg');let mgx=innerWidth/2,mgy=innerHeight*.3,mtx=mgx,mty=mgy,mgr=false;
function mgl(){mgx+=(mtx-mgx)*.16;mgy+=(mty-mgy)*.16;mg.style.setProperty('--mx',mgx+'px');mg.style.setProperty('--my',mgy+'px');if(Math.abs(mtx-mgx)+Math.abs(mty-mgy)>.5)requestAnimationFrame(mgl);else mgr=false}
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mtx=e.clientX;mty=e.clientY;if(!mgr){mgr=true;requestAnimationFrame(mgl)}},{passive:true});
// live local time for the location widget
const ptime=()=>{try{return new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Manila',hour:'2-digit',minute:'2-digit'}).format(new Date())}catch(e){return'--:--'}};
gt.textContent=ptime();setInterval(()=>{gt.textContent=ptime()},20000);

// ---------- scrollspy: mark the nav link of the section in view
const nl=[...document.querySelectorAll('nav a[href^="#"]:not(.hire)')],ns=nl.map(a=>document.querySelector(a.getAttribute('href')));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)nl.forEach((a,i)=>a.setAttribute('aria-current',ns[i]===e.target?'true':'false'))}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('.sec').forEach(s=>spy.observe(s));

// copy email (CTA)
cpy.onclick=async()=>{const s=cpy.querySelector('span');try{await navigator.clipboard.writeText(cpy.dataset.email);s.textContent='Copied'}catch(e){location.href='mailto:'+cpy.dataset.email}setTimeout(()=>{s.textContent='Copy'},1800)};

// ---------- skills tank: skills pour into a glass container; the water lifts them; filters pop the rest, "All" rains them back
const BCV=document.getElementById('bc'),bx=BCV.getContext('2d'),TAU=Math.PI*2,G=.32,FILL=.9;
const CN=['Front end & design','Back end & WordPress','Commerce & print','SEO & speed','Marketing & ops'],BCOL=CC.slice();
let BW=0,BH=0,bb=[],bfocus=-1,bvis=false,brun=false,bhov=null,bnow=0,bl=0,bWL=.1,bDone=false,rip=[],drops=[],mic=[],pops=[];
bf.innerHTML='<button aria-pressed="true" data-c="-1">All</button>'+CN.map((n,i)=>`<button aria-pressed="false" data-c="${i}"><i style="--c:${BCOL[i]}"></i>${n}</button>`).join('');
bsr.innerHTML=BUBBLES.map(([name,score,category])=>`<li>${name}, ${CN[category]}${score===null?'':`, proficiency ${score} percent`}</li>`).join('');
bf.onclick=e=>{const b=e.target.closest('button');if(!b)return;const c=+b.dataset.c;if(c===bfocus)return;bfocus=c;bf.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));bApply()};
function bApply(){let k=0;bb.forEach(a=>{const want=bfocus<0||a.c===bfocus;if(want&&!a.want){a.want=true;a.sp=bnow+150+k++*55+rnd()*160;a.live=false;a.ap=0}else if(!want&&a.want){a.want=false;a.die=bnow+rnd()*380}})}
const bCenters=()=>{const top=BH*(1-FILL)+BH*.07,hh=BH-top-BH*.06;let c=BW<640?[[.3,.1],[.7,.3],[.3,.5],[.7,.68],[.35,.88]]:[[.17,.3],[.5,.18],[.83,.3],[.3,.78],[.7,.78]];if(bfocus>=0){c=c.slice();c[bfocus]=[.5,.5]}return c.map(([x,y])=>[x*BW,top+y*hh])};
const surfY=(x,t)=>{let y=BH*(1-bWL);if(!RM)y+=Math.sin(x*.011+t*.0019)*4+Math.sin(x*.023-t*.0031)*2.5;for(const r of rip){const age=t-r.t,d=Math.abs(x-r.x);y+=r.a*Math.exp(-age*.0011-d*.011)*Math.sin(d*.055-age*.011)}return y};
function bBuild(){
selectBubble(null);
const r=BCV.parentNode.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);BW=r.width;BH=r.height;BCV.width=BW*dpr;BCV.height=BH*dpr;bx.setTransform(dpr,0,0,dpr,0,0);
const mob=BW<640,list=BUBBLES.filter(b=>!mob||b[3]),minR=mob?22:30,maxR=mob?37:54,ctr=bCenters(),settled=RM||bDone;if(settled){bDone=true;bWL=FILL}
const base=list.map(b=>b[1]===null?(minR+maxR)/2:minR+(maxR-minR)*Math.max(0,(b[1]-84)/16)),tot=base.reduce((s,r)=>s+Math.PI*r*r,0),ks=Math.min(1,Math.sqrt(.32*BW*BH*(FILL-.04)/tot));
bb=list.map(([n,p,c],i)=>{const rr=base[i]*ks,fs=Math.max(8,Math.min(15,rr*.31)),want=bfocus<0||c===bfocus;
bx.font=`600 ${fs}px Barlow, sans-serif`;let lines=[n];
if(bx.measureText(n).width>rr*1.7&&n.includes(' ')){const w=n.split(' ');let best=null;for(let k=1;k<w.length;k++){const a=w.slice(0,k).join(' '),b2=w.slice(k).join(' '),mw=Math.max(bx.measureText(a).width,bx.measureText(b2).width);if(!best||mw<best.m)best={m:mw,l:[a,b2]}}lines=best.l}
const mw=Math.max(...lines.map(l=>bx.measureText(l).width)),f=mw>rr*1.75?fs*rr*1.75/mw:fs,cc=ctr[c];
return{n,p,c,r:rr,f,lines,x:cc[0]+(rnd()-.5)*90,y:settled?cc[1]+(rnd()-.5)*90:-200,vx:0,vy:0,ph:rnd()*6.28,ap:settled?1:0,sp:i*55+rnd()*220,die:0,want,live:settled&&want,bobTime:bnow,s0:0,dm:.9,inw:settled}});
mic=Array.from({length:mob?18:36},()=>({x:rnd()*BW,y:BH*(.2+rnd()*.8),r:1.5+rnd()*3,v:.25+rnd()*.5,ph:rnd()*6.28}));
if(settled)for(let k=0;k<320;k++)bStep(1,true)}
function splash(a,sy){rip.push({x:a.x,t:bnow,a:Math.min(9,a.vy*1.6)});for(let i=0;i<7;i++)drops.push({x:a.x+(rnd()-.5)*a.r,y:sy,vx:(rnd()-.5)*3,vy:-(2+rnd()*4),l:1})}
function bPop(a){a.live=false;if(RM)return;const ps=[];for(let i=0;i<11;i++){const an=i/11*TAU+rnd()*.5,sp=2+rnd()*3.5;ps.push({x:a.x,y:a.y,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,r:1.5+rnd()*2.5})}
pops.push({x:a.x,y:a.y,r:a.r,col:BCOL[a.c],l:1,ps});bb.forEach(b=>{if(!b.live||b===bhov)return;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,R=a.r*3.2;if(d<R){const f=(1-d/R)*3.2;b.vx+=dx/d*f;b.vy+=dy/d*f}})}
function bStep(k,settle){
const ctr=bCenters(),sy=BH*(1-bWL);
for(const a of bb){
  if(!a.live||a===bhov)continue;
  const sub=Math.max(0,Math.min(1,(a.y+a.r-sy)/(2*a.r)));
  if(sub>.6)a.inw=true;
  a.vy+=G*(1-1.04*sub)*k;
  const cc=ctr[a.c];
  a.vx+=(cc[0]-a.x)*.0006*k*sub;
  a.vy+=(cc[1]-a.y)*.0006*k*sub;
  if(!settle&&a.s0<.05&&sub>=.05&&a.vy>1.5)splash(a,sy);
  a.s0=sub;
  a.dm=.985-(.085+(bDone?.07:0))*sub;
}

// A paused bubble keeps its position while its neighbors move around it.
for(let pass=0;pass<3;pass++){
  for(let i=0;i<bb.length;i++){
    const a=bb[i];
    if(!a.live)continue;
    for(let j=i+1;j<bb.length;j++){
      const b=bb[j];
      if(!b.live)continue;
      const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01,overlap=a.r+b.r+3-d;
      if(overlap<=0)continue;
      const nx=dx/d,ny=dy/d,aShare=a===bhov?0:b===bhov?2:1,bShare=2-aShare;
      a.x-=nx*overlap*.2*aShare;
      a.y-=ny*overlap*.2*aShare;
      b.x+=nx*overlap*.2*bShare;
      b.y+=ny*overlap*.2*bShare;
      const speed=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
      if(speed<0){
        const impulse=speed*.5;
        a.vx+=nx*impulse*aShare;
        a.vy+=ny*impulse*aShare;
        b.vx-=nx*impulse*bShare;
        b.vy-=ny*impulse*bShare;
      }
    }
  }
}

for(const a of bb){
  if(!a.live||a===bhov)continue;
  a.bobTime+=k*16.7;
  a.vx*=a.dm;
  a.vy*=a.dm;
  if(Math.abs(a.vx)<.045)a.vx=0;
  if(Math.abs(a.vy)<.045)a.vy=0;
  a.x+=a.vx*k;
  a.y+=a.vy*k;
  if(a.x<a.r+4){a.x=a.r+4;a.vx=0}
  else if(a.x>BW-a.r-4){a.x=BW-a.r-4;a.vx=0}
  if(a.y>BH-a.r-4){a.y=BH-a.r-4;a.vy=a.vy>3?-a.vy*.2:0}
  const ceiling=a.inw?sy+a.r*.55:a.r+4;
  if(a.y<ceiling){a.y=ceiling;a.vy=Math.max(0,a.vy)}
}
}

function bubbleCenter(a){
  const bob=RM?0:2.6;
  return [a.x+Math.sin(a.bobTime*.0012+a.ph)*bob,a.y+Math.cos(a.bobTime*.001+a.ph*1.3)*bob];
}
function bDraw(){bx.clearRect(0,0,BW,BH);const t=RM?0:bnow,pts=[];for(let x=0;x<=BW+8;x+=8)pts.push([x,surfY(x,bnow)]);const top=BH*(1-bWL);
bx.save();bx.beginPath();bx.moveTo(0,BH);pts.forEach(p=>bx.lineTo(p[0],p[1]));bx.lineTo(BW,BH);bx.closePath();
const wg=bx.createLinearGradient(0,top-10,0,BH);wg.addColorStop(0,hexA(BCOL[4],.32));wg.addColorStop(.5,hexA(BCOL[0],.17));wg.addColorStop(1,hexA(BCOL[0],.07));bx.fillStyle=wg;bx.fill();bx.clip();
bx.globalCompositeOperation='lighter';
for(let i=0;i<4;i++){const rx=((i*.27+t*.00002*(1+i*.3))%1.3-.15)*BW,gr=bx.createLinearGradient(rx,0,rx+BH*.5,BH);gr.addColorStop(0,hexA(BCOL[4],.11));gr.addColorStop(1,hexA(BCOL[4],0));bx.fillStyle=gr;bx.beginPath();bx.moveTo(rx,0);bx.lineTo(rx+60+i*14,0);bx.lineTo(rx+60+i*14+BH*.5,BH);bx.lineTo(rx+BH*.5,BH);bx.closePath();bx.fill()}
bx.globalCompositeOperation='source-over';
mic.forEach(m=>{bx.strokeStyle='rgba(255,255,255,.22)';bx.lineWidth=1;bx.beginPath();bx.arc(m.x,m.y,m.r,0,TAU);bx.stroke();bx.fillStyle='rgba(255,255,255,.18)';bx.fillRect(m.x-m.r*.4,m.y-m.r*.5,m.r*.4,m.r*.3)});
bx.restore();
bx.lineWidth=2;bx.strokeStyle=hexA(BCOL[4],.65);bx.beginPath();pts.forEach((p,i)=>i?bx.lineTo(p[0],p[1]):bx.moveTo(p[0],p[1]));bx.stroke();
drops.forEach(d=>{bx.fillStyle=hexA(BCOL[4],d.l*.8);bx.beginPath();bx.arc(d.x,d.y,2.2,0,TAU);bx.fill()});
// skill bubbles: thin iridescent soap-bubble rim, see-through body, glossy highlights, thin proficiency arc
bb.forEach(a=>{if(!a.live)return;const [X,Y]=bubbleCenter(a),hv=a===bhov,ap=Math.max(0,Math.min(1,a.ap)),sc=hv?1.1:1,R=a.r*sc,col=BCOL[a.c];
if(hv){const g2=bx.createRadialGradient(X,Y,R*.6,X,Y,R*1.9);g2.addColorStop(0,hexA(col,.3));g2.addColorStop(1,hexA(col,0));bx.fillStyle=g2;bx.fillRect(X-R*2,Y-R*2,R*4,R*4)}
const g=bx.createRadialGradient(X,Y,R*.15,X,Y,R);g.addColorStop(0,hexA(col,.012));g.addColorStop(.7,hexA(col,.05));g.addColorStop(.9,hexA(col,.2));g.addColorStop(1,hexA(col,.4));
bx.fillStyle=g;bx.beginPath();bx.arc(X,Y,R,0,TAU);bx.fill();
let rim=hexA(col,.55);if(bx.createConicGradient){const cg=bx.createConicGradient(a.ph+bnow*.0004,X,Y);[[0,BCOL[0]],[.25,BCOL[4]],[.5,BCOL[2]],[.75,BCOL[4]],[1,BCOL[0]]].forEach(([o,cc])=>cg.addColorStop(o,hexA(cc,.62)));rim=cg}
bx.lineWidth=1.3;bx.strokeStyle=rim;bx.beginPath();bx.arc(X,Y,R-.7,0,TAU);bx.stroke();
if(a.p!==null){bx.lineCap='round';bx.lineWidth=2;bx.strokeStyle=hexA(col,.85);bx.beginPath();bx.arc(X,Y,R-4,-1.5708,-1.5708+TAU*(a.p/100)*ez(ap));bx.stroke()}
bx.strokeStyle='rgba(255,255,255,.16)';bx.lineWidth=3;bx.beginPath();bx.arc(X,Y,R-6,.3,1.15);bx.stroke();
bx.fillStyle='rgba(255,255,255,.6)';bx.beginPath();bx.ellipse(X-R*.42,Y-R*.5,R*.26,R*.1,-.65,0,TAU);bx.fill();
bx.fillStyle='rgba(255,255,255,.45)';bx.beginPath();bx.ellipse(X-R*.2,Y-R*.66,R*.07,R*.04,-.4,0,TAU);bx.fill();
bx.font=`600 ${a.f*sc}px Barlow, sans-serif`;bx.textAlign='center';bx.textBaseline='middle';bx.fillStyle=hexA(BCOL[2],.92);
const lh=a.f*sc*1.12,y0=Y-(a.lines.length-1)*lh/2;a.lines.forEach((l,i)=>bx.fillText(l,X,y0+i*lh))});
// pops
pops.forEach(p=>{const tt=1-p.l;bx.strokeStyle=hexA(p.col,p.l*.8);bx.lineWidth=2*p.l+.5;bx.beginPath();bx.arc(p.x,p.y,p.r*(1+tt*1.1),0,TAU);bx.stroke();p.ps.forEach(q=>{bx.fillStyle=hexA(p.col,p.l*.9);bx.beginPath();bx.arc(q.x,q.y,Math.max(.1,q.r*p.l),0,TAU);bx.fill()})})}
function tipPos(a){
  const [cx,cy]=bubbleCenter(a);
  const right=cx+a.r+8;
  const left=cx-a.r-btip.offsetWidth-8;
  const x=Math.max(8,Math.min(BW-btip.offsetWidth-8,right+btip.offsetWidth<=BW-8?right:left));
  const y=Math.max(8,Math.min(BH-btip.offsetHeight-8,cy-a.r));
  btip.style.transform='translate('+x+'px,'+y+'px)';
}

function selectBubble(bubble){
  if(bubble===bhov)return;
  bhov=bubble;
  BCV.style.cursor=bubble?'pointer':'';
  if(!bubble){btip.hidden=true;return}
  bubble.vx=0;
  bubble.vy=0;
  const score=bubble.p;
  const level=score===null?'':(score>=99?'Expert':score>=90?'Advanced':'Proficient')+' · '+score+'%';
  btip.querySelector('b').textContent=bubble.n;
  btip.querySelector('span').textContent=level;
  btip.querySelector('span').hidden=!level;
  btip.querySelector('small').textContent=CN[bubble.c];
  btip.hidden=false;
  tipPos(bubble);
}
function bLoop(now){if(!bvis){brun=false;selectBubble(null);return}const dt=Math.min(2,(now-(bl||now))/16.7);bl=now;bnow+=dt*16.7;
bWL=RM||bDone?FILL:.1+(FILL-.1)*ez(cl((bnow-500)/3800));if(!bDone&&bnow>6500)bDone=true;
const ctr=bCenters();
bb.forEach(a=>{if(!a.live&&a.want&&bnow>=a.sp){a.live=true;const cc=ctr[a.c];if(RM){a.x=cc[0];a.y=cc[1];a.vy=0}else{a.x=Math.min(BW-a.r-4,Math.max(a.r+4,cc[0]+(rnd()-.5)*140));a.y=-a.r-6;a.vy=1+rnd()*2;a.vx=(rnd()-.5)*1.5}}
if(a.live&&!a.want&&bnow>=a.die)bPop(a);
if(a.live&&a.ap<1)a.ap=Math.min(1,a.ap+.02*dt)});
if(bhov&&(!bhov.live||!bhov.want))selectBubble(null);
mic.forEach(m=>{m.y-=m.v*dt;m.x+=Math.sin(bnow*.002+m.ph)*.25;if(m.y<BH*(1-bWL)+6){m.y=BH+10;m.x=rnd()*BW}});
drops.forEach(d=>{d.vy+=.22*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.l-=.018*dt});drops=drops.filter(d=>d.l>0);rip=rip.filter(r=>bnow-r.t<3200);
pops.forEach(p=>{p.l-=.04*dt;p.ps.forEach(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=.12*dt;q.vx*=.97})});pops=pops.filter(p=>p.l>0);
bStep(dt,false);bDraw();requestAnimationFrame(bLoop)}
function hitBubble(event){
  const {left,top}=BCV.getBoundingClientRect();
  const x=event.clientX-left,y=event.clientY-top;
  let target=null,nearest=Infinity;
  for(const bubble of bb){
    if(!bubble.live||!bubble.want)continue;
    const [cx,cy]=bubbleCenter(bubble);
    const distance=Math.hypot(cx-x,cy-y);
    if(bubble===bhov&&distance<=bubble.r*1.12)return bubble;
    if(distance<=bubble.r&&distance<nearest){target=bubble;nearest=distance}
  }
  return target;
}

BCV.addEventListener('pointermove',event=>{
  if(event.pointerType!=='touch')selectBubble(hitBubble(event));
});
BCV.addEventListener('pointerdown',event=>{
  const target=hitBubble(event);
  selectBubble(event.pointerType==='touch'&&target===bhov?null:target);
});
BCV.addEventListener('pointerleave',event=>{
  if(event.pointerType!=='touch')selectBubble(null);
});
BCV.addEventListener('pointercancel',()=>selectBubble(null));
document.addEventListener('pointerdown',event=>{
  if(event.target!==BCV)selectBubble(null);
});
BCV.addEventListener('blur',()=>selectBubble(null));
BCV.addEventListener('keydown',event=>{
  if(event.key==='Escape'){selectBubble(null);return}
  const direction=['ArrowRight','ArrowDown'].includes(event.key)?1:['ArrowLeft','ArrowUp'].includes(event.key)?-1:0;
  if(!direction)return;
  event.preventDefault();
  const active=bb.filter(bubble=>bubble.live&&bubble.want);
  if(!active.length)return;
  const current=active.indexOf(bhov);
  const index=current<0?(direction>0?0:active.length-1):(current+direction+active.length)%active.length;
  selectBubble(active[index]);
});
new IntersectionObserver(([e])=>{bvis=e.isIntersecting;if(bvis&&!brun){brun=true;bl=0;requestAnimationFrame(bLoop)}},{threshold:.15}).observe(bw);
document.fonts.ready.then(bBuild);let brz;addEventListener('resize',()=>{clearTimeout(brz);brz=setTimeout(bBuild,200)});
