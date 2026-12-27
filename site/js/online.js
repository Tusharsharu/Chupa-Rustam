/* Online room: the host's phone runs the game, others connect to it. */
const LINK=location.href.split('#')[0];
const got=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
let BASE=S,preCode='',busy=false,myName=got('parchi-name')||'';
const PID=got('parchi-pid')||[...Array(8)].map(()=>'abcdefghjkmnpqrstuvwxyz23456789'[R(31)]).join('');put('parchi-pid',PID);
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))),dec=t=>JSON.parse(decodeURIComponent(escape(atob(t))));
const SAFE={'<':'‹','>':'›','"':'”',"'":'’','&':'＆'},cs=t=>t.replace(/[<>"'&]/g,c=>SAFE[c]);
const clean=o=>typeof o==='string'?cs(o):Array.isArray(o)?o.map(clean):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[cs(k),clean(v)])):o;
const saved=()=>{try{const r=JSON.parse(got('parchi-room'));return r&&Date.now()-r.t<108e5?r:null}catch(e){return null}};
const keep=()=>put('parchi-room',JSON.stringify({code:NET.code,host:NET.host,ep:NET.ep,S:NET.host?S:null,t:Date.now()}));

/* ---------- carriers ---------- */
async function viaPeer(code,host,cb){
 if(!window.Peer)await new Promise((ok,no)=>{const e=document.createElement('script');e.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';e.onload=ok;e.onerror=no;document.head.append(e)});
 const HID='parchichor-'+code.toLowerCase(),opt=window.PARCHI_PEER||{},now=()=>Date.now();let mine=null,shut=false,hb;
 const p=host?new Peer(HID,opt):new Peer(opt);
 await new Promise((ok,no)=>{p.on('open',ok);p.on('error',no)});
 p.on('disconnected',()=>setTimeout(()=>{if(!shut&&!p.destroyed)p.reconnect()},1500));
 const close=()=>{shut=true;clearInterval(hb);p.destroy()};
 if(host){const m=new Map();let q;
  const cast=()=>{clearTimeout(q);q=setTimeout(()=>{if(shut)return;const l=[...(mine?[mine]:[]),...[...m.values()].map(x=>x.d).filter(Boolean)];m.forEach((x,c)=>c.open&&c.send(l));cb(l)},40)};
  p.on('connection',c=>{m.set(c,{t:now()});c.on('data',d=>{const x=m.get(c)||{};x.t=now();m.set(c,x);if(d==='hi')return c.send('hi');if(d&&typeof d==='object'){delete d.H;x.d=d;cast()}});c.on('close',()=>{m.delete(c);cast()})});
  hb=setInterval(()=>m.forEach((x,c)=>{if(now()-x.t>16000){c.close();m.delete(c);cast()}}),4000);
  return{set:d=>{mine=d;cast()},close}}
 let c,last=now();
 const dial=()=>new Promise((ok,no)=>{const me=c=p.connect(HID,{serialization:'json',reliable:true});last=now();
  me.on('open',()=>{last=now();if(mine)me.send(mine);ok()});me.on('data',d=>{if(me!==c)return;last=now();if(Array.isArray(d))cb(d)});me.on('close',()=>{if(me===c&&!shut)cb([])});p.on('error',no);setTimeout(no,15000)});
 await dial();
 hb=setInterval(()=>{if(c.open)c.send('hi');if(now()-last>13000&&!p.disconnected){try{c.close()}catch(e){}dial().catch(()=>{})}},4000);
 return{set:d=>{mine=d;if(c.open)c.send(d)},close};
}

/* ---------- joining ---------- */
async function connect(code,host,back){
 if(busy)return;if(!myName.trim()){toast('Pehle apna naam likho');$('#mn')?.focus();return}
 busy=true;draw();
 const st=host?(back||{...BASE,v:'lobby',players:[],score:{},used:[...BASE.used],g:null,vote:'secret',kick:[]}):{v:'wait',players:[],score:{},g:null};
 const n={code,host,ep:host?1:0,act:{},out:[],known:new Map(),on:new Set([PID]),log:[],seen:new Map(),cl:{},sel:null,mute:BASE.mute};
 const early=[];let ready=false;
 try{
  const cb=l=>{if(ready){if(NET===n)peers(l)}else early[0]=l},dead=()=>{if(NET===n){toast('Room se connection toot gaya');leave(true)}};
  n.t=await viaPeer(code,host,cb);
 }catch(e){busy=false;S.v='net';draw();
  const c=e&&(e.type||e.code);toast(c==='peer-unavailable'?'Room nahi mila. Code check karo, host ka phone khula hona chahiye.':['not_granted','not_permitted','revoked'].includes(c)?'Online room nahi khula. Login karke, host ke invite wale link se kholo.':'Connect nahi hua. Internet check karke dobara try karo.');return}
 busy=false;NET=n;ready=true;if(host&&back)n.ep=saved()?.ep||1;S=st;S.mute=n.mute;chatDraw();peers(early[0]||[]);keep();
 if(!host)setTimeout(()=>{if(NET===n&&S.v==='wait'){leave();toast('Room '+code+' nahi mila. Code check karo.')}},10000);
}
function leave(stay){if(!NET)return;try{NET.t.close()}catch(e){}if(!stay)put('parchi-room',null);clearInterval(iv);clearTimeout(to);BASE.mute=S.mute;NET=null;S=BASE;lastH='';go('net')}
A.online=()=>go('net');
A.make=()=>connect([...Array(4)].map(()=>'ABCDEFGHJKMNPQRSTUVWXYZ'[R(23)]).join(''),true);
A.join=()=>{const c=$('#rc').value;c.length===4?connect(c,false):toast('4 letter ka code daalo')};
A.rejoin=()=>{const r=saved();if(r)connect(r.code,r.host,r.S)};
V.net=()=>{const r=saved();return `<div class="set"><section class="panel"><h3><label for="mn">Your name</label></h3><input class="inp" id="mn" maxlength="14" autocomplete="nickname" value="${esc(myName)}" placeholder="Apna naam likho"></section>
${busy?'<h2 style="text-align:center;padding:30px 0">Room se jud rahe hain...</h2>':`${r?btn('rejoin','Room '+esc(r.code)+' mein wapas'):''}<section class="panel"><h3>Create a room</h3><p>Aap host honge. Room code dosto ke saath share karein.</p>${btn('make','Create room')}</section><section class="panel"><h3><label for="rc">Join a room</label></h3><p>Host se mila 4 letter ka code daalein.</p><input class="inp" id="rc" maxlength="4" autocomplete="off" autocapitalize="characters" value="${esc(preCode)}" placeholder="Room code" style="">${btn('join','Join room','alt')}</section>`}
${FOOT}</div>`};
