function mountMotion(){
 const hero=document.querySelector('.hero-stage'), name=document.querySelector('.hero-name'), photo=document.querySelector('.hero-photo');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), desktop=matchMedia('(min-width:801px)');let raf=0;
 function render(){raf=0;if(!hero||reduced.matches||!desktop.matches){name?.style.removeProperty('--name-x');photo?.style.removeProperty('--portrait-y');return;}const y=Math.max(0,Math.min(hero.offsetHeight,-hero.getBoundingClientRect().top+75));name?.style.setProperty('--name-x',`${-y*.25}px`);photo.style.setProperty('--portrait-y',`${y*.10}px`)}
 function onScroll(){if(!raf)raf=requestAnimationFrame(render)}window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);render();
 const cards=[...document.querySelectorAll('.experience-grid article')], preview=document.querySelector('.career-preview');const sectors=[['Government & defense','Secure enterprise delivery'],['Transportation & logistics','Modernization and integration'],['Hospitality','Enterprise applications and CRM'],['Travel & leisure','Customer platforms and integrations']];const handlers=[];
 let selected=0;const prev=document.getElementById('career-prev'),next=document.getElementById('career-next');function select(i){if(!preview||i<0||i>=cards.length)return;selected=i;if(prev)prev.disabled=i===0;if(next)next.disabled=i===cards.length-1;preview.dataset.active=i;preview.querySelector('.micro').textContent=`SELECTED EXPERIENCE / 0${i+1}`;preview.querySelector('h3').textContent=sectors[i][0];preview.querySelector('p').textContent=sectors[i][1];cards.forEach((c,j)=>{c.classList.toggle('active',j===i);c.setAttribute('aria-pressed',String(j===i))})}
 cards.forEach((c,i)=>{c.tabIndex=0;c.setAttribute('role','button');const fn=()=>select(i), key=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn()}};for(const [event,callback] of [['pointerenter',fn],['focus',fn],['click',fn],['keydown',key]]){c.addEventListener(event,callback);handlers.push(()=>c.removeEventListener(event,callback))}});select(0);for(const [button,dir] of [[prev,-1],[next,1]]){if(!button)continue;const fn=()=>select(selected+dir);button.addEventListener('click',fn);handlers.push(()=>button.removeEventListener('click',fn));}
 document.querySelectorAll('.button').forEach(b=>{const move=e=>{if(reduced.matches||e.pointerType==='touch')return;const r=b.getBoundingClientRect();b.style.setProperty('--mx',`${(e.clientX-r.left-r.width/2)*.09}px`);b.style.setProperty('--my',`${(e.clientY-r.top-r.height/2)*.16}px`)},reset=()=>{b.style.removeProperty('--mx');b.style.removeProperty('--my')};b.addEventListener('pointermove',move);b.addEventListener('pointerleave',reset);handlers.push(()=>{b.removeEventListener('pointermove',move);b.removeEventListener('pointerleave',reset)})});
 return ()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);if(raf)cancelAnimationFrame(raf);handlers.forEach(fn=>fn())};}

// Scroll color transitions + pinned experience track.
// One scroll loop: the section under the middle of the screen sets body[data-tone]; CSS animates the colors.
function mountTones(){
 const map=[['.hero-stage','base'],['#meet','night'],['#leadership','base'],['.fixed-photo','sky'],['#experience','base'],['#credentials','teal'],['.network-section','night'],['#lab','base'],['#insights','sky'],['#connect','base']];
 const els=map.map(([sel,tone])=>{const el=document.querySelector(sel);if(el)el.dataset.tone=tone;return el}).filter(Boolean);
 const pins=[...document.querySelectorAll('[data-pin]')];let raf=0;
 function frame(){raf=0;const mid=innerHeight/2;let tone='base';
  for(const el of els){const r=el.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid){tone=el.dataset.tone;break}}
  if(document.body.dataset.tone!==tone)document.body.dataset.tone=tone;
  for(const sec of pins){const track=sec.querySelector('[data-track]');if(!track)continue;
   if(getComputedStyle(sec).getPropertyValue('--pinned').trim()!=='1'){track.style.transform='';continue}
   const r=sec.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight)));
   const dist=track.scrollWidth-track.parentElement.clientWidth;track.style.transform=`translate3d(${(-p*dist).toFixed(1)}px,0,0)`;sec.style.setProperty('--pin-progress',p.toFixed(4))}}
 const on=()=>{if(!raf)raf=requestAnimationFrame(frame)};addEventListener('scroll',on,{passive:true});addEventListener('resize',on);frame();
 return ()=>{removeEventListener('scroll',on);removeEventListener('resize',on);if(raf)cancelAnimationFrame(raf);delete document.body.dataset.tone};}

// Operating model: nodes are interactive, and the model walks itself through each input while it is on screen.
const MODEL=[['People','Hire for ownership, grow managers and give every engineer a clear line from their work to the mission.'],
 ['Strategy','Tie architecture and investment decisions to business priorities, in language executives can act on.'],
 ['Delivery','Shared standards, automated pipelines and delivery measures used to learn, not to punish.'],
 ['Trust','Security, access control and responsible AI governance built into every layer, not bolted on.']];
function mountModel(){
 const map=document.querySelector('.signal-map');if(!map)return ()=>{};
 const nodes=[...map.querySelectorAll('.signal-nodes > g')],traces=[...map.querySelectorAll('.signal-traces path')],packets=[...map.querySelectorAll('.signal-packets path')];
 const detail=document.querySelector('.signal-detail');let active=-1,timer=0,hover=false,visible=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function set(i){active=i;map.classList.toggle('focused',i>=0);
  nodes.forEach((n,j)=>{n.classList.toggle('on',j===i);n.setAttribute('aria-pressed',String(j===i))});
  traces.forEach((t,j)=>t.classList.toggle('on',j===i));packets.forEach((t,j)=>t.classList.toggle('on',j===i));
  if(detail)detail.innerHTML=i<0?'Four inputs, one set of shared outcomes. Select a part of the model to see how it works.':`<strong>${MODEL[i][0]}.</strong> ${MODEL[i][1]}`}
 const cleanups=[];
 nodes.forEach((n,i)=>{n.setAttribute('tabindex','0');n.setAttribute('role','button');n.setAttribute('aria-label',MODEL[i][0]);
  const pick=()=>{set(i)},enter=()=>{hover=true;set(i)},leave=()=>{hover=false},key=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();set(i)}};
  for(const [ev,fn] of [['pointerenter',enter],['pointerleave',leave],['focus',enter],['blur',leave],['click',pick],['keydown',key]]){n.addEventListener(ev,fn);cleanups.push(()=>n.removeEventListener(ev,fn))}});
 const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting},{threshold:.5});io.observe(map);
 if(!reduced)timer=setInterval(()=>{if(visible&&!hover)set((active+1)%nodes.length)},3200);
 return ()=>{clearInterval(timer);io.disconnect();cleanups.forEach(f=>f())};}

export {mountMotion,mountTones,mountModel};