/* hold to peek */
/* the chit: pull it up or hold it to open, let go and it falls shut, swipe it away to pass the phone */
let cO=0,cStop=()=>{},cG=null;
const setO=p=>{const c=$('#chit');cO=p;if(!c)return;c.style.setProperty('--o',Math.max(0,Math.min(1,p)));if(p>.3&&cG&&!c.classList.contains('open'))open();if(p<.04&&c.classList.contains('open')&&!cG)closed(c)};
const closed=c=>{c.classList.remove('open');if(NET&&NET.dirty){NET.dirty=0;setTimeout(()=>NET&&netDraw(),60)}};
const open=()=>{const c=$('#chit');if(!c||c.classList.contains('open'))return;c.classList.add('open');FX.open();S.g.seen=true;if(NET)NET.saw=S.g.k;const b=$('[data-a=seen]');if(b)b.disabled=false};
const lid=(to,v=0)=>{cStop();cStop=spring(cO,to,v,setO,()=>{if(!to){const c=$('#chit');if(c&&!cG)closed(c)}},to?170:240,to?21:27)};
const shut=e=>{const c=$('#chit');if(cG){clearTimeout(cG.h);cG=null}if(!c)return;if(e&&(e.type==='blur'||e.type==='visibilitychange')){cStop();setO(0);closed(c)}else if(cO>0||c.classList.contains('open'))lid(0)};
app.addEventListener('pointerdown',e=>{const c=e.target.closest('#chit');if(!c||e.button)return;e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(x){}cStop();cG={x:e.clientX,y:e.clientY,o:cO,m:'',t:e.timeStamp,lx:e.clientX,v:0,h:setTimeout(()=>{if(cG&&!cG.m){cG.m='hold';lid(1)}},170)};cStop=spring(cO,.09,0,setO)});
app.addEventListener('pointermove',e=>{const g=cG,c=$('#chit');if(!g||!c)return;const dx=e.clientX-g.x,dy=g.y-e.clientY;if(!g.m){if(Math.abs(dx)<9&&Math.abs(dy)<9)return;clearTimeout(g.h);g.m=Math.abs(dx)>Math.abs(dy)*1.2&&S.v==='pass'&&!NET?'x':'y';cStop();if(g.m==='x')lid(0)}
 if(g.m==='y')setO(Math.max(.05,Math.min(1,g.o+dy/(c.offsetHeight*.5))));if(g.m==='x'){g.v=(e.clientX-g.lx)/Math.max(1,e.timeStamp-g.t);g.lx=e.clientX;g.t=e.timeStamp;c.style.setProperty('--x',(S.g.seen?dx:dx*.28)+'px')}});
const drop=e=>{const g=cG,c=$('#chit');if(g&&g.m==='x'&&c){const dx=e.clientX-g.x,cur=S.g.seen?dx:dx*.28,X=v=>c.style.setProperty('--x',v+'px');cG=null;setO(0);closed(c);
  if(S.g.seen&&(Math.abs(dx)>90||Math.abs(g.v)>.55)){const s=Math.sign(dx)||1;buzz(12);c.style.pointerEvents='none';c.animate([{transform:`translateX(${cur}px) rotate(${cur/18}deg)`},{transform:`translateX(${s*innerWidth}px) rotate(${s*24}deg)`}],{duration:calm()?1:230,easing:'cubic-bezier(.3,0,.8,.6)',fill:'forwards'}).finished.then(()=>{swipeDir=-s;$('#app [data-a=seen]')?.click()})}
  else{spring(cur,0,0,X);if(!S.g.seen)toast('Pehle parchi khol ke dekho')}}else shut(e)};
