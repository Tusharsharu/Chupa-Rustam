/* ---------- game logic ---------- */
const customPairs=()=>(S.custom||'').split('\n').map(l=>l.split(/[,|]/).map(x=>x.trim().slice(0,60))).filter(a=>a.length>1&&a[0]&&a[1]&&a[0]!==a[1]);
const pool=()=>{if(S.pack!=='apna'&&!P[S.pack])S.pack='mix';return S.mode==='sawaal'?Q.map(q=>[...q.split('|'),'Sawaal']):S.pack==='apna'?customPairs().map(a=>[a[0],a[1],'Apne words']):(S.pack==='mix'?Object.keys(P):[S.pack]).flatMap(k=>P[k][1].map(w=>[...w.split('|'),P[k][0]]))};
function start(){
 let all=pool();if(NET&&!all.length){S.pack='mix';all=pool()}if(!all.length)return toast('Pehle apne words likho, har line mein do: word, milta julta word');
 let fresh=all.filter(p=>!S.used.includes(p[0]));if(!fresh.length){S.used=S.used.filter(u=>!all.some(p=>p[0]===u));fresh=all}
 const p=pick(fresh);S.used.push(p[0]);
 const sw=R(2),ids=roster().map(x=>x.id),mix=shuf(ids),mx=maxImp(),n=S.imp?Math.min(S.imp,mx):1+R(mx),role={};
 mix.slice(0,n).forEach(i=>role[i]='chor');const rest=mix.slice(n);
 if(S.joker&&ids.length>4)role[rest.pop()]='joker';
 let clear=null;if(S.jasoos&&ids.length>3){const j=rest.pop();role[j]='jasoos';clear=pick(rest)}
 S.g={k:R(1e7),ids,role,clear,main:p[sw],odd:p[1-sw],cat:p[2],alive:[...ids],i:0,seen:false,round:0,votes:{},vi:0,sel:null,surprise:!S.imp,n};
 save();go('pass');
}
function round(){const g=S.g;g.round++;g.votes={};g.vi=0;g.sel=null;g.out=null;
 if(S.mode==='sawaal'){g.shown=g.round>1;return g.round>1?talk():go('ask')}
 let o=shuf(g.alive);if(S.mode==='andha'&&g.role[o[0]]==='chor')o=shuf(g.alive);
 g.speak=o;g.si=0;g.twist=S.twist?pick(TW.filter(t=>t!==g.twist)):null;go('clue')}
function talk(){S.g.left=null;S.g.end=S.time?Date.now()+S.time*1000:0;S.g.tot=S.time;go('talk')}
function tally(){const g=S.g,c={};if(S.vote==='secret')Object.values(g.votes).forEach(v=>c[v]=(c[v]||0)+1);else c[g.sel]=1;
 const m=Math.max(...Object.values(c)),t=Object.keys(c).filter(k=>c[k]===m);g.out=t.length>1||t[0]==='skip'?null:+t[0];g.sel=null;g.cnt=c;go(g.out?'drum':'fate')}
const left=()=>{const g=S.g,c=g.alive.filter(i=>g.role[i]==='chor').length;return[c,g.alive.length-c]};
function after(){const g=S.g;g.alive=g.alive.filter(i=>i!==g.out);const[c,o]=left();if(!c)return fin('crew');if(c>=o)return fin('chor');round()}
function fin(w,how){const g=S.g,add=(i,n)=>{S.score[i]=(S.score[i]||0)+n;g.got[i]=(g.got[i]||0)+n};g.win=w;g.how=how;g.got={};
 g.ids.forEach(i=>{const r=g.role[i];if(w==='chor'&&r==='chor')add(i,4);if(w==='joker'&&r==='joker')add(i,5);if(w==='crew'&&r!=='chor'&&r!=='joker'){add(i,2);if(S.vote==='secret'&&g.votes[i]===g.out)add(i,1)}});
 const lose=g.ids.filter(i=>w==='crew'?g.role[i]==='chor':w==='joker'?g.role[i]!=='joker':g.role[i]!=='chor');g.loser=pick(lose);g.saza=pick(SZ);save();go('end');FX[w==='crew'?'good':'bad']()}
