/* ---------- every player is a small card with their initial; the chor's card is upside down ---------- */
const ini=id=>{const p=pl(id),t=p&&p.n.trim();return t?[...t][0].toUpperCase():S.players.indexOf(p)+1||'?'};
const SPD='<svg class="sp" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 6C58 26 92 42 92 64C92 80 78 86 66 82C60 80 56 77 54 73C55 84 59 90 66 94H34C41 90 45 84 46 73C44 77 40 80 34 82C22 86 8 80 8 64C8 42 42 26 50 6Z"/></svg>';
const av=(n,th,l='')=>th===2?`<span class="av cut" aria-hidden="true"><span class="hf a">${SPD}</span><span class="hf z">${SPD}</span></span>`:`<span class="av ${th?'wx':''}" aria-hidden="true">${th?'':`<i>${esc(l)}</i>`}${SPD}</span>`;
const pav=(id,th)=>av(pl(id).c,th,ini(id));
const spot=(w,h,c='')=>`<div class="big ${c}">${h}</div>`;
const ring=()=>'<div class="ring" id="br"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="58"/><circle cx="60" cy="60" r="58" pathLength="1"/></svg><div id="ck" class="clock" role="timer"></div></div>';
document.body.insertAdjacentHTML('afterbegin',`<div id="sky" aria-hidden="true"><div id="deck"><u class="ix"><i style="font-style:normal">R</i>${SPD}</u>${SPD}</div>${[...Array(16)].map((_,i)=>`<i class="bit" style="left:${(i*37+4)%98}%;--w:${(i*7%16)/7}s"></i>`).join('')}</div>`);