['pointerup','pointercancel'].forEach(x=>addEventListener(x,drop));addEventListener('blur',shut);document.addEventListener('visibilitychange',shut);
app.addEventListener('keydown',e=>{if(e.target.id==='chit'&&(e.key===' '||e.key==='Enter')){e.preventDefault();if(!e.repeat){cG={m:'hold'};lid(1)}}});addEventListener('keyup',shut);
/* clue round: swipe left for the next player, right for the previous one */
let sw=null;app.addEventListener('pointerdown',e=>{if(S.v==='clue'&&!NET&&!e.button&&e.target.closest('.mid'))sw={x:e.clientX,y:e.clientY,t:e.timeStamp,m:e.target.closest('.mid')}});
addEventListener('pointermove',e=>{if(!sw)return;const dx=e.clientX-sw.x;if(!sw.on){if(Math.abs(e.clientY-sw.y)>14&&Math.abs(dx)<14){sw=null;return}if(Math.abs(dx)<10)return;sw.on=true}const k=dx>0&&!S.g.si?.25:1;sw.m.style.transform=`translateX(${dx*k}px) rotate(${dx*k/60}deg)`;sw.m.style.opacity=1-Math.min(.6,Math.abs(dx*k)/420)});
const swEnd=e=>{const s=sw;sw=null;if(!s||!s.on)return;const dx=e.clientX-s.x,fast=Math.abs(dx)/Math.max(1,e.timeStamp-s.t)>.5,go=e.type==='pointerup'&&(Math.abs(dx)>85||fast&&Math.abs(dx)>30);if(go&&(dx<0||S.g.si)){buzz(10);swipeDir=dx<0?1:-1;FX.tap();dx<0?A.nxt():A.prv()}else spring(dx,0,0,v=>{s.m.style.transform=v?`translateX(${v}px) rotate(${v/60}deg)`:'';s.m.style.opacity=1})};
addEventListener('pointerup',swEnd);addEventListener('pointercancel',swEnd);
/* mode cards: whichever card settles in the middle is chosen */
let rt;app.addEventListener('scroll',e=>{const r=e.target;if(!r.classList?.contains('rail'))return;clearTimeout(rt);rt=setTimeout(()=>{if(!r.isConnected)return;const m=r.scrollLeft+r.clientWidth/2,b=[...r.children].sort((a,b)=>Math.abs(a.offsetLeft+a.offsetWidth/2-m)-Math.abs(b.offsetLeft+b.offsetWidth/2-m))[0];if(b&&b.dataset.v!==S.mode){buzz(8);A.set(b.dataset)}},110)},true);
const railTo=(smooth)=>{const r=$('#app .rail'),b=r?.querySelector('[aria-pressed=true]');if(b)r.scrollTo({left:b.offsetLeft-(r.clientWidth-b.offsetWidth)/2,behavior:smooth&&!calm()?'smooth':'instant'});if(!smooth){const t=$('#app .tiles'),x=t?.querySelector('[aria-pressed=true]');if(x)t.scrollLeft=x.offsetLeft-60}};
app.addEventListener('click',e=>{if(e.target.closest('.mode'))requestAnimationFrame(()=>railTo(true))});
app.addEventListener('pointerdown',e=>{if(e.target.closest('.pl button'))e.preventDefault()});
/* sheets: drag down to dismiss */
document.querySelectorAll('dialog').forEach(d=>{let y=null,t;d.addEventListener('pointerdown',e=>{if(e.target===d&&e.clientY<d.getBoundingClientRect().top)return d.close();if(!e.target.closest('button')){y=e.clientY;t=e.timeStamp;d.setPointerCapture(e.pointerId);d.style.transition='none'}});d.addEventListener('pointermove',e=>{if(y!=null)d.style.translate=`0 ${Math.max(0,e.clientY-y)}px`});const f=e=>{if(y==null)return;const k=e.clientY-y;y=null;d.style.transition='';d.offsetWidth;d.style.translate='';if(e.type==='pointerup'&&(k>90||k>24&&k/(e.timeStamp-t)>.5))d.close()};d.addEventListener('pointerup',f);d.addEventListener('pointercancel',f)});
/* chat: drag its handle up or down */
{let g=null;const H=$('#ch'),C=$('#chat');H.addEventListener('pointerdown',e=>{if(!e.button)g={y:e.clientY,h:C.offsetHeight,t:e.timeStamp}});
addEventListener('pointermove',e=>{if(!g)return;const d=g.y-e.clientY;if(!g.on&&Math.abs(d)<8)return;g.on=true;C.classList.add('drag');C.style.height=Math.max(62,Math.min(innerHeight*.62,g.h+d))+'px'});
const f=e=>{if(!g)return;const q=g;g=null;if(!q.on)return;const d=q.y-e.clientY;C.classList.remove('drag');C.offsetWidth;C.style.height='';H.dataset.skip=1;setTimeout(()=>delete H.dataset.skip,60);if(NET)chatOpen(NET.open?d>-50:d>40)};addEventListener('pointerup',f);addEventListener('pointercancel',f)}
app.addEventListener('toggle',e=>{if(e.target.id==='adv')adv=e.target.open},true);
app.addEventListener('contextmenu',e=>{if(e.target.closest('#chit'))e.preventDefault()});
$('#snd').onclick=()=>{S.mute=!S.mute;if(NET)NET.mute=S.mute;save();NET?icon():draw(1)};
const D=$('#dlg'),ask=(a,b)=>{$('#dh').textContent=a;$('#dp').textContent=b;D.showModal()};$('#quit').onclick=()=>NET?ask('Room chhodna hai?','Code yaad rakhna, usi se wapas aa sakte ho.'):S.v==='setup'||S.v==='net'?go('home'):S.v==='end'?go('setup'):ask('Game beech mein chhodna hai?','Ye round khatam ho jayega. Score safe rahega.');$('#no').onclick=()=>D.close();$('#yes').onclick=()=>{D.close();NET?leave():go('setup')};
