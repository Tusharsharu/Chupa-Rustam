/* ---------- chat ---------- */
const chatOpen=o=>{NET.open=o;if(o)NET.un=0;else if($('#chat').contains(document.activeElement))document.activeElement.blur();chatDraw()};
$('#cx').onclick=()=>{chatOpen(false);$('#ch').focus({preventScroll:true})};$('#chat').addEventListener('keydown',e=>{if(e.key==='Escape')$('#cx').click()});
/* keep both halves above the phone keyboard */
if(window.visualViewport){const fit=()=>{const v=visualViewport;document.body.style.setProperty('--vh',v.height+'px');document.body.style.setProperty('--vt',v.offsetTop+'px');document.body.classList.toggle('kb',v.height<470);if(NET&&NET.open)$('#cl').scrollTop=1e6};visualViewport.addEventListener('resize',fit);visualViewport.addEventListener('scroll',fit);fit()}
function chatDraw(){voiceDraw();const c=$('#chat');c.classList.toggle('open',!!NET.open);$('#ch').setAttribute('aria-expanded',!!NET.open);app.classList.toggle('big',!!NET.open);setTimeout(aim,60);NET.log=NET.log.slice(-150);
 const l=NET.log.at(-1);$('#cp').textContent=NET.open?'':l?`${l.n}: ${l.t}`:'Yahan baat karo';$('#cn').textContent=NET.un||'';
 $('#cl').innerHTML=NET.log.map(m=>`<p class="${m.p===PID?'me':''}"><b>${esc(m.p===PID?'Tum':m.n)}</b> ${esc(m.t)}</p>`).join('')||'<p>Pehla message tum bhejo.</p>';$('#cl').scrollTop=1e6}
const say=t=>{t=t.trim().slice(0,120);if(!t||!NET)return;const s=Math.max(Date.now(),(NET.out.at(-1)?.[0]||0)+1);NET.out=[...NET.out,[s,t]].slice(-5);NET.log.push({p:PID,t,n:myName});chatDraw();pub()};
$('#ch').onclick=()=>$('#ch').dataset.skip||chatOpen(!NET.open);$('#cf').onsubmit=e=>{e.preventDefault();say($('#ct').value);$('#ct').value='';$('#ct').focus()};
$('#cq').innerHTML=['Tu hi chor hai!','Main bekasoor hu','Clue ajeeb tha','Pakka?','Hahaha','Jaldi karo'].map(t=>`<button type="button">${t}</button>`).join('');$('#cq').onclick=e=>{if(e.target.closest('button'))say(e.target.textContent)};
app.addEventListener('keydown',e=>{if(e.key==='Enter'){const a={cw1:'clue',an:'ans',rc:'join'}[e.target.id];if(a)app.querySelector(`[data-a=${a}]`)?.click()}});
