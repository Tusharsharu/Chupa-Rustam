/* ---------- helpers ---------- */
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)];
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=R(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const COL=['#e8475b','#1fa79a','#6c4bd8','#f07c1e','#2f7fe0','#e0569f','#5b9e2d','#9a5a34','#4a5b8c','#c23ab8','#17879e','#b8901a'];
let NET=null,S={v:'home',players:[0,1,2,3].map(i=>({id:i+1,n:'',c:i})),mode:'alag',pack:'mix',imp:1,joker:false,jasoos:false,twist:true,vote:'secret',time:120,custom:'',score:{},used:[],mute:false,g:null};
const KEYS=['players','mode','pack','imp','joker','jasoos','twist','vote','time','custom','score','used','mute'];
const save=()=>{if(NET)return keep();try{localStorage.setItem('parchi1',JSON.stringify(Object.fromEntries(KEYS.map(k=>[k,S[k]]))))}catch(e){}};
const pl=id=>S.players.find(p=>p.id===id),nm=id=>{const p=pl(id);return p.n.trim()||'Player '+(S.players.indexOf(p)+1)},en=id=>esc(nm(id));
const roster=()=>NET?S.players.filter(p=>NET.on.has(p.p)):S.players;
const maxImp=()=>Math.max(1,Math.min(3,Math.floor((roster().length-1)/2)));
