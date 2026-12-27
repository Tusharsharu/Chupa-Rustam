const go=v=>{S.v=v;draw()};
const A={
 setup(){go('setup')},start,
 set(d){const v=d.v;S[d.k]=['imp','time'].includes(d.k)?+v:v;save();draw(1)},tog(d){S[d.k]=!S[d.k];save();draw(1)},
 add(){const used=S.players.map(p=>p.c),c=COL.findIndex((_,i)=>!used.includes(i)),id=Math.max(...S.players.map(p=>p.id))+1;S.players.push({id,n:'',c});delete S.score[id];save();draw(1);$('#p'+id).focus()},
 del(d){S.players=S.players.filter(p=>p.id!==+d.v);delete S.score[d.v];save();draw(1)},
 seen(){const g=S.g;g.seen=false;if(++g.i>=g.ids.length)round();else draw()},
 show(){S.g.shown=true;draw()},talk(){S.g.rang=false;talk()},
 nxt(){const g=S.g;if(++g.si>=g.speak.length){g.rang=false;talk()}else draw()},
 more(){const g=S.g;g.end=Math.max(Date.now(),g.end)+30000;g.tot=Math.max(g.tot,(g.end-Date.now())/1000);g.rang=false;draw(1)},
 vote(){S.g.sel=null;go('vote')},
 sel(d){S.g.sel=d.v==='skip'?'skip':+d.v;draw(1)},
 cast(){const g=S.g;if(S.vote!=='secret')return tally();g.votes[g.alive[g.vi]]=g.sel;g.sel=null;if(++g.vi>=g.alive.length)tally();else draw()},
 again(){round()},go(){S.g.role[S.g.out]==='joker'?fin('joker'):after()},
 guess(){const g=S.g;let o=pool().flatMap(p=>[p[0],p[1]]).filter(w=>w!==g.main&&w!==g.odd);if(S.pack==='mix')o=P[Object.keys(P).find(k=>P[k][0]===g.cat)][1].flatMap(w=>w.split('|')).filter(w=>w!==g.main&&w!==g.odd);if(o.length<5)o=o.concat(shuf(P.ghar[1].flatMap(w=>w.split('|'))).slice(0,5));o=[...new Set(o)];if(S.mode==='andha')o=[g.odd,...shuf(o).slice(0,4)];else o=shuf(o).slice(0,5);g.op=shuf([g.main,...o]);go('guess')},
 gs(d){const g=S.g;if(g.op[+d.v]===g.main)return fin('chor','guess');toast('Galat guess!');after()},
 saza(){S.g.saza=pick(SZ.filter(s=>s!==S.g.saza));draw(1)},zero(){S.score={};save();draw(1)},
 peek(){S.g.back=S.v;S.g.pk=null;if(S.v==='talk'&&S.g.end)S.g.left=S.g.end-Date.now();go('peek')},pk(d){S.g.pk=+d.v;draw()},
 unpeek(){const g=S.g;if(g.left!=null&&g.back==='talk'){g.end=Date.now()+g.left;g.left=null}go(g.back)}
};
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;FX.tap();const f=(NET&&OA[b.dataset.a])||A[b.dataset.a];if(!NET||NET.host||OA[b.dataset.a])f(b.dataset)});
app.addEventListener('input',e=>{const t=e.target;if(t.dataset.p)pl(+t.dataset.p).n=t.value;if(t.id==='cw')S.custom=t.value;if(t.id==='rc')t.value=t.value.toUpperCase().replace(/[^A-Z]/g,'');if(t.id==='mn'){myName=t.value;put('parchi-name',myName);return}save()});
/* hold to peek */
const open=()=>{const c=$('#chit');if(!c||c.classList.contains('open'))return;c.classList.add('open');FX.open();S.g.seen=true;if(NET)NET.saw=S.g.k;const b=$('[data-a=seen]');if(b)b.disabled=false},shut=()=>{$('#chit')?.classList.remove('open');if(NET&&NET.dirty){NET.dirty=0;setTimeout(()=>NET&&netDraw(),250)}};
app.addEventListener('pointerdown',e=>{if(e.target.closest('#chit')){e.preventDefault();open()}});
['pointerup','pointercancel','blur'].forEach(x=>addEventListener(x,shut));document.addEventListener('visibilitychange',shut);
app.addEventListener('toggle',e=>{if(e.target.id==='adv')adv=e.target.open},true);
app.addEventListener('contextmenu',e=>{if(e.target.closest('#chit'))e.preventDefault()});
app.addEventListener('keydown',e=>{if(e.target.id==='chit'&&(e.key===' '||e.key==='Enter')){e.preventDefault();open()}});addEventListener('keyup',shut);
$('#snd').onclick=()=>{S.mute=!S.mute;if(NET)NET.mute=S.mute;save();NET?icon():draw(1)};
const D=$('#dlg'),ask=(a,b)=>{$('#dh').textContent=a;$('#dp').textContent=b;D.showModal()};$('#quit').onclick=()=>NET?ask('Room chhodna hai?','Code yaad rakhna, usi se wapas aa sakte ho.'):S.v==='setup'||S.v==='net'?go('home'):S.v==='end'?go('setup'):ask('Game beech mein chhodna hai?','Ye round khatam ho jayega. Score safe rahega.');$('#no').onclick=()=>D.close();$('#yes').onclick=()=>{D.close();NET?leave():go('setup')};
