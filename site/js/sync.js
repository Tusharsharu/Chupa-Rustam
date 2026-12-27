/* ---------- sync ---------- */
const SEC=['role','main','odd','cat','clear','votes'];
let lastP='';
function pub(){
 const d={p:PID,n:myName.trim().slice(0,14),act:NET.act,chat:NET.out},vo=NET.t.voice;if(vo){d.v=vo.id;d.m=vo.state}
 if(NET.host){const g=S.g&&{...S.g},x={};if(g)SEC.forEach(k=>{x[k]=g[k];delete g[k]});
  d.ep=NET.ep;d.H={v:S.v,players:S.players,mode:S.mode,pack:S.pack,imp:S.imp,joker:S.joker,jasoos:S.jasoos,twist:S.twist,time:S.time,score:S.score,kick:S.kick,g,x:g?enc(x):0}}
 while(d.chat.length&&new Blob([JSON.stringify(d)]).size>3800)d.chat=d.chat.slice(1);
 const j=JSON.stringify(d);if(j===NET.last)return;NET.last=j;d.s=Date.now();NET.t.set(d);if(NET.host)keep();
}
const key=()=>S.g.k+':'+S.g.round,meId=()=>S.players.find(p=>p.p===PID)?.id;
const actOf=id=>{const p=S.players.find(x=>x.id===id);if(!p)return{};const a=p.p===PID?NET.act:NET.known.get(p.p)?.act;return a&&S.g&&a.k===key()?a:{}};
const live=id=>{const p=S.players.find(x=>x.id===id);return!!p&&NET.on.has(p.p)};
const move=o=>{NET.act=NET.act.k===key()?{...NET.act,...o}:{k:key(),...o};pub();cache();run();netDraw()};
function cache(){if(!S.g||!S.g.round)return;const r=NET.cl[key()]=NET.cl[key()]||{};S.players.forEach(p=>{const a=actOf(p.id),t=a.clue??a.ans;if(typeof t==='string')r[p.id]=t.slice(0,60)})}
function peers(list){
 const best=new Map();list.forEach(d=>{if(d&&typeof d.p==='string'&&d.p!==PID&&(!best.has(d.p)||(d.s||0)>(best.get(d.p).s||0)))best.set(d.p,d)});
 NET.on=new Set([PID,...best.keys()]);best.forEach((d,p)=>NET.known.set(p,d));
 const top=[...best.values()].filter(d=>d.H).sort((a,b)=>b.ep-a.ep||(a.p<b.p?-1:1))[0];
 if(NET.host&&top&&(top.ep>NET.ep||(top.ep===NET.ep&&top.p<PID))){NET.host=false;clearTimeout(to)}
 if(!NET.host){
  if(top){NET.gone=0;NET.ep=top.ep;try{const H=clean(top.H),g=H.g?{...H.g,...clean(dec(top.H.x))}:null;S={...H,g,mute:NET.mute};if(!O[S.v])S.v='wait'}catch(e){}
   if((S.kick||[]).includes(PID)){leave();toast('Host ne tumhe room se nikaal diya');return}}
  else if(S.v!=='wait'&&!NET.gone){NET.gone=Date.now();const n=NET;setTimeout(()=>{if(NET===n&&n.gone)netDraw()},6200)}
 }
 cache();
 if(NET.t.voice){NET.t.voice.sync(best);voiceDraw()}
 const inc=[];best.forEach((d,p)=>(Array.isArray(d.chat)?d.chat:[]).forEach(m=>{if(Array.isArray(m)&&m[0]>(NET.seen.get(p)||0))inc.push({p,s:m[0],t:String(m[1]).slice(0,120),n:String(d.n).slice(0,14)})}));
 if(inc.length){inc.sort((a,b)=>a.s-b.s).forEach(m=>{NET.seen.set(m.p,Math.max(m.s,NET.seen.get(m.p)||0));NET.log.push(m)});if(!NET.open)NET.un=(NET.un||0)+inc.length;FX.tap();chatDraw()}
 run();netDraw();pub();
}
/* host only: move the game on when everyone has acted */
function run(){
 if(!NET.host)return;
 const all=[[PID,{n:myName.trim()}],...[...NET.known].filter(([p])=>NET.on.has(p))];
 all.forEach(([p,d])=>{if((S.kick||[]).includes(p))return;const n=String(d.n||'').slice(0,14),q=S.players.find(x=>x.p===p);if(q)q.n=n;else if(S.players.length<12){const u=S.players.map(x=>x.c);S.players.push({id:Math.max(0,...S.players.map(x=>x.id))+1,n,c:COL.findIndex((_,i)=>!u.includes(i)),p})}});
 const g=S.g;if(!g)return;const here=a=>a.filter(live),done=(a,k)=>here(a).length>0&&here(a).every(i=>actOf(i)[k]!=null);
 if(S.v==='pass'&&done(g.ids,'seen'))round();
 else if(S.v==='ask'&&!g.shown&&done(g.ids,'ans')){g.shown=true;draw()}
 else if(S.v==='clue'&&actOf(g.speak[g.si]).clue!=null)A.nxt();
 else if(S.v==='vote'&&done(g.alive,'vote'))count();
 else if(S.v==='guess'){const w=actOf(g.out).gs;if(Number.isInteger(w)&&w>=0&&w<g.op.length)A.gs({v:w})}
}
function count(){const g=S.g;g.votes={};g.alive.forEach(i=>{const v=actOf(i).vote;if(v==='skip'||(g.alive.includes(v)&&v!==i))g.votes[i]=v});if(!Object.keys(g.votes).length)return toast('Abhi ek bhi vote nahi aaya');tally()}
