{
const PASS=70, N=20, KEY="campus-ia-pharma-v1";
const FINAL=[
"Elegir el tema del trabajo final y su proceso de negocio",
"Redactar el uso previsto y el contexto de uso del sistema",
"Clasificar el caso: GxP, reglamento de IA, privacidad y producto sanitario",
"Hacer el análisis de riesgos (influencia por consecuencia)",
"Construir el sistema y desplegar una demo",
"Preparar el conjunto de pruebas y fijar criterios de aceptación",
"Ejecutar las pruebas y redactar el informe de validación",
"Escribir el caso de negocio con tres escenarios",
"Preparar la presentación de 15 minutos para dirección",
"Publicar el repositorio y un artículo explicando el proyecto"
];
let S={read:{},tests:{},tasks:{},fav:{},last:""};
let ref=null,cur=null,gq="";
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.3 2.4h2c.7-1.3 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>';
const allL=()=>M.flatMap(m=>m.l.map(l=>({l,m})));
const bank=m=>m.q.concat(Q2[m.id]||[]);
const body=l=>withFig(l.id,l.b+(X[l.id]||""));
const mi=m=>M.indexOf(m);
const passed=m=>!!S.tests[m.id]?.passed;
const modOpen=m=>mi(m)===0||passed(M[mi(m)-1]);
const lesOpen=(m,j)=>modOpen(m)&&(j===0||!!S.read[m.l[j-1].id]);
const testOpen=m=>modOpen(m)&&m.l.every(l=>S.read[l.id]);
const modPct=m=>Math.round((m.l.filter(l=>S.read[l.id]).length+(passed(m)?1:0))/(m.l.length+1)*100);
const totPct=()=>{let n=0,d=0;for(const m of M){n+=m.l.length+1;d+=m.l.filter(l=>S.read[l.id]).length+(passed(m)?1:0)}return Math.round(d/n*100)};
const allDone=()=>M.every(m=>passed(m)&&m.l.every(l=>S.read[l.id]));
const HOURS=105;
const words=l=>body(l).replace(/<[^>]+>/g," ").split(/\s+/).filter(Boolean).length;
const mins=l=>Math.max(5,Math.round(words(l)/180));

function loadLocal(){try{const v=JSON.parse(localStorage.getItem(KEY)||"null");if(v)S={...S,...v}}catch(e){}S.fav=S.fav||{}}
function merge(o){if(!o)return;S.read={...(o.read||{}),...S.read};S.tasks={...(o.tasks||{}),...S.tasks};S.fav={...(o.fav||{}),...S.fav};for(const k in o.tests||{}){const a=o.tests[k],b=S.tests[k];if(!b||(a.best||0)>(b.best||0))S.tests[k]={...a,set:b?.set||a.set}}if(!S.last)S.last=o.last||"";if(!S.name&&o.name)S.name=o.name;if(!S.doneAt&&o.doneAt)S.doneAt=o.doneAt;if(!S.doneISO&&o.doneISO)S.doneISO=o.doneISO;if(!S.lang&&o.lang)S.lang=o.lang;S.notes={...(o.notes||{}),...(S.notes||{})}}
let tmr=null;
function save(){if(NOSAVE)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(tmr);tmr=setTimeout(()=>{if(ref)ref.set(JSON.parse(JSON.stringify(S))).catch(()=>{})},600)}
function toast(t){const d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=T(t);document.body.appendChild(d);setTimeout(()=>d.remove(),3500)}
const favBtn=(k,sm)=>`<button class="fav ${sm?"sm":""} ${S.fav[k]?"on":""}" data-fav="${esc(k)}" aria-pressed="${!!S.fav[k]}" aria-label="${S.fav[k]?"Quitar de favoritos":"Añadir a favoritos"}">${HEART}</button>`;

function art(){return `<svg viewBox="0 0 300 300" class="art" aria-hidden="true"><defs>
<radialGradient id="b1" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".25" stop-color="#c9b8ff" stop-opacity=".35"/><stop offset=".7" stop-color="#7b4dff" stop-opacity=".22"/><stop offset="1" stop-color="#e879f9" stop-opacity=".55"/></radialGradient>
<radialGradient id="b2" cx=".3" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".3" stop-color="#9bd8ff" stop-opacity=".25"/><stop offset=".75" stop-color="#5a3df5" stop-opacity=".25"/><stop offset="1" stop-color="#ff6ad5" stop-opacity=".6"/></radialGradient></defs>
${[[150,120,78,"b1"],[78,190,56,"b2"],[222,200,60,"b2"],[150,232,44,"b1"],[70,96,34,"b1"],[238,92,30,"b2"],[112,262,22,"b2"]].map(([x,y,r,g])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})" stroke="#e9ddff" stroke-opacity=".5" stroke-width="1.2"/><ellipse cx="${x-r*.35}" cy="${y-r*.42}" rx="${r*.28}" ry="${r*.14}" fill="#fff" opacity=".55" transform="rotate(-30 ${x-r*.35} ${y-r*.42})"/>`).join("")}
${[[150,120,78,90],[150,120,222,200],[150,120,150,232],[78,190,150,232],[222,200,150,232],[150,120,70,96],[150,120,238,92]].map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#e879f9" stroke-opacity=".25" stroke-width="2"/>`).join("")}</svg>`}
function ring(p){const r=46,c=2*Math.PI*r;return `<svg viewBox="0 0 110 110" width="110" height="110" role="img" aria-label="Progreso total ${p}%"><circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--line)" stroke-width="10"/><circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--vi)" stroke-width="10" stroke-linecap="${p?"round":"butt"}" stroke-dasharray="${c*p/100} ${c}" transform="rotate(-90 55 55)"/><text x="55" y="60" text-anchor="middle" font-size="22" font-weight="700" fill="var(--ink)">${p}%</text></svg>`}
function ck(m){if(!modOpen(m))return `<span class="ck l">🔒</span>`;const p=modPct(m);return p===100?`<span class="ck y">✓</span>`:p>0?`<span class="ck p" style="--p:${p}%"></span>`:`<span class="ck"></span>`}

function side(h){
 $("side").innerHTML=`<a href="#inicio" class="${h==="inicio"?"on":""}">Inicio</a>`+M.map(m=>{
  const open=h===m.id||h.startsWith(m.id+"-"),mo=modOpen(m);
  return `<a class="mod ${h===m.id?"on":""} ${mo?"":"lk"}" href="#${m.id}">${ck(m)}<span>${mi(m)}. ${esc(m.t)}</span></a>`+(open?m.l.map((l,j)=>{const op=lesOpen(m,j);return `<a class="sub ${h===l.id?"on":""} ${op?"":"lk"}" href="#${l.id}"><span class="ck ${S.read[l.id]?"y":op?"":"l"}">${S.read[l.id]?"✓":op?"":"🔒"}</span><span>${esc(l.t)}</span></a>`}).join("")+`<a class="sub ${h===m.id+"-test"?"on":""} ${testOpen(m)?"":"lk"}" href="#${m.id}-test"><span class="ck ${passed(m)?"y":testOpen(m)?"":"l"}">${passed(m)?"✓":testOpen(m)?"":"🔒"}</span><span>Test del módulo</span></a>`:"")}).join("")+`<a class="mod ${h==="final"?"on":""}" href="#final"><span class="ck ${FINAL.every((_,i)=>S.tasks[i])?"y":""}">${FINAL.every((_,i)=>S.tasks[i])?"✓":""}</span><span>Trabajo final</span></a><a class="mod ${h==="titulo"?"on":""} ${allDone()?"":"lk"}" href="#titulo"><span class="ck ${allDone()?"y":"l"}">${allDone()?"✓":"🔒"}</span><span>Certificado de finalización</span></a>`;
 const p=totPct();$("gbar").style.width=p+"%";$("gtxt").textContent=p+"% completado";
 document.querySelectorAll("#tabs a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+h));
}

function nextStep(){for(const m of M){if(!modOpen(m))break;for(let j=0;j<m.l.length;j++)if(!S.read[m.l[j].id])return {h:m.l[j].id,t:m.l[j].t};if(!passed(m))return {h:m.id+"-test",t:"Test: "+m.t}}return {h:"final",t:"Trabajo final"}}

function home(){
 const nx=nextStep(),nl=allL().length,favs=Object.keys(S.fav).length;
 const brush='<svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path d="M4 26 C60 12,140 8,296 14 M20 34 C90 22,180 20,288 24" fill="none" stroke="#ff3131" stroke-width="7" stroke-linecap="round"/></svg>';
 return `<section class="hero"><img class="lg-d" src="logo-full.png" alt="Campus IA Pharma" style="width:min(210px,50vw);height:auto;display:block;margin:0 auto 18px"><img class="lg-l" src="logo-full-light.png" alt="" style="width:min(210px,50vw);height:auto;display:block;margin:0 auto 18px"><h1>Todo el <span style="white-space:nowrap"><span class="u">programa${brush}</span>.</span></h1><p class="lead">Tu campus personal para dominar la inteligencia artificial aplicada a la industria farmacéutica, aunque no vengas del sector.</p><p><a class="btn" href="#${nx.h}">${totPct()?"Continuar":"Empezar"}</a></p><p class="note">Siguiente: ${esc(nx.t)}</p>
 <div class="pills"><span>${M.length} módulos</span><span>${nl} lecciones</span><span>Tests de ${N} preguntas</span><span>Documentos en PDF</span><span>A tu ritmo</span></div></section>
 <div class="row" style="margin:0 0 22px;justify-content:flex-start;gap:18px">${ring(totPct())}<div><strong>${M.filter(passed).length} de ${M.length} módulos aprobados</strong><br><span class="note">${Object.keys(S.read).length} lecciones leídas · ${favs} favoritos</span><br><button class="btn alt" data-pdf="curso-completo" style="margin-top:8px">Descargar el curso completo (PDF)</button></div></div>
${allDone()?`<div class="lock" style="border-color:var(--vi)"><span style="font-size:28px">🎓</span><div><strong>¡Formación completada!</strong><br>Ya puedes obtener tu certificado de finalización.<br><a class="btn" style="margin-top:8px" href="#titulo">Ver mi certificado</a></div></div>`:""}
 <h2>Módulos <em>del curso</em></h2><p class="note">Cada módulo se desbloquea al aprobar el test del anterior con un ${PASS} %.</p><div class="grid">${M.map(m=>{const p=modPct(m),t=S.tests[m.id],op=modOpen(m);return `<a class="card ${op?"":"lk"}" href="#${m.id}"><span class="n">${op?"":"🔒 "}Módulo ${mi(m)}</span><strong>${esc(m.t)}</strong><small>${esc(m.d)}</small><div class="bar"><i style="width:${p}%"></i></div><small>${m.l.filter(l=>S.read[l.id]).length}/${m.l.length} lecciones · ${t?.passed?`aprobado (${t.best} %)`:t?`mejor nota ${t.best} %`:"test pendiente"}</small></a>`}).join("")}
 <a class="card" href="#final"><span class="n">Cierre</span><strong>Trabajo final</strong><small>Un sistema de IA completo con su documentación regulatoria, para tu portfolio.</small><div class="bar"><i style="width:${Math.round(FINAL.filter((_,i)=>S.tasks[i]).length/FINAL.length*100)}%"></i></div><small>${FINAL.filter((_,i)=>S.tasks[i]).length}/${FINAL.length} tareas</small></a></div>
 <p class="note" style="margin-top:24px">El estado normativo corresponde a diciembre de 2026. Consulta la bibliografía para ver las fuentes oficiales.</p>`}

function locked(msg,h,t){return `<div class="lock"><span style="font-size:28px">🔒</span><div><strong>Contenido bloqueado</strong><br>${msg}<br><a class="btn alt" style="margin-top:8px" href="#${h}">${esc(t)}</a></div></div>`}

function mod(m){const i=mi(m),t=S.tests[m.id];
 const head=`<div class="crumb"><a href="#inicio">Inicio</a> › Módulo ${i}</div><h2>${esc(m.t)}</h2><p class="lead" style="color:var(--mut)">${esc(m.d)}</p>`;
 if(!modOpen(m))return head+locked(`Aprueba el test del módulo ${i-1} para desbloquear este módulo.`,M[i-1].id+"-test","Ir al test del módulo "+(i-1));
 return head+`<div class="bar" style="max-width:420px"><i style="width:${modPct(m)}%"></i></div><p class="note">${modPct(m)} % del módulo · unos ${m.l.reduce((a,l)=>a+mins(l),0)} minutos de lectura</p>
 <p><button class="btn alt" data-pdf="${m.id}">Descargar el documento del módulo (PDF)</button></p>
 <div class="list">${m.l.map((l,j)=>{const op=lesOpen(m,j);return `<a href="#${l.id}" class="${op?"":"lk"}"><span class="ck ${S.read[l.id]?"y":op?"":"l"}">${S.read[l.id]?"✓":op?"":"🔒"}</span><span style="flex:1">Lección ${i}.${j+1} · ${esc(l.t)}<br><small class="note">${mins(l)} min</small></span>${S.fav[l.id]?'<span style="color:var(--mg)">♥</span>':""}</a>`}).join("")}
 <a href="#${m.id}-test" class="${testOpen(m)?"":"lk"}"><span class="ck ${passed(m)?"y":testOpen(m)?"":"l"}">${passed(m)?"✓":testOpen(m)?"":"🔒"}</span><span><strong>Test del módulo</strong> · ${N} preguntas · ${t?.passed?`aprobado con ${t.best} %`:t?`mejor nota ${t.best} %, necesitas ${PASS} %`:testOpen(m)?`aprueba con ${PASS} %`:"se desbloquea al leer todas las lecciones"}</span></a></div>`}

function lesson(m,j){const l=m.l[j],i=mi(m),next=m.l[j+1];
 const crumb=`<div class="crumb"><a href="#inicio">Inicio</a> › <a href="#${m.id}">Módulo ${i}</a> › Lección ${j+1} de ${m.l.length}</div>`;
 if(!modOpen(m))return crumb+`<h2>${esc(l.t)}</h2>`+locked(`Aprueba el test del módulo ${i-1} para acceder.`,M[i-1].id+"-test","Ir al test del módulo "+(i-1));
 if(!lesOpen(m,j))return crumb+`<h2>${esc(l.t)}</h2>`+locked("Marca como leída la lección anterior para continuar.",m.l[j-1].id,"Ir a la lección anterior");
 S.last=l.id;save();const rd=!!S.read[l.id];
 return crumb+`<article class="lesson"><div class="head"><div><h2>${esc(l.t)}</h2><p class="note">${mins(l)} minutos de lectura</p></div>${favBtn(l.id)}</div>${body(l)}</article>
 <section class="notes"><h3>Mis notas</h3><p class="note">Apuntes personales sobre esta lección. Se guardan automáticamente y solo los ves tú. <span id="noteSt"></span></p><textarea id="note-${l.id}" class="notranslate" data-note="${l.id}" aria-label="Mis notas de la lección" placeholder="Escribe aquí tus ideas, dudas o ejemplos…">${esc((S.notes||{})[l.id]||"")}</textarea></section>
 <div class="row"><button class="btn ${rd?"alt":""}" id="mark" data-id="${l.id}">${rd?"Leída ✓ (desmarcar)":"Marcar como leída y continuar"}</button><span style="display:flex;gap:10px;flex-wrap:wrap">${j>0?`<a class="btn alt" href="#${m.l[j-1].id}">Anterior</a>`:""}${next?(rd?`<a class="btn alt" href="#${next.id}">Siguiente lección</a>`:`<button class="btn alt" disabled title="Marca la lección como leída para continuar">Siguiente lección 🔒</button>`):(rd?`<a class="btn" href="#${m.id}-test">Ir al test</a>`:`<button class="btn" disabled>Ir al test 🔒</button>`)}</span></div>`}

function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function newTest(m){const B=bank(m),prev=new Set(S.tests[m.id]?.set||[]);let pool=shuffle(B.map((_,k)=>k).filter(k=>!prev.has(k)));if(pool.length<N)pool=pool.concat(shuffle([...prev]).slice(0,N-pool.length));pool=pool.slice(0,N);cur={m:m.id,qs:pool.map(qi=>({qi,ord:shuffle([0,1,2,3])})),ans:{},done:false}}
function test(m){const i=mi(m),t=S.tests[m.id],B=bank(m);
 const crumb=`<div class="crumb"><a href="#inicio">Inicio</a> › <a href="#${m.id}">Módulo ${i}</a> › Test</div><h2>Test: ${esc(m.t)}</h2>`;
 if(!modOpen(m))return crumb+locked(`Aprueba el test del módulo ${i-1} para acceder.`,M[i-1].id+"-test","Ir al test del módulo "+(i-1));
 if(!testOpen(m)){const f=m.l.find(l=>!S.read[l.id]);return crumb+locked("Lee y marca como leídas todas las lecciones del módulo para hacer el test.",f.id,"Ir a: "+f.t)}
 if(!cur||cur.m!==m.id)newTest(m);
 let res="";
 if(cur.done){const ok=cur.qs.filter(x=>cur.ans[x.qi]===B[x.qi].a).length,p=Math.round(ok/N*100),ap=p>=PASS;
  res=`<div class="lesson" style="margin:18px 0"><div class="score ${ap?"ok":"ko"}">${p} %</div><p><strong>${ok} de ${N} correctas.</strong> ${ap?"Test aprobado. Módulo completado"+(M[i+1]?" y siguiente módulo desbloqueado.":"."):`Necesitas un ${PASS} % para aprobar. El siguiente módulo sigue bloqueado. Repasa los razonamientos y vuelve a intentarlo: el nuevo intento tendrá preguntas distintas.`}</p><div class="row" style="margin-top:8px">${ap?(M[i+1]?`<a class="btn" href="#${M[i+1].id}">Ir al módulo ${i+1}</a>`:`<a class="btn" href="#final">Ir al trabajo final</a>`):`<button class="btn" id="retry">Repetir con otras preguntas</button><a class="btn alt" href="#${m.l[0].id}">Repasar las lecciones</a>`}</div></div>`}
 return crumb+`<p class="note">${N} preguntas elegidas de un banco de ${B.length}. Al repetir salen preguntas distintas. Aprueba con un ${PASS} %. ${t?`Mejor nota: ${t.best} %.`:""}</p>${res}
 <form id="tf">${cur.qs.map((x,n)=>{const q=B[x.qi],a=cur.ans[x.qi],good=a===q.a;
  return `<div class="q ${cur.done?(good?"ok":"ko"):""}"><fieldset><legend>${n+1}. ${esc(q.q)}</legend>${x.ord.map(k=>{let c="",mk="";if(cur.done){if(k===q.a){c="good";mk="✓ Correcta"}else if(k===a){c="bad";mk="✗ Tu respuesta"}}return `<label class="${c}"><input type="radio" name="q${x.qi}" value="${k}" ${a===k?"checked":""} ${cur.done?"disabled":""}><span>${esc(q.o[k])}</span>${mk?`<span class="mk">${mk}</span>`:""}</label>`}).join("")}</fieldset>${cur.done?`<div class="rat ${good?"ok":"ko"}"><b>${good?"Has acertado":"Has fallado: la respuesta correcta es «"+esc(q.o[q.a])+"»"}</b>Razonamiento: ${esc(q.e)}</div>`:""}</div>`}).join("")}
 ${cur.done?"":`<div class="row"><span class="note" id="cnt">${Object.keys(cur.ans).length}/${N} respondidas</span><button class="btn" type="submit">Corregir el test</button></div>`}</form>`}

function favs(){
 const ls=allL().filter(x=>S.fav[x.l.id]),gs=[];
 return `<h2>Mis <em>favoritos</em></h2><p class="note">Pulsa el corazón en cualquier lección para guardarla aquí y consultarla rápido. Aquí también encontrarás todas tus notas.</p>
 ${ls.length||gs.length||Object.keys(S.notes||{}).length?"":`<div class="lock"><span style="font-size:28px;color:var(--mg)">♥</span><div>Todavía no tienes favoritos. Abre una lección y pulsa el corazón.</div></div>`}
 ${ls.length?`<h3>Lecciones</h3><div class="list">${ls.map(({l,m})=>`<div class="it"><a href="#${l.id}" style="flex:1;border:0;padding:0;background:none"><span><small class="note">Módulo ${mi(m)} · ${esc(m.t)}</small><br>${esc(l.t)}</span></a>${favBtn(l.id,1)}</div>`).join("")}</div>`:""}
 ${Object.keys(S.notes||{}).length?`<h3>Mis notas</h3><div class="list">${allL().filter(x=>(S.notes||{})[x.l.id]).map(({l,m})=>`<a href="#${l.id}" style="display:block"><small class="note">Módulo ${mi(m)} · ${esc(l.t)}</small><br><span class="notranslate">${esc(S.notes[l.id].slice(0,160))}${S.notes[l.id].length>160?"…":""}</span></a>`).join("")}</div>`:""}
 ${gs.length?`<h3>Términos del glosario</h3><div class="gl">${gs.map(g=>`<div class="g"><dl><dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd></dl>${favBtn("g:"+g[0],1)}</div>`).join("")}</div>`:""}`}

function glos(){return `<h2>Glosario <em>de términos</em></h2><p class="note">${GLOS.length} términos del curso, ordenados alfabéticamente. Escribe para filtrar. Los términos en rojo son organismos, normas o estándares: pulsa para abrir su página oficial.</p><p><button class="btn alt" data-pdf="glosario">Descargar el glosario (PDF)</button></p><input class="search" id="gsearch" type="search" placeholder="Buscar término o definición…" aria-label="Buscar en el glosario" value="${esc(gq)}"><div class="gplain" id="glist">${glist()}</div>`}
function glist(){const q=gq.trim().toLowerCase(),r=GLOS.filter(g=>!q||(g[0]+" "+g[1]).toLowerCase().includes(q));return r.length?r.map(g=>`<p class="gt">${g[2]?`<a class="gl-a" href="${g[2]}" target="_blank" rel="noopener">${esc(g[0])}</a>`:`<b>${esc(g[0])}</b>`}. ${esc(g[1])}</p>`).join(""):`<p class="note">No hay términos que coincidan.</p>`}

function bib(){return `<div class="bib"><h2>Bibliografía <em>y fuentes oficiales</em></h2><p class="note">Fuentes de las que procede la información del curso, priorizando las oficiales (agencias, legislación y organismos de normalización). Los enlaces se abren fuera de la plataforma. Comprueba siempre la versión vigente de cada documento.</p>${BIB.map(([s,items])=>`<h3>${esc(s)}</h3>${items.map(([t,u,d])=>`<a class="b" href="${u}" target="_blank" rel="noopener"><span>${esc(t)}</span><small>${esc(d)} · ${esc(u.replace(/^https:\/\//,""))}</small></a>`).join("")}`).join("")}</div>`}

function help(){return `<div class="help"><h2>Cómo funciona <em>la plataforma</em></h2>
<div class="lesson"><h3 style="margin-top:0">El recorrido</h3><p>El curso tiene ${M.length} módulos y un trabajo final. Empieza por el módulo 0, pensado para quien no viene del sector. Cada módulo tiene varias lecciones largas y un test.</p>
<h3>Lecciones</h3><p>Lee cada lección completa y pulsa <strong>Marcar como leída y continuar</strong>. La siguiente lección se desbloquea al marcar la anterior. Junto al título verás el tiempo estimado de lectura.</p>
<h3>Tests</h3><p>El test se desbloquea cuando has leído todas las lecciones del módulo. Tiene ${N} preguntas elegidas al azar de un banco de más de 40 por módulo. Se aprueba con un ${PASS} %. Al corregir verás en verde la respuesta correcta, en rojo la tuya si has fallado, y el razonamiento de cada pregunta. Si no apruebas, el siguiente módulo sigue bloqueado; al repetir, el test te mostrará preguntas distintas de las del intento anterior.</p>
<h3>Progreso</h3><p>La barra superior, el menú lateral y las fichas de cada módulo muestran tu avance. Un módulo se completa con todas sus lecciones leídas y el test aprobado. El progreso se guarda en tu cuenta y lo ves en cualquier dispositivo.</p>
<h3>Favoritos</h3><p>Pulsa el corazón de una lección para guardarla. Encontrarás tus lecciones favoritas en la pestaña <strong>Favoritos</strong>.</p>
<h3>Notas personales</h3><p>Al final de cada lección hay un espacio de notas. Lo que escribes se guarda automáticamente y puedes repasar todas tus notas en la pestaña <strong>Favoritos</strong>.</p>
<h3>Más espacio de lectura</h3><p>El botón con el icono de panel, a la izquierda del logo, oculta o muestra el menú lateral. La plataforma recuerda tu elección.</p>
<h3>Glosario y bibliografía</h3><p>El <strong>Glosario</strong> reúne los términos y siglas del curso, con buscador y descarga en PDF. La <strong>Bibliografía</strong> enlaza a las fuentes oficiales (EMA, AEMPS, FDA, ICH, EUR-Lex y organismos de estándares).</p>
<h3>Documentos en PDF</h3><p>Cada módulo tiene un botón para descargar su documento en PDF, y en el inicio puedes descargar el curso completo con glosario y bibliografía. Los documentos contienen solo el material de estudio, sin los tests. El navegador te pedirá confirmar la descarga.</p>
<h3>Trabajo final</h3><p>Al terminar los módulos, el trabajo final te guía con una lista de tareas para construir un proyecto completo para tu portfolio.</p>
<h3>Certificado de finalización</h3><p>Cuando completas los 10 módulos (todas las lecciones leídas y todos los tests aprobados) se desbloquea tu certificado de finalización. Escribe tu nombre y descárgalo en PDF: incluye los temas tratados, las horas de estudio, tu nota media y la fecha de finalización. Es un certificado personal, sin validez académica oficial.</p>
<h3>Aviso sobre el contenido</h3><p>El contenido es formativo y refleja la normativa conocida a diciembre de 2026. Algunas normas, como el Anexo 22 de GMP o el ómnibus del reglamento europeo de IA, estaban en tramitación: consulta la versión vigente en las fuentes oficiales.</p></div></div>`}


function avgScore(){const v=M.map(m=>S.tests[m.id]?.best||0);return Math.round(v.reduce((x,y)=>x+y,0)/v.length)}
function certDate(){if(!S.doneISO){const n=new Date();S.doneISO=n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0");save()}const [y,mo,dd]=S.doneISO.split("-").map(Number);return new Date(y,mo-1,dd).toLocaleDateString(LLOC[LANG]||"es-ES",{day:"numeric",month:"long",year:"numeric"})}
function titulo(){
 const head=`<div class="crumb"><a href="#inicio">Inicio</a> › Certificado de finalización</div><h2>Certificado <em>de finalización</em></h2>`;
 if(!allDone()){const pend=M.filter(m=>!(passed(m)&&m.l.every(l=>S.read[l.id])));return head+`<div class="lock"><span style="font-size:28px">🔒</span><div><strong>Se desbloquea al completar toda la formación</strong><br>Te faltan ${pend.length} módulos por completar (todas sus lecciones leídas y el test aprobado): ${pend.map(m=>"módulo "+mi(m)).join(", ")}.<br><a class="btn alt" style="margin-top:8px" href="#${nextStep().h}">Continuar la formación</a></div></div>`}
 const nm=S.name||"";
 return head+`<p class="note">Escribe tu nombre tal como quieres que aparezca y descarga el certificado en PDF.</p>
 <div class="row" style="justify-content:flex-start;margin:12px 0 22px"><label for="certName" class="note" style="width:100%">Nombre completo</label><input id="certName" class="search" style="max-width:420px" value="${esc(nm)}" placeholder="Tu nombre y apellidos" autocomplete="name"><button class="btn" id="certPdf">Descargar el certificado (PDF)</button></div>
 <div class="cert" id="certView">
  <div class="cb"><img src="logo-full.png" alt="Campus IA Pharma"></div>
  <div class="cc">
   <p class="ck2">Certificado de finalización</p>
   <p class="cs">Se otorga a</p>
   <p class="cn" id="certNameOut">${esc(nm||"Tu nombre")}</p>
   <p class="ct">por haber completado el <strong>Programa Avanzado en IA para la Industria Farmacéutica</strong>, con ${M.length} módulos y ${allL().length} lecciones superados, tests aprobados con una nota media del ${avgScore()} % y una dedicación estimada de <strong>${HOURS} horas de estudio</strong>.</p>
   <div class="cm">${M.map(m=>`<span><b>${mi(m)}</b> ${esc(m.t)}</span>`).join("")}</div>
   <div class="cf"><span>Fecha de finalización<br><b>${esc(certDate())}</b></span><span style="text-align:right">Campus IA Pharma<br><b>NexoraX</b></span></div>
   <p class="cl">Reconocimiento de formación de carácter personal, sin validez académica oficial. © 2026 NexoraX Campus IA Pharma.</p>
  </div>
 </div>`}

async function certPdf(btn){
 const name=(S.name||"").trim();if(!name){toast("Escribe tu nombre antes de descargar.");$("certName")?.focus();return}
 btn.disabled=true;
 try{
  const jsPDF=await loadJsPDF(),d=new jsPDF({orientation:"landscape",unit:"mm",format:"a4"}),W=297,H=210;
  const logo=await logoData();
  d.setFillColor(0,0,0);d.rect(0,0,78,H,"F");d.addImage(logo,"PNG",11,62,56,51);
  d.setFillColor(255,49,49);d.rect(78,0,3,H,"F");
  const x=94;d.setTextColor(255,49,49);d.setFont("helvetica","bold");d.setFontSize(12);d.text(T("CERTIFICADO DE FINALIZACIÓN"),x,26);
  d.setTextColor(90,90,90);d.setFont("helvetica","normal");d.setFontSize(11);d.text(T("Se otorga a"),x,38);
  d.setTextColor(20,20,20);d.setFont("helvetica","bold");let fs=30;d.setFontSize(fs);while(d.getTextWidth(name)>W-x-16&&fs>16){fs--;d.setFontSize(fs)}d.text(name,x,52);
  d.setDrawColor(255,49,49);d.setLineWidth(.8);d.line(x,56,x+60,56);
  d.setFont("helvetica","normal");d.setFontSize(10.5);d.setTextColor(40,40,40);
  const par="por haber completado el Programa Avanzado en IA para la Industria Farmacéutica, con "+M.length+" módulos y "+allL().length+" lecciones superados, tests aprobados con una nota media del "+avgScore()+" % y una dedicación estimada de "+HOURS+" horas de estudio.";
  const lines=d.splitTextToSize(T(par),W-x-16);d.text(lines,x,66);
  let y=66+lines.length*5+6;d.setFont("helvetica","bold");d.setFontSize(10);d.setTextColor(20,20,20);d.text(T("Temas tratados"),x,y);y+=6;
  d.setFontSize(9);const colW=(W-x-16)/2;M.forEach((m,i)=>{const cx=x+(i<5?0:colW),cy=y+(i%5)*6.2;d.setFont("helvetica","bold");d.setTextColor(255,49,49);d.text(String(mi(m)),cx,cy);d.setFont("helvetica","normal");d.setTextColor(40,40,40);d.text(d.splitTextToSize(T(m.t),colW-8)[0],cx+5,cy)});
  y+=5*6.2+8;d.setDrawColor(210,210,210);d.setLineWidth(.3);d.line(x,y,W-16,y);y+=7;
  d.setFontSize(9);d.setTextColor(90,90,90);d.text(T("Fecha de finalización"),x,y);d.text(T("Horas de estudio"),x+70,y);d.text(T("Nota media"),x+125,y);
  d.setFont("helvetica","bold");d.setFontSize(11);d.setTextColor(20,20,20);d.text(certDate(),x,y+6);d.text(HOURS+" h",x+70,y+6);d.text(avgScore()+" %",x+125,y+6);
  d.setFont("helvetica","normal");d.setFontSize(7.5);d.setTextColor(120,120,120);d.text(T("Reconocimiento de formación de carácter personal, sin validez académica oficial. © 2026 NexoraX Campus IA Pharma. Todos los derechos reservados."),x,H-12);
  const fn=T("Certificado Campus IA Pharma")+" - "+name.replace(/[^\p{L}\p{N} _.-]/gu,"")+".pdf";
  const dl=window.claude?.use?await window.claude.use("downloads"):null;
  if(dl){await dl.save({filename:fn,data:d.output("blob")});toast("Certificado descargado.")}else d.save(fn);
 }catch(e){if(e&&e.code==="declined")toast("Descarga cancelada.");else toast("No se pudo generar el PDF. Inténtalo de nuevo.")}
 finally{btn.disabled=false}}

function final(){
 return `<div class="crumb"><a href="#inicio">Inicio</a> › Trabajo final</div><h2>Trabajo <em>final</em></h2><p class="lead" style="color:var(--mut)">Un sistema de IA completo para un proceso farmacéutico real, con su documentación regulatoria.</p>
 <div class="lesson"><h3 style="margin-top:0">Temas recomendados</h3><p>Un copiloto de Regulatory Affairs sobre informes públicos de evaluación (EPAR) de la EMA. Un sistema de triaje de notificaciones de farmacovigilancia con datos públicos de openFDA. Un asistente de calidad que analiza desviaciones y propone CAPA sobre datos sintéticos.</p>
 <h3>Qué debe incluir</h3><p>Sistema funcional desplegado, documento de uso previsto y contexto de uso, análisis de riesgos y clasificación regulatoria, plan e informe de validación con métricas reales, caso de negocio y presentación de 15 minutos para dirección.</p>
 <h3>Lista de tareas</h3>${FINAL.map((f,i)=>`<label class="task"><input type="checkbox" id="t${i}" data-i="${i}" ${S.tasks[i]?"checked":""}><span>${esc(f)}</span></label>`).join("")}</div>`}

function render(){
 const h=(location.hash||"#inicio").slice(1);let html;
 if(!(cur&&h===cur.m+"-test"))cur=null;
 const m=M.find(x=>x.id===h),tm=M.find(x=>x.id+"-test"===h);let lm=null,lj=-1;
 for(const x of M){const j=x.l.findIndex(l=>l.id===h);if(j>=0){lm=x;lj=j}}
 if(m)html=mod(m);else if(lm)html=lesson(lm,lj);else if(tm)html=test(tm);else if(h==="final")html=final();else if(h==="favoritos")html=favs();else if(h==="glosario")html=glos();else if(h==="bibliografia")html=bib();else if(h==="ayuda")html=help();else if(h==="titulo")html=titulo();else html=home();
 $("main").innerHTML=html;side(h);$("side").classList.remove("open");$("menuBtn").setAttribute("aria-expanded","false");
 translateView();
}

async function pdf(name,btn){
 btn.disabled=true;
 try{let b;const label=name==="curso-completo"?T("curso completo"):name==="glosario"?T("glosario"):T("módulo")+" "+name.slice(1);
  if(LANG==="es"){const r=await fetch("pdf/"+name+".pdf");if(!r.ok)throw 0;b=await r.blob()}else{toast("Generando el documento…");b=await buildPDF(name)}
  const fn="Campus IA Pharma - "+label+(LANG==="es"?"":" ("+LANG.toUpperCase()+")")+".pdf";
  const dl=window.claude?.use?await window.claude.use("downloads"):null;
  if(dl){await dl.save({filename:fn,data:b});toast("Documento descargado.")}else{const u=URL.createObjectURL(b),l=document.createElement("a");l.href=u;l.download=fn;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}}
 catch(e){if(e&&e.code==="declined")toast("Descarga cancelada.");else toast("No se pudo descargar el PDF. Inténtalo de nuevo.")}
 finally{btn.disabled=false}}


const LANGS=[["es","ES"],["en","EN"],["ca","CA"],["pt","PT"],["it","IT"],["de","DE"]];
const LNAME={es:"Spanish",en:"English",ca:"Catalan",pt:"Portuguese (Portugal)",it:"Italian",de:"German"};
const LLOC={es:"es-ES",en:"en-GB",ca:"ca-ES",pt:"pt-PT",it:"it-IT",de:"de-DE"};
const LHUM={es:"español",en:"inglés",ca:"catalán",pt:"portugués",it:"italiano",de:"alemán"};
let LANG="es",TR={},trTok=0,sampleFn,NOSAVE=false,DB=null,PREP=null;
const INL=new Set(["B","STRONG","EM","I","SPAN","A","CODE","SMALL","BR"]);
const NUMRE=/(?<!⟦)(?<!⟦\/)(?<![\d{])\d+(?:[.,]\d+)*/g;
function nkey(s){const nums=[];const k=s.replace(NUMRE,m=>{nums.push(m);return "{"+(nums.length-1)+"}"});return {k,nums}}
function unkey(t,nums){return t.replace(/\{(\d+)\}/g,(m,i)=>nums[+i]??m)}
function T(s){if(LANG==="es"||!s)return s;const {k,nums}=nkey(s);return TR[k]?unkey(TR[k],nums):s}
const trKey=l=>"campus-tr2-"+l;
function loadTR(l){try{TR=JSON.parse(localStorage.getItem(trKey(l))||"{}")}catch(e){TR={}}}
function saveTR(l=LANG,d=TR){try{localStorage.setItem(trKey(l),JSON.stringify(d))}catch(e){}}
const isReady=l=>{try{return l==="es"||localStorage.getItem("campus-tr2-ready-"+l)==="1"}catch(e){return false}};
function skip(el){return el.closest(".notranslate,script,style,svg,select,textarea")}
function collect(root){
 const units=[];
 const walk=el=>{
  if(skip(el)||el.tagName==="INPUT")return;
  const kids=[...el.childNodes],hasText=kids.some(n=>n.nodeType===3&&n.textContent.trim());
  const allInline=kids.every(n=>n.nodeType===3||(n.nodeType===1&&INL.has(n.tagName)&&![...n.children].some(c=>!INL.has(c.tagName)||c.children.length)));
  if(hasText&&allInline){let s="",k=0;const parts=[];
   for(const n of kids){if(n.nodeType===3)s+=n.textContent;else if(n.tagName==="BR")s+="\n";else{k++;parts[k]=n;s+="⟦"+k+"⟧"+n.textContent+"⟦/"+k+"⟧"}}
   if(/[A-Za-zÀ-ÿ]/.test(s))units.push({el,src:s.trim(),parts});return}
  for(const n of kids){if(n.nodeType===1)walk(n);else if(n.nodeType===3&&n.textContent.trim()&&/[A-Za-zÀ-ÿ]/.test(n.textContent))units.push({node:n,src:n.textContent.trim()})}
 };
 walk(root);
 for(const el of [root,...root.querySelectorAll("[placeholder],[aria-label],[title]")])for(const at of ["placeholder","aria-label","title"]){const v=el.getAttribute&&el.getAttribute(at);if(v&&v.trim()&&!el.closest(".notranslate"))units.push({el,attr:at,src:v.trim()})}
 return units}
function apply(u,t){
 if(u.attr){u.el.setAttribute(u.attr,t);return}
 if(u.node){const m=u.node.textContent.match(/^(\s*)[\s\S]*?(\s*)$/);u.node.textContent=m[1]+t.trim()+m[2];return}
 const frag=document.createDocumentFragment(),re=/⟦(\d+)⟧([\s\S]*?)⟦\/\1⟧/g;let last=0,mm;
 const txt=s=>s.split("\n").forEach((p,i)=>{if(i)frag.appendChild(document.createElement("br"));if(p)frag.appendChild(document.createTextNode(p))});
 while((mm=re.exec(t))){txt(t.slice(last,mm.index));const o=u.parts[+mm[1]];if(o){const c=o.cloneNode(false);c.textContent=mm[2];frag.appendChild(c)}else txt(mm[2]);last=re.lastIndex}
 txt(t.slice(last).replace(/⟦\/?\d+⟧/g,""));u.el.replaceChildren(frag)}
function trUnits(units){const miss=[];for(const u of units){const {k,nums}=nkey(u.src);if(TR[k])apply(u,unkey(TR[k],nums));else miss.push(u)}return miss}
async function getSample(){if(sampleFn===undefined)sampleFn=window.claude?.use?await window.claude.use("sample"):null;return sampleFn}
async function trBatch(l,keys){
 const s=await getSample();if(!s)throw {code:"not_granted"};
 const out=await s.json("Translate each string of the JSON array below from Spanish into "+LNAME[l]+". The strings come from an e-learning platform about artificial intelligence in the pharmaceutical industry (interface labels, lessons, test questions, glossary). Rules: professional, natural wording; keep placeholders such as {0} and {1} exactly; keep markers such as ⟦1⟧ and ⟦/1⟧ around the corresponding translated words; keep line breaks, URLs, product names and standard acronyms (EMA, FDA, GMP, ICH, CDISC, SDTM, OMOP, MedDRA...), using the target language's usual acronym where one exists (for example RGPD becomes GDPR in English); keep the names Campus IA Pharma and NexoraX. Reply with only a JSON array of "+keys.length+" strings, same order.\n\n"+JSON.stringify(keys),{modelTier:"quick",cache:{gcTime:86400000}});
 return Array.isArray(out)?out:[]}
function busy(on,txt){const b=$("trBusy");if(b){b.hidden=!on;if(txt)b.textContent=txt}}
async function translateView(){
 if(LANG==="es")return;const tok=++trTok;
 const roots=[$("main"),$("side"),$("tabs"),document.querySelector(".foot"),document.querySelector(".brand")].filter(Boolean);
 const miss=trUnits(roots.flatMap(collect));
 if(!miss.length||PREP)return;
 if(!(await getSample())){gtFallback(LANG);return}
 const keys=[...new Set(miss.map(u=>nkey(u.src).k))].slice(0,120);busy(true,T("Traduciendo…"));
 try{for(let i=0;i<keys.length;i+=45){if(tok!==trTok)return;const b=keys.slice(i,i+45),o=await trBatch(LANG,b);b.forEach((k,j)=>{if(typeof o[j]==="string"&&o[j].trim())TR[k]=o[j]});saveTR();if(tok!==trTok)return;trUnits(miss)}}
 catch(e){if(e&&(e.code==="not_granted"||e.code==="sampling_disabled")){toast("La traducción automática no está disponible.");setLang("es")}}
 finally{if(tok===trTok)busy(false)}}
function gtFallback(l){
 if(window.claude)return;document.cookie="googtrans=/es/"+l+";path=/";
 if(!window.__gt){window.__gt=1;const d=document.createElement("div");d.id="gt_el";d.hidden=true;document.body.appendChild(d);
  window.gtInit=()=>{try{new google.translate.TranslateElement({pageLanguage:"es",autoDisplay:false},"gt_el")}catch(e){}};
  const s=document.createElement("script");s.src="https://translate.google.com/translate_a/element.js?cb=gtInit";document.body.appendChild(s)}}

/* Recogida de todos los textos de la plataforma */
const EXTRA=["Guardado","Cambiar a modo claro","Cambiar a modo oscuro","Mostrar el menú lateral","Ocultar el menú lateral","por haber completado el Programa Avanzado en IA para la Industria Farmacéutica, con 10 módulos y 55 lecciones superados, tests aprobados con una nota media del 100 % y una dedicación estimada de 105 horas de estudio.","CERTIFICADO DE FINALIZACIÓN","Se otorga a","Temas tratados","Fecha de finalización","Horas de estudio","Nota media","Reconocimiento de formación de carácter personal, sin validez académica oficial. © 2026 NexoraX Campus IA Pharma. Todos los derechos reservados.","Certificado Campus IA Pharma","Contenido","Glosario","Bibliografía y fuentes oficiales","Comprueba siempre la versión vigente de cada documento.","Módulo","Edición diciembre de 2026 · Material formativo de uso personal","Programa Avanzado en IA para la Industria Farmacéutica","Curso completo: diez módulos de formación, glosario y bibliografía oficial.","Glosario de términos","Términos y siglas de la inteligencia artificial en la industria farmacéutica.","© 2026 NexoraX Campus IA Pharma. Todos los derechos reservados.","curso completo","glosario","módulo","Documento descargado.","Certificado descargado.","Descarga cancelada.","No se pudo descargar el PDF. Inténtalo de nuevo.","No se pudo generar el PDF. Inténtalo de nuevo.","Escribe tu nombre antes de descargar.","Añadido a favoritos","Quitado de favoritos","Traduciendo…","Generando el documento…","Tu nombre","La descarga no está disponible en esta vista."];
function allKeys(){
 const savedS=S,savedCur=cur,savedGq=gq,keys=new Set(),add=h=>{const d=document.createElement("div");d.innerHTML=h;collect(d).forEach(u=>keys.add(nkey(u.src).k))};
 NOSAVE=true;
 try{
  const full={read:{},tests:{},tasks:{},fav:{},name:"",doneAt:"",doneISO:"2026-12-18"};M.forEach(m=>{m.l.forEach(l=>{full.read[l.id]=true;full.fav[l.id]=true});full.tests[m.id]={best:100,passed:true}});FINAL.forEach((_,i)=>full.tasks[i]=true);
  S=full;gq="";
  [home(),favs(),glos(),bib(),help(),final(),titulo()].forEach(add);
  M.forEach(m=>{add(mod(m));m.l.forEach((_,j)=>add(lesson(m,j)));const B=bank(m);
   for(const mode of [0,1,2]){cur={m:m.id,qs:B.map((_,qi)=>({qi,ord:[0,1,2,3]})),ans:{},done:mode>0};if(mode)B.forEach((q,qi)=>cur.ans[qi]=mode===1?q.a:(q.a+1)%4);add(test(m))}});
  side("inicio");add($("side").innerHTML);side(M[3].l[0].id);add($("side").innerHTML);
  S={read:{},tests:{},tasks:{},fav:{}};cur=null;
  [home(),favs(),mod(M[2]),lesson(M[0],1),test(M[0]),titulo()].forEach(add);side(M[0].id);add($("side").innerHTML);
  [$("tabs"),document.querySelector(".foot"),document.querySelector(".brand")].forEach(e=>e&&add(e.outerHTML));
  EXTRA.forEach(s=>keys.add(nkey(s).k));
 }finally{S=savedS;cur=savedCur;gq=savedGq;NOSAVE=false}
 return [...keys]}

/* Guardado de traducciones en la cuenta */
async function dbSave(l,dict){if(!DB)return;try{const s=JSON.stringify(dict),n=Math.ceil(s.length/150000);for(let i=0;i<n;i++)await DB.doc("progreso/tr-"+l+"-"+i).set({s:s.slice(i*150000,(i+1)*150000)});await DB.doc("progreso/tr-"+l).set({n,at:new Date().toISOString()})}catch(e){}}
async function dbLoad(l){if(!DB)return null;try{const m=await DB.doc("progreso/tr-"+l).get();if(!m.exists)return null;const {n}=m.data();let s="";for(let i=0;i<n;i++){const c=await DB.doc("progreso/tr-"+l+"-"+i).get();if(!c.exists)return null;s+=c.data().s}return JSON.parse(s)}catch(e){return null}}

/* Preparación de un idioma completo */
function prepBox(l){
 const d=document.createElement("div");d.className="prep notranslate";d.id="prep";d.setAttribute("role","dialog");d.setAttribute("aria-label","Preparar idioma");
 d.innerHTML=`<strong>Preparar el curso en ${LHUM[l]}</strong><p class="note">Claude traducirá una sola vez todo el contenido: lecciones, tests, glosario, ayuda, trabajo final, certificado y documentos. Tarda unos minutos. Después, el cambio de idioma será instantáneo en todos tus dispositivos.</p><div class="bar"><i id="prepBar"></i></div><p class="note" id="prepTxt">Listo para empezar.</p><div class="row" style="margin-top:8px"><button class="btn" id="prepGo">Preparar ahora</button><button class="btn alt" id="prepNo">Cancelar</button></div>`;
 document.body.appendChild(d);$("prepNo").onclick=()=>{if(PREP)PREP.stop=true;d.remove();PREP=null;const sel=$("lang");if(sel)sel.value=LANG};$("prepGo").onclick=()=>prepare(l)}
async function prepare(l){
 const go=$("prepGo");if(go)go.disabled=true;
 if(!(await getSample())){$("prepTxt").textContent="La traducción con Claude no está disponible aquí.";return}
 PREP={stop:false};let dict={};try{dict=JSON.parse(localStorage.getItem(trKey(l))||"{}")}catch(e){}
 const keys=allKeys().filter(k=>!dict[k]),total=keys.length,batches=[];let cur=[],len=0;
 for(const k of keys){if(cur.length&&(len+k.length>5000||cur.length>=45)){batches.push(cur);cur=[];len=0}cur.push(k);len+=k.length}if(cur.length)batches.push(cur);
 let done=0,fail=0,i=0;const upd=()=>{const p=total?Math.round(done/total*100):100;$("prepBar")&&($("prepBar").style.width=p+"%");$("prepTxt")&&($("prepTxt").textContent=`Traduciendo… ${p} % (${done} de ${total} textos)`)};upd();
 const worker=async()=>{while(i<batches.length&&!PREP?.stop){const b=batches[i++];try{const o=await trBatch(l,b);b.forEach((k,j)=>{if(typeof o[j]==="string"&&o[j].trim())dict[k]=o[j]})}catch(e){if(e&&(e.code==="not_granted"||e.code==="sampling_disabled"||e.code==="rate_limited")){PREP.stop=true;PREP.err=e.code}else fail++}done+=b.length;upd();if(done%450<45)saveTR(l,dict)}};
 await Promise.all([worker(),worker(),worker()]);
 saveTR(l,dict);
 if(PREP?.err){$("prepTxt").textContent=PREP.err==="rate_limited"?"Se ha alcanzado el límite de uso. Lo ya traducido se ha guardado: vuelve a pulsar Preparar más tarde para continuar.":"No se ha podido usar Claude para traducir.";if(go)go.disabled=false;PREP=null;return}
 if(PREP?.stop){PREP=null;return}
 try{localStorage.setItem("campus-tr2-ready-"+l,"1")}catch(e){}
 $("prepTxt").textContent="Guardando en tu cuenta…";await dbSave(l,dict);
 PREP=null;$("prep")?.remove();setLang(l);toast(fail?T("Idioma preparado. Algunos textos se traducirán al abrirlos."):T("Idioma preparado."))}
async function setLang(l){
 if(l!=="es"&&!isReady(l)){
  const fromDb=await dbLoad(l);
  if(fromDb){saveTR(l,fromDb);try{localStorage.setItem("campus-tr2-ready-"+l,"1")}catch(e){}}
  else if(window.claude){prepBox(l);return}
 }
 LANG=l;S.lang=l;save();loadTR(l);document.documentElement.lang=l;const sel=$("lang");if(sel)sel.value=l;
 if(l==="es"){document.cookie="googtrans=;path=/;max-age=0";if(window.__gt&&!window.claude){location.reload();return}}
 else if(!window.claude)gtFallback(l);
 const tb=$("tabs");if(tb&&tb.dataset.orig)tb.innerHTML=tb.dataset.orig;const br=document.querySelector(".brand");if(br&&br.dataset.orig)br.innerHTML=br.dataset.orig;const ft=document.querySelector(".foot");if(ft&&ft.dataset.orig)ft.innerHTML=ft.dataset.orig;render()}

/* Documentos PDF en el idioma elegido */
async function loadJsPDF(){if(!window.jspdf)await new Promise((ok,ko)=>{const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";s.onload=ok;s.onerror=ko;document.head.appendChild(s)});return window.jspdf.jsPDF}
async function logoData(){return fetch("logo-full.png").then(r=>r.blob()).then(b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)}))}
function trHTML(html){const d=document.createElement("div");d.innerHTML=html;if(LANG!=="es")trUnits(collect(d));return d}
async function buildPDF(name){
 const jsPDF=await loadJsPDF(),logo=await logoData(),d=new jsPDF({unit:"mm",format:"a4"}),W=210,H=297,L=20,R=190,BOT=275;let y=0;
 const np=()=>{d.addPage();y=24};const jt=(ln,x,yy,w,last)=>{const ws=ln.trim().split(" ");if(last||ws.length<2){d.text(ln.trim(),x,yy);return}const tw=ws.reduce((a,v)=>a+d.getTextWidth(v),0),g=(w-tw)/(ws.length-1);if(g>w*.08){d.text(ln.trim(),x,yy);return}let cx=x;for(const v of ws){d.text(v,cx,yy);cx+=d.getTextWidth(v)+g}};const need=h=>{if(y+h>BOT)np()};
 const para=(txt,size=10.5,style="normal",color=[30,30,30],gap=2.2)=>{d.setFont("helvetica",style);d.setFontSize(size);d.setTextColor(...color);const lines=d.splitTextToSize(txt.replace(/\s+/g," ").trim(),R-L);const lh=size*.42;lines.forEach((ln,i)=>{need(lh);if(size<=11&&style!=="bold")jt(ln,L,y,R-L,i===lines.length-1);else d.text(ln,L,y);y+=lh});y+=gap};
 const cover=(title,sub)=>{d.setFillColor(0,0,0);d.rect(0,0,W,H,"F");d.addImage(logo,"PNG",L,30,60,55);d.setTextColor(214,220,220);d.setFont("helvetica","bold");d.setFontSize(26);const tl=d.splitTextToSize(title.toUpperCase(),R-L);let yy=210-tl.length*10;d.text(tl,L,yy);yy+=tl.length*10;d.setDrawColor(255,49,49);d.setLineWidth(1.6);d.line(L,yy,L+70,yy);yy+=10;d.setFont("helvetica","normal");d.setFontSize(12);d.text(d.splitTextToSize(sub,R-L),L,yy);d.setFontSize(9);d.setTextColor(255,49,49);d.text(T("Edición diciembre de 2026 · Material formativo de uso personal"),L,280)};
 const lessonBody=l=>{const dv=trHTML(body(l));for(const el of dv.children){const t=el.textContent;if(!t.trim())continue;if(el.classList.contains("fig")){const cap=el.querySelector(".fig-cap")?.textContent||"",items=el.querySelector(".hb")?[...el.querySelectorAll(".hb-t,.hb .hl")].map(x=>x.classList.contains("hl")?x.textContent.trim()+": "+x.nextElementSibling.textContent.trim():x.textContent.trim().toUpperCase()):[...el.querySelectorAll(".st,.pyr>div,.pyd,.chips span,.br,.q22 div,td,.rm span")].map(x=>x.querySelector(".vtip")?[...x.childNodes].filter(n=>!n.classList||!n.classList.contains("vch")).map(n=>n.textContent).join("").trim()+" "+[...x.querySelectorAll(".vtip")].map(v=>v.firstChild.textContent.trim()+": "+v.querySelector(".tipt").textContent.trim()).join(" · "):x.textContent.trim()).filter(Boolean);para(cap,9.5,"bold",[200,25,25],1);para(items.join("  ›  "),9.5,"normal",[60,60,60],4);continue}if(el.tagName==="H3"){need(14);y+=2;para(t,12.5,"bold",[200,25,25],1.5)}else if(el.classList.contains("ej")){const lines=d.splitTextToSize(t.replace(/\s+/g," ").trim(),R-L-8);const h=lines.length*4.4+6;need(Math.min(h,40));d.setFillColor(244,241,241);d.rect(L,y-4,R-L,Math.min(h,BOT-y+4),"F");d.setFillColor(255,49,49);d.rect(L,y-4,1.4,Math.min(h,BOT-y+4),"F");d.setFont("helvetica","normal");d.setFontSize(10);d.setTextColor(30,30,30);lines.forEach((ln,i)=>{need(4.4);jt(ln,L+5,y,R-L-8,i===lines.length-1);y+=4.4});y+=4}else para(t)}};
 const module=m=>{np();d.setFont("helvetica","normal");d.setFontSize(10);d.setTextColor(120,120,120);d.text(T("Módulo")+" "+mi(m),L,y);y+=10;d.setFont("helvetica","bold");d.setFontSize(22);d.setTextColor(20,20,20);const tl=d.splitTextToSize(T(m.t),R-L);d.text(tl,L,y);y+=tl.length*9;d.setDrawColor(255,49,49);d.setLineWidth(1.2);d.line(L,y,R,y);y+=8;para(T(m.d),11,"normal",[70,70,70],6);
  m.l.forEach((l,j)=>{if(j>0){np()}else y+=4;d.setFont("helvetica","bold");d.setFontSize(16);d.setTextColor(20,20,20);const lt=d.splitTextToSize(mi(m)+"."+(j+1)+" "+T(l.t),R-L);need(lt.length*7+4);d.text(lt,L,y);y+=lt.length*7+3;lessonBody(l)})};
 const toc=items=>{np();d.setFont("helvetica","bold");d.setFontSize(20);d.setTextColor(20,20,20);d.text(T("Contenido"),L,y);y+=12;items.forEach(t=>para(t,11,"normal",[40,40,40],1.5))};
 const glossary=(title)=>{np();d.setFont("helvetica","bold");d.setFontSize(20);d.setTextColor(20,20,20);d.text(title,L,y);y+=12;GLOS.forEach(g=>{const raw="⟦1⟧"+g[0]+"⟦/1⟧. "+g[1],tt=T(raw),mm=tt.match(/⟦1⟧([\s\S]*?)⟦\/1⟧\.?\s*([\s\S]*)/),term=mm?mm[1]:g[0],def=mm?mm[2]:g[1];d.setFontSize(10);const lines=d.splitTextToSize(term+". "+def,R-L);need(lines.length*4.4+2);d.setFont("helvetica","bold");d.setTextColor(20,20,20);d.text(term+".",L,y);const tw=d.getTextWidth(term+". ");d.setFont("helvetica","normal");d.setTextColor(40,40,40);const first=d.splitTextToSize(def,R-L-tw),rem=def.slice((first[0]||"").length).trim();jt(first[0]||"",L+tw,y,R-L-tw,!rem);y+=4.4;const rest=rem?d.splitTextToSize(rem,R-L):[];rest.forEach((ln,i)=>{if(!ln)return;need(4.4);jt(ln,L,y,R-L,i===rest.length-1);y+=4.4});if(g[2]){need(4.2);d.setFontSize(8.5);d.setTextColor(200,25,25);d.textWithLink(g[2],L,y,{url:g[2]});y+=4.2}y+=2})};
 const biblio=()=>{np();d.setFont("helvetica","bold");d.setFontSize(20);d.setTextColor(20,20,20);d.text(T("Bibliografía y fuentes oficiales"),L,y);y+=10;para(T("Comprueba siempre la versión vigente de cada documento."),10,"italic",[90,90,90],4);BIB.forEach(([s,items])=>{need(12);para(T(s),12.5,"bold",[200,25,25],1.5);items.forEach(([t,u,ds])=>{para(T(t),10.5,"bold",[20,20,20],0.5);para(T(ds),10,"normal",[60,60,60],0.5);para(u,9,"normal",[200,25,25],2.5)})})};
 if(name==="glosario"){cover(T("Glosario de términos"),T("Términos y siglas de la inteligencia artificial en la industria farmacéutica."));glossary(T("Glosario"))}
 else if(name==="curso-completo"){cover(T("Programa Avanzado en IA para la Industria Farmacéutica"),T("Curso completo: diez módulos de formación, glosario y bibliografía oficial."));toc(M.map(m=>mi(m)+". "+T(m.t)).concat([T("Glosario"),T("Bibliografía y fuentes oficiales")]));M.forEach(module);glossary(T("Glosario"));biblio()}
 else{const m=M.find(x=>x.id===name);cover(T("Módulo")+" "+mi(m)+". "+T(m.t),T(m.d));toc(m.l.map((l,j)=>mi(m)+"."+(j+1)+" "+T(l.t)));module(m)}
 const n=d.getNumberOfPages(),foot=T("© 2026 NexoraX Campus IA Pharma. Todos los derechos reservados.");for(let p=2;p<=n;p++){d.setPage(p);d.setFont("helvetica","normal");d.setFontSize(8);d.setTextColor(130,130,130);d.text(foot+"  ·  "+p+" / "+n,W/2,289,{align:"center"})}
 return d.output("blob")}

addEventListener("hashchange",()=>{render();scrollTo(0,0)});
{const tg=$("sideTg"),w=document.querySelector(".wrap"),setSb=c=>{w.classList.toggle("nosb",c);tg.setAttribute("aria-pressed",c);const lb=c?"Mostrar el menú lateral":"Ocultar el menú lateral";tg.setAttribute("aria-label",T(lb));tg.title=T(lb);try{localStorage.setItem("campus-sb",c?"1":"0")}catch(e){}};let c0=false;try{c0=localStorage.getItem("campus-sb")==="1"}catch(e){}setSb(c0);tg.addEventListener("click",()=>setSb(!w.classList.contains("nosb")))}
{const th=$("thTg"),apply=l=>{const r=document.documentElement;if(l)r.dataset.theme="light";else delete r.dataset.theme;const lb=l?"Cambiar a modo oscuro":"Cambiar a modo claro";th.setAttribute("aria-label",T(lb));th.title=T(lb);th.setAttribute("aria-pressed",l);try{localStorage.setItem("campus-theme",l?"light":"dark")}catch(e){}};apply(document.documentElement.dataset.theme==="light");th.addEventListener("click",()=>apply(document.documentElement.dataset.theme!=="light"))}
$("menuBtn").addEventListener("click",()=>{const o=$("side").classList.toggle("open");$("menuBtn").setAttribute("aria-expanded",o)});
$("main").addEventListener("click",e=>{
 const f=e.target.closest("[data-fav]");if(f){const k=f.dataset.fav;if(S.fav[k])delete S.fav[k];else S.fav[k]=true;save();
  if((location.hash||"").slice(1)==="favoritos")render();else{f.classList.toggle("on",!!S.fav[k]);f.setAttribute("aria-pressed",!!S.fav[k]);f.setAttribute("aria-label",S.fav[k]?"Quitar de favoritos":"Añadir a favoritos")}
  toast(S.fav[k]?"Añadido a favoritos":"Quitado de favoritos");return}
 const py=e.target.closest("[data-py]");if(py){const fg=py.closest(".fig"),i=py.dataset.py,was=py.classList.contains("on");fg.querySelectorAll("[data-py]").forEach(x=>{x.classList.remove("on");x.setAttribute("aria-expanded","false")});fg.querySelectorAll(".pyd").forEach(x=>x.classList.toggle("on",!was&&x.dataset.pyd===i));fg.querySelector(".pyp").classList.toggle("sel",!was);if(!was){py.classList.add("on");py.setAttribute("aria-expanded","true")}return}
 if(e.target.closest("#certPdf")){certPdf(e.target.closest("#certPdf"));return}
 const p=e.target.closest("[data-pdf]");if(p){pdf(p.dataset.pdf,p);return}
 const b=e.target.closest("#mark");if(b){const id=b.dataset.id;if(S.read[id]){delete S.read[id];save();render();return}S.read[id]=true;save();
  for(const m of M){const j=m.l.findIndex(l=>l.id===id);if(j>=0){location.hash=m.l[j+1]?m.l[j+1].id:m.id+"-test";return}}return}
 if(e.target.closest("#retry")){const m=M.find(x=>x.id===cur.m);newTest(m);$("main").innerHTML=test(m);scrollTo(0,0);translateView()}
});
$("main").addEventListener("input",e=>{if(e.target.id==="gsearch"){gq=e.target.value;$("glist").innerHTML=glist();translateView()}if(e.target.dataset&&e.target.dataset.note){S.notes=S.notes||{};const v=e.target.value;if(v.trim())S.notes[e.target.dataset.note]=v;else delete S.notes[e.target.dataset.note];save();const st=$("noteSt");if(st){st.textContent=T("Guardado");clearTimeout(st._t);st._t=setTimeout(()=>st.textContent="",1500)}}if(e.target.id==="certName"){S.name=e.target.value;$("certNameOut").textContent=S.name.trim()||T("Tu nombre");save()}});
$("main").addEventListener("change",e=>{
 const t=e.target;
 if(t.name&&t.name[0]==="q"&&cur){cur.ans[+t.name.slice(1)]=+t.value;const c=$("cnt");if(c)c.textContent=Object.keys(cur.ans).length+"/"+N+" respondidas"}
 if(t.dataset.i!==undefined&&t.type==="checkbox"){if(t.checked)S.tasks[t.dataset.i]=true;else delete S.tasks[t.dataset.i];save();side("final")}
});
$("main").addEventListener("submit",e=>{
 e.preventDefault();if(!cur)return;const m=M.find(x=>x.id===cur.m),B=bank(m);
 const miss=N-Object.keys(cur.ans).length;
 if(miss>0){const c=$("cnt");if(c)c.textContent=`Te faltan ${miss} preguntas por responder`;return}
 cur.done=true;const ok=cur.qs.filter(x=>cur.ans[x.qi]===B[x.qi].a).length,p=Math.round(ok/N*100),prev=S.tests[m.id];
 S.tests[m.id]={best:Math.max(p,prev?.best||0),passed:(prev?.passed)||p>=PASS,last:p,at:new Date().toLocaleDateString("es-ES"),set:cur.qs.map(x=>x.qi)};save();
 $("main").innerHTML=test(m);side(m.id+"-test");scrollTo(0,0);translateView();
});

const H=window.claude?.hot;
H?.snapshot?.(()=>({cur}));
loadLocal();
{const tb=$("tabs");if(tb)tb.dataset.orig=tb.innerHTML;const br=document.querySelector(".brand");if(br)br.dataset.orig=br.innerHTML;const ft=document.querySelector(".foot");if(ft)ft.dataset.orig=ft.innerHTML;const sel=$("lang");if(sel){sel.innerHTML=LANGS.map(([c,n])=>`<option value="${c}">${n}</option>`).join("");sel.addEventListener("change",()=>setLang(sel.value))}LANG=S.lang&&isReady(S.lang)?S.lang:(window.claude?"es":(S.lang||"es"));loadTR(LANG);document.documentElement.lang=LANG;if(sel)sel.value=LANG;if(LANG!=="es"&&!window.claude)gtFallback(LANG)}
const boot=d=>{if(d&&d.cur)cur=d.cur;render()};
if(H?.ready)H.ready(boot);else boot(window.claude?.hot?.data??{});

(async()=>{try{
 const use=window.claude?.use;if(!use)return;const db=await use("db");if(!db)return;DB=db;
 ref=db.doc("progreso/yolanda");
 const snap=await ref.get();
 if(snap.exists){merge(snap.data());try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(!cur||!Object.keys(cur.ans||{}).length)render();else side((location.hash||"#inicio").slice(1))}
 else if(Object.keys(S.read).length||Object.keys(S.tests).length||Object.keys(S.fav).length){ref.set(JSON.parse(JSON.stringify(S))).catch(()=>{})}
}catch(e){}})();
}
