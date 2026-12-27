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
