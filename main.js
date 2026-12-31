const $=id=>document.getElementById(id), still=matchMedia('(prefers-reduced-motion: reduce)').matches;
$('yr').textContent=new Date().getFullYear();

/* dancing lights */
const cv=$('lights'),cx=cv.getContext('2d');
const glow=document.createElement('canvas');glow.width=glow.height=128;
const g=glow.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);
gr.addColorStop(0,'rgba(200,247,255,1)');gr.addColorStop(.12,'rgba(0,208,240,.75)');gr.addColorStop(.45,'rgba(0,208,240,.12)');gr.addColorStop(1,'rgba(0,208,240,0)');
g.fillStyle=gr;g.fillRect(0,0,128,128);
let W,H,lights=[],bursts=[],t=0,last=0,raf=0,paused=still;
const mouse={x:-999,y:-999},rnd=(a,b)=>a+Math.random()*(b-a);
function size(){
  if(innerWidth===W&&Math.abs(innerHeight-H)<140)return;
  const d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
  const n=Math.round(Math.min(64,Math.max(28,W/20)));
  lights=Array.from({length:n},(_,i)=>({bx:Math.random(),by:Math.random(),ax:rnd(30,170),ay:rnd(20,130),sx:rnd(.25,.9),sy:rnd(.3,1.1),p:rnd(0,7),r:i<5?rnd(90,170):rnd(7,24),o:i<5?.24:rnd(.3,.8),ox:0,oy:0,trail:[]}));
  draw();
}
function draw(){
  cx.globalCompositeOperation='source-over';cx.clearRect(0,0,W,H);cx.globalCompositeOperation='lighter';
  for(let k=0;k<3;k++){
    cx.beginPath();
    for(let x=-20;x<=W+20;x+=16){
      const y=H*(.3+k*.23)+Math.sin(x*.004+t*(.7+k*.2)+k*2)*H*.09+Math.sin(x*.011-t*1.3+k)*24;
      x<0?cx.moveTo(x,y):cx.lineTo(x,y);
    }
    cx.strokeStyle='rgba(0,208,240,.04)';cx.lineWidth=14;cx.stroke();
    cx.strokeStyle='rgba(0,208,240,.13)';cx.lineWidth=1.2;cx.stroke();
  }
  for(const l of lights){
    let x=l.bx*W+Math.sin(t*l.sx+l.p)*l.ax,y=l.by*H+Math.cos(t*l.sy+l.p*2)*l.ay;
    const dx=mouse.x-x,dy=mouse.y-y,d=Math.hypot(dx,dy),pull=d<230&&l.r<40?(1-d/230)*.6:0;
    l.ox+=(dx*pull-l.ox)*.07;l.oy+=(dy*pull-l.oy)*.07;x+=l.ox;y+=l.oy;
    if(l.r<14){l.trail.push([x,y]);if(l.trail.length>18)l.trail.shift();
      for(let i=1;i<l.trail.length;i++){cx.strokeStyle=`rgba(0,208,240,${i/l.trail.length*.3})`;cx.lineWidth=1.3;cx.beginPath();cx.moveTo(...l.trail[i-1]);cx.lineTo(...l.trail[i]);cx.stroke();}}
    cx.globalAlpha=l.o*(.65+.35*Math.sin(t*2.2+l.p*3));
    cx.drawImage(glow,x-l.r,y-l.r,l.r*2,l.r*2);cx.globalAlpha=1;
  }
  bursts=bursts.filter(b=>b.life>0);
  for(const b of bursts){b.x+=b.vx;b.y+=b.vy;b.vx*=.96;b.vy*=.96;b.life-=.022;cx.globalAlpha=Math.max(b.life,0);cx.drawImage(glow,b.x-12,b.y-12,24,24);}
  cx.globalAlpha=1;
}
function loop(now){t+=Math.min((now-last)/1000,.05);last=now;draw();raf=requestAnimationFrame(loop);}
function run(){cancelAnimationFrame(raf);if(!paused&&!document.hidden){last=performance.now();raf=requestAnimationFrame(loop);}$('pause').textContent=paused?'Play lights':'Pause lights';}
addEventListener('resize',size);document.addEventListener('visibilitychange',run);
addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;
  const o=$('ring'),r=o.getBoundingClientRect();if(!still&&r.bottom>0)o.style.transform=`perspective(900px) rotateY(${(e.clientX-r.x-r.width/2)/90}deg) rotateX(${-(e.clientY-r.y-r.height/2)/90}deg)`;});
