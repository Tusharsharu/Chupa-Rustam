/* ---------- carriers ---------- */
/* ---------- voice: everyone who turns the mic on sends sound straight to every other phone ---------- */
function makeVoice(p){
 const out=new Map(),inn=new Map(),hush=new Set();let room=new Map(),stream=null,dead=false,blocked=false;
 const known=v=>[...room].find(([,d])=>d.v===v)?.[0];
 const dial=()=>{if(!stream||dead)return;const want=new Set([...room.values()].map(d=>d.v).filter(v=>typeof v==='string'&&v&&v!==p.id));
  out.forEach((c,v)=>{const st=c.peerConnection?.connectionState;if(!want.has(v)||st==='failed'||st==='closed'){out.delete(v);c.close()}});
  want.forEach(v=>{if(out.has(v)||p.disconnected)return;const c=p.call(v,stream);if(!c)return;out.set(v,c);const gone=()=>{if(out.get(v)===c)out.delete(v)};c.on('close',gone);c.on('error',gone)})};
 const play=a=>a.play().then(()=>{blocked=false},()=>{if(!blocked){blocked=true;toast('Awaaz sunne ke liye screen pe ek baar tap karo')}});
 const wake=()=>{if(blocked)inn.forEach(x=>x.a&&play(x.a))};addEventListener('pointerdown',wake);
 const ring=(c,n=0)=>{if(dead)return c.close();const who=known(c.peer);if(!who)return n<8?setTimeout(ring,700,c,n+1):c.close();
  inn.get(who)?.c.close();const x={c,a:new Audio()};x.a.autoplay=true;x.a.playsInline=true;inn.set(who,x);
  c.on('stream',st=>{if(x.a.srcObject===st)return;x.a.srcObject=st;x.a.muted=hush.has(who);play(x.a)});const gone=()=>{x.a.srcObject=null;if(inn.get(who)===x)inn.delete(who)};c.on('close',gone);c.on('error',gone);c.answer()};
 p.on('call',c=>ring(c));const iv=setInterval(dial,4000);
 return{state:0,get id(){return p.id},hush,
  sync(b){room=b;inn.forEach((x,who)=>{if(!b.has(who)){x.c.close();x.a.srcObject=null;inn.delete(who)}});dial()},
  async toggle(){if(!stream){const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});if(dead){s.getTracks().forEach(t=>t.stop());return}stream=s;s.getAudioTracks()[0].onended=()=>{stream=null;this.state=0;out.forEach(c=>c.close());out.clear();if(NET){voiceDraw();pub()}};this.state=1;dial()}
   else{this.state=this.state===1?2:1;stream.getAudioTracks().forEach(t=>t.enabled=this.state===1)}},
  mute(who){hush.has(who)?hush.delete(who):hush.add(who);const x=inn.get(who);if(x)x.a.muted=hush.has(who)},
  level(who){try{return Math.max(0,...inn.get(who).c.peerConnection.getReceivers().flatMap(r=>r.getSynchronizationSources().map(z=>z.audioLevel||0)))}catch(e){return 0}},
  close(){dead=true;clearInterval(iv);removeEventListener('pointerdown',wake);out.forEach(c=>c.close());inn.forEach(x=>{x.c.close();x.a.srcObject=null});stream?.getTracks().forEach(t=>t.stop())}};
}
const MIC=on=>`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11Q5.500 17.500 12 17.500T18.500 11M12 17.500V21"/>${on?'':'<path d="M4 4L20 20"/>'}</svg>`;
let voH='';
function voiceDraw(){
 const vo=NET&&NET.t&&NET.t.voice,b=$('#mic');b.hidden=!vo;if(!vo){$('#vo').innerHTML=voH='';return}
 const on=vo.state===1;b.setAttribute('aria-pressed',on);b.innerHTML=MIC(on)+(on?'Mic on':'Mic off');b.setAttribute('aria-label',on?'Mic band karo':'Mic chalu karo');
 const h=[...NET.known].filter(([q,d])=>NET.on.has(q)&&d.m>0).map(([q,d])=>{const x=vo.hush.has(q),n=esc(String(d.n||'').slice(0,14));return `<button data-q="${esc(q)}" class="${x?'x':d.m===1?'':'q'}" aria-label="${n} ki awaaz ${x?'chalu':'band'} karo">${MIC(!x&&d.m===1)}${n}</button>`}).join('');
 if(h!==voH)$('#vo').innerHTML=voH=h;
}
$('#mic').onclick=async()=>{const vo=NET?.t?.voice,n=NET;if(!vo||vo.busy)return;vo.busy=true;try{await vo.toggle()}catch(e){toast(e.name==='NotAllowedError'?'Mic ki permission nahi mili. Browser ki settings mein allow karo.':e.name==='NotFoundError'?'Mic nahi mila.':'Mic chalu nahi hua. Dobara try karo.')}vo.busy=false;if(NET===n){voiceDraw();pub()}};
$('#vo').onclick=e=>{const b=e.target.closest('button');if(b&&NET?.t?.voice){const q=b.dataset.q;NET.t.voice.mute(q);toast((NET.known.get(q)?.n||'')+(NET.t.voice.hush.has(q)?' ki awaaz band':' ki awaaz chalu'));voiceDraw()}};
setInterval(()=>{const vo=NET?.t?.voice;if(vo)document.querySelectorAll('#vo button').forEach(b=>b.classList.toggle('t',!b.className.match(/x|q/)&&vo.level(b.dataset.q)>.02))},250);
