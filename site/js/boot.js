const boot=d=>{try{Object.assign(S,JSON.parse(localStorage.getItem('parchi1')||'{}'))}catch(e){}if(d&&d.v&&V[d.v])Object.assign(S,d);const m=/^#room-([a-z]{4})$/i.exec(location.hash);if(m){preCode=m[1].toUpperCase();S.v='net'}draw();if(d&&d.rj&&saved())A.rejoin()};
boot();
