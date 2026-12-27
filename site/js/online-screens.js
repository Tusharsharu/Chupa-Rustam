/* ---------- screens, each on its own phone ---------- */
const wait=(ids,k,t)=>{const h=ids.filter(live);return `<div class="line">${ids.map(i=>`<div class="${actOf(i)[k]!=null?'done':''}">${pav(i)}${en(i)}</div>`).join('')}</div><p style="font-weight:700">${h.filter(i=>actOf(i)[k]!=null).length}/${h.length} ${t}</p>`};
const clues=()=>{const g=S.g,rs=Object.keys(NET.cl).filter(k=>k.startsWith(g.k+':')).map(k=>NET.cl[k]),rows=g.ids.map(i=>[i,rs.map(r=>r[i]).filter(t=>t!=null).map(t=>t||'(bol ke diya)')]).filter(r=>r[1].length);return rows.length?`<div class="panel cl">${rows.map(([i,t])=>`<div class="${g.alive.includes(i)?'':'off'}">${pav(i)}<span><b>${en(i)}</b> ${esc(t.join(' / '))}</span></div>`).join('')}</div>`:''};
const mine=()=>S.g.ids.includes(meId())?(NET.peek?`${chit(meId())}<button class="lnk" data-a="peek">Parchi chhupao</button>`:'<button class="lnk" data-a="peek">Meri parchi dekho</button>'):'<p style="font-weight:700">Tum is game mein dekh rahe ho. Agle mein khelna.</p>';
const force=(a,t)=>NET.host?`<div><button class="lnk" data-a="${a}">${t}</button></div>`:'';
const O={
wait:()=>'<div class="mid"><h2>Room dhoondh rahe hain...</h2></div>',
lobby:()=>{const n=roster().length,mx=maxImp(),txt=`Chupa Rustam khelte hain! Room code: ${NET.code}\n${LINK}#room-${NET.code.toLowerCase()}`;if(NET.host&&S.imp>mx)S.imp=mx;
 return `<div class="set"><section class="panel"><h3>Room code</h3><div class="code">${[...String(NET.code)].map(c=>`<span>${esc(c)}</span>`).join('')}</div><div class="two-b"><a class="b" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt)}">WhatsApp</a>${btn('copy','Copy code','alt')}</div></section>
<section class="panel"><h3>Players (${n})</h3><div class="pls">${S.players.map(p=>`<div class="pl ${live(p.id)?'':'off'}">${pav(p.id)}<b>${en(p.id)}</b><span class="tag">${p.p===PID?'Tum':live(p.id)?'':'Offline'}</span>${NET.host&&p.p!==PID?`<button data-a="kick" data-v="${p.id}" aria-label="${en(p.id)} ko hatao">×</button>`:''}</div>`).join('')}</div></section>
${NET.host?sets(mx)+`<div class="dock">${btn('start',n<3?`${3-n} aur player chahiye`:'Start game','',n<3?'disabled':'')}</div>`:`<section class="panel" style="text-align:center"><h3>${{alag:'Alag word',andha:'Andha chor',sawaal:'Alag sawaal'}[S.mode]||''}</h3><p>Host shuru karega. Tab tak chat karo.</p></section>`}</div>`},
pass:()=>{const g=S.g,me=meId();return g.ids.includes(me)&&!actOf(me).seen?`<div class="mid"><h2>Tumhari parchi</h2>${chit(me)}</div>${btn('seen','Dekh li','',NET.saw===g.k?'':'disabled')}`:`<div class="mid"><h2>Sab parchi dekh rahe hain</h2>${wait(g.ids,'seen','ne dekh li')}${mine()}</div>${force('fpass','Bina ruke shuru karo')}`},
ask:()=>{const g=S.g,me=meId();return g.shown?`<div class="mid"><p style="font-weight:600">Asli sawaal ye tha</p><h2>${esc(g.main)}</h2>${clues()}<p>Kiska answer fit nahi baitha?</p></div>${hb('talk','Behas shuru')}`:`<div class="mid"><h2>Apna answer likho</h2><p>Sabke answer ek saath khulenge.</p>${g.ids.includes(me)&&actOf(me).ans==null?`${mine()}<div class="say"><input class="inp" id="an" maxlength="60" autocomplete="off" placeholder="Tumhara answer" aria-label="Tumhara answer">${btn('ans','Bhejo')}</div>`:wait(g.ids,'ans','ne answer diya')+mine()}</div>${force('show','Bina ruke answers kholo')}`},
clue:()=>{const g=S.g,id=g.speak[g.si],me=id===meId(),t=g.twist&&g.twist.split('|');return `${t?`<div class="twist"><b>${esc(t[0])}</b>${esc(t[1])}</div>`:''}<div class="mid">${spot('min(30vw,118px)',pav(id))}<h2>${me?'Tumhari baari!':en(id)+' ki baari'}</h2>${me?`<div class="say"><input class="inp" id="cw1" maxlength="60" autocomplete="off" placeholder="Apna clue likho" aria-label="Apna clue">${btn('clue','Clue bhejo')}<button class="lnk" data-a="spoke">Bol ke de diya</button></div>`:live(id)?'<p>Clue soch raha hai...</p>':'<p>Offline ho gaya</p>'}${clues()}${mine()}</div><div class="line">${g.speak.map((i,k)=>`<div class="${k===g.si?'now':k<g.si?'done':''}">${pav(i)}${en(i)}</div>`).join('')}</div>${me?'':force('nxt',en(id)+' ko skip karo')}`},
talk:()=>{const g=S.g;return `<div class="mid"><h2>Kaun hai chor?</h2>${S.mode==='sawaal'?`<p style="font-weight:700">${esc(g.main)}</p>`:''}${g.end?`${ring(1)}`:''}<p style="font-weight:600">${g.surprise?'Kitne chor hain, ye bhi raaz hai.':`Abhi ${left()[0]} chor bacha hai, ${g.alive.length} players mein.`} Chat mein ghero!</p>${clues()}${mine()}</div>${hb('vote','Vote karo')}${g.end?force('more','+30 second'):''}`},
vote:()=>{const g=S.g,me=meId(),can=g.alive.includes(me)&&actOf(me).vote==null;return can?`<div class="mid"><h2>Kis pe shak hai?</h2><div class="vg">${g.alive.filter(i=>i!==me).map(i=>`<button class="v" data-a="sel" data-v="${i}" aria-pressed="${NET.sel===i}">${pav(i)}${en(i)}</button>`).join('')}</div><button class="o" data-a="sel" data-v="skip" aria-pressed="${NET.sel==='skip'}">Kisi ko nahi</button>${btn('cast','Vote pakka','',NET.sel?'':'disabled')}${clues()}</div>`:`<div class="mid"><h2>Vote chal raha hai</h2>${wait(g.alive,'vote','ne vote diya')}${clues()}</div>${force('fvote','Itne votes pe result nikaalo')}`},
drum:()=>V.drum(),fate:()=>V.fate(),end:()=>V.end(),
guess:()=>S.g.out===meId()?V.guess():`<div class="mid">${spot('150px',pav(S.g.out,1))}<h2>${en(S.g.out)} asli word soch raha hai</h2><p>Chat mein koi hint mat dena!</p></div>${force('fguess','Mauka khatam karo')}`
};
let lastH='',lastV='',lastK='';
function netDraw(){
 if($('#chit.open')&&S.v===lastV){NET.dirty=1;if(NET.host)pub();return}
 const v=S.v,g=S.g;if(v!==lastV){NET.peek=false;NET.sel=null}
 const gone=!NET.host&&NET.gone&&Date.now()-NET.gone>6000;
 const h=(gone?`<div class="twist"><b>Host ka connection gaya</b>${NET.t.moves?'Thoda ruko, ya khud host ban jao.<br><button class="lnk" data-a="take">Main host banta hu</button>':'Uske wapas aane ka wait karo.'}</div>`:'')+O[v]();
 const ch=h!==lastH||!app.classList.contains('net');
 if(ch){lastH=h;const old={},f=document.activeElement,fi=app.contains(f)?f.id:'',ss=fi&&f.selectionStart;app.querySelectorAll('input,textarea').forEach(e=>old[e.id]=e.value);
  const kk=v+(v==='clue'?g.si:'')+(v==='ask'&&g.shown?1:''),same=kk===lastK&&app.classList.contains('net');lastK=kk;if(!same)lift();app.className=(v==='lobby'?'':'game ')+'net'+(NET.open?' big':'');paint(h,same);if(!same){enter();if(v==='lobby')railTo()}
  if(v===lastV)Object.keys(old).forEach(i=>{const e=document.getElementById(i);if(e)e.value=old[i]});
  if(fi&&v===lastV){const e=document.getElementById(fi);if(e){e.focus({preventScroll:true});try{e.setSelectionRange(ss,ss)}catch(x){}}}
  clearInterval(iv);if(v==='talk'&&g.end){delete $('#ck').dataset.s;tick();iv=setInterval(tick,250)}}
 document.body.classList.add('room');$('#quit').style.visibility='visible';$('#lab').innerHTML=v==='lobby'?'Lobby':v==='wait'?'':steps();icon();$('#chat').hidden=v==='wait';
 if(v!==lastV){const was=lastV;lastV=v;reveal(v);scrollTo(0,0);app.scrollTop=0;clearTimeout(to);
  if(v==='talk')chatOpen(true);if(['vote','pass','guess','end'].includes(v))chatOpen(false);
  if(was==='guess'&&v==='clue')toast('Galat guess! Game chalu hai.');
  if(v==='fate'&&g.out)FX[g.role[g.out]==='chor'?'good':'bad']();if(v==='end'&&!NET.host)FX[g.win==='crew'?'good':'bad']();
  if(v==='drum'){FX.drum();if(NET.host)to=setTimeout(()=>go('fate'),2300)}
  if(v==='clue'&&g.speak[g.si]===meId())FX.good()}
 if(NET.host)pub();
}
const OA={
 copy(){const t=`Chupa Rustam khelte hain! Room code: ${NET.code}\n${LINK}#room-${NET.code.toLowerCase()}`;navigator.clipboard.writeText(t).then(()=>toast('Copy ho gaya'),()=>toast('Copy nahi hua. Code hai '+NET.code))},
 kick(d){if(!NET.host)return;const p=pl(+d.v);S.kick=[...(S.kick||[]),p.p].slice(-12);S.players=S.players.filter(x=>x!==p);netDraw()},
 seen(){move({seen:1})},peek(){NET.peek=!NET.peek;netDraw()},
 ans(){const t=$('#an').value.trim();t?move({ans:t}):toast('Kuch toh likho')},
 clue(){const t=$('#cw1').value.trim(),g=S.g,w=g.role[meId()]==='chor'?(S.mode==='andha'?'':g.odd):g.main;if(!t)return toast('Clue likho');if(w&&t.toLowerCase().includes(w.toLowerCase()))return toast('Apna word hi mat likh do!');move({clue:t})},
 spoke(){move({clue:''})},
 sel(d){NET.sel=d.v==='skip'?'skip':+d.v;netDraw()},cast(){if(NET.sel)move({vote:NET.sel})},gs(d){move({gs:+d.v})},
 fpass(){if(NET.host)round()},fvote(){if(NET.host)count()},fguess(){if(NET.host)after()},vote(){if(NET.host)go('vote')},
 setup(){if(NET.host){S.g=null;go('lobby')}},
 take(){NET.host=true;NET.ep++;NET.gone=0;S.vote='secret';S.used=[...BASE.used];S.custom=BASE.custom;lastV='';run();netDraw()}
};