document.documentElement.addEventListener('pointerleave',()=>{mouse.x=mouse.y=-999});
addEventListener('pointerdown',e=>{if(paused||e.target.closest('input,textarea'))return;for(let i=0;i<22;i++){const a=i/22*6.283,s=rnd(2,7);bursts.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1})}});
$('pause').onclick=()=>{paused=!paused;run()};
size();run();

/* service cards spotlight */
document.querySelectorAll('.card').forEach(c=>c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.x+'px');c.style.setProperty('--y',e.clientY-r.y+'px')});

/* process */
const steps=[['Discover','We learn your business and the problem to solve, then agree the scope, timeline and price.'],['Design','We design the screens and share a clickable prototype for your feedback.'],['Build','We develop in small releases so you can see progress and adjust early.'],['Launch','We test, deploy, train your team and keep supporting you.']];
$('steps').innerHTML=steps.map((s,i)=>`<div class="step"><button type="button" aria-expanded="${!i}" aria-controls="p${i}"><b>0${i+1}</b><span>${s[0]}</span></button><p id="p${i}" ${i?'hidden':''}>${s[1]}</p></div>`).join('');
$('steps').onclick=e=>{const b=e.target.closest('button');if(!b)return;const p=b.nextElementSibling;p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden)};

/* contact */
const num=CONTACT.whatsapp.replace(/\D/g,'');
$('tel').textContent=$('walink').textContent=CONTACT.phone;
$('tel').href='tel:'+CONTACT.phone.replace(/\s/g,'');
$('walink').href='https://wa.me/'+num;
if(CONTACT.email){$('mailrow').hidden=$('mail').hidden=false;$('maillink').textContent=CONTACT.email;$('maillink').href='mailto:'+CONTACT.email;
  if(CONTACT.email2){$('maillink2').hidden=false;$('maillink2').textContent=CONTACT.email2;$('maillink2').href='mailto:'+CONTACT.email2;}}
let state={kinds:[],name:'',company:'',details:''};
const kinds=['Custom software','Cloud solutions','Web app','Mobile app','Website','Support and security'];
const message=()=>['Hello Aninocloud,',state.kinds.length?'I need: '+state.kinds.join(', '):'',state.name?'Name: '+state.name:'',state.company?'Company: '+state.company:'',state.details].filter(Boolean).join('\n');
function write(){const m=encodeURIComponent(message());$('wa').href=`https://wa.me/${num}?text=${m}`;if(CONTACT.email)$('mail').href=`mailto:${CONTACT.email}?subject=Project%20enquiry&body=${m}`;$('status').textContent='';}
function render(){$('kinds').innerHTML=kinds.map(k=>`<button type="button" aria-pressed="${state.kinds.includes(k)}">${k}</button>`).join('');write();}
$('kinds').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.textContent;state.kinds=state.kinds.includes(v)?state.kinds.filter(x=>x!==v):[...state.kinds,v];render();[...$('kinds').children].find(c=>c.textContent===v).focus()};
['name','company','details'].forEach(id=>$(id).oninput=e=>{state[id]=e.target.value;write()});
$('form').onsubmit=e=>e.preventDefault();
$('copy').onclick=()=>{const fail=()=>$('status').textContent='Copying was blocked. Please send it on WhatsApp.';
  try{navigator.clipboard.writeText(message()).then(()=>$('status').textContent='Message copied.',fail)}catch(e){fail()}};
function start(d){if(d&&d.kinds){state=d;['name','company','details'].forEach(id=>$(id).value=state[id]||'')}render()}
window.claude?.hot?.snapshot(()=>state);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>io.observe(s));
