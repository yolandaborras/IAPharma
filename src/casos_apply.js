for(const k in CASOS){const c=CASOS[k],m=M.find(x=>x.id===k);if(m&&!m.l.some(l=>l.id===c.id))m.l.push({id:c.id,t:c.t,b:c.b});(Q2[k]=Q2[k]||[]).push(...c.q)}
