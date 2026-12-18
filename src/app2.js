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
const body=l=>l.b+(X[l.id]||"");
const mi=m=>M.indexOf(m);
const passed=m=>!!S.tests[m.id]?.passed;
const modOpen=m=>mi(m)===0||passed(M[mi(m)-1]);
const lesOpen=(m,j)=>modOpen(m)&&(j===0||!!S.read[m.l[j-1].id]);
const testOpen=m=>modOpen(m)&&m.l.every(l=>S.read[l.id]);
const modPct=m=>Math.round((m.l.filter(l=>S.read[l.id]).length+(passed(m)?1:0))/(m.l.length+1)*100);
const totPct=()=>{let n=0,d=0;for(const m of M){n+=m.l.length+1;d+=m.l.filter(l=>S.read[l.id]).length+(passed(m)?1:0)}return Math.round(d/n*100)};
const words=l=>body(l).replace(/<[^>]+>/g," ").split(/\s+/).filter(Boolean).length;
const mins=l=>Math.max(5,Math.round(words(l)/180));

function loadLocal(){try{const v=JSON.parse(localStorage.getItem(KEY)||"null");if(v)S={...S,...v}}catch(e){}S.fav=S.fav||{}}
function merge(o){if(!o)return;S.read={...(o.read||{}),...S.read};S.tasks={...(o.tasks||{}),...S.tasks};S.fav={...(o.fav||{}),...S.fav};for(const k in o.tests||{}){const a=o.tests[k],b=S.tests[k];if(!b||(a.best||0)>(b.best||0))S.tests[k]={...a,set:b?.set||a.set}}if(!S.last)S.last=o.last||""}
let tmr=null;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(tmr);tmr=setTimeout(()=>{if(ref)ref.set(JSON.parse(JSON.stringify(S))).catch(()=>{})},600)}
function toast(t){const d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),3500)}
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
  return `<a class="mod ${h===m.id?"on":""} ${mo?"":"lk"}" href="#${m.id}">${ck(m)}<span>${mi(m)}. ${esc(m.t)}</span></a>`+(open?m.l.map((l,j)=>{const op=lesOpen(m,j);return `<a class="sub ${h===l.id?"on":""} ${op?"":"lk"}" href="#${l.id}"><span class="ck ${S.read[l.id]?"y":op?"":"l"}">${S.read[l.id]?"✓":op?"":"🔒"}</span><span>${esc(l.t)}</span></a>`}).join("")+`<a class="sub ${h===m.id+"-test"?"on":""} ${testOpen(m)?"":"lk"}" href="#${m.id}-test"><span class="ck ${passed(m)?"y":testOpen(m)?"":"l"}">${passed(m)?"✓":testOpen(m)?"":"🔒"}</span><span>Test del módulo</span></a>`:"")}).join("")+`<a class="mod ${h==="final"?"on":""}" href="#final"><span class="ck ${FINAL.every((_,i)=>S.tasks[i])?"y":""}">${FINAL.every((_,i)=>S.tasks[i])?"✓":""}</span><span>Trabajo final</span></a>`;
 const p=totPct();$("gbar").style.width=p+"%";$("gtxt").textContent=p+"% completado";
 document.querySelectorAll("#tabs a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+h));
}

function nextStep(){for(const m of M){if(!modOpen(m))break;for(let j=0;j<m.l.length;j++)if(!S.read[m.l[j].id])return {h:m.l[j].id,t:m.l[j].t};if(!passed(m))return {h:m.id+"-test",t:"Test: "+m.t}}return {h:"final",t:"Trabajo final"}}

function home(){
 const nx=nextStep(),nl=allL().length,favs=Object.keys(S.fav).length;
 const brush='<svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path d="M4 26 C60 12,140 8,296 14 M20 34 C90 22,180 20,288 24" fill="none" stroke="#ff3131" stroke-width="7" stroke-linecap="round"/></svg>';
 const tl=M.map(m=>`<span>${esc(m.t)}</span>`).join("");
 return `<section class="hero"><img src="logo-full.png" alt="Campus IA Pharma" style="width:min(210px,50vw);height:auto;display:block;margin:0 auto 18px"><h1>Todo el <span class="u">máster${brush}</span>.</h1><p class="lead">Tu campus personal para dominar la inteligencia artificial aplicada a la industria farmacéutica, aunque no vengas del sector.</p><p><a class="btn" href="#${nx.h}">${totPct()?"Continuar":"Empezar"}</a></p><p class="note">Siguiente: ${esc(nx.t)}</p>
 <div class="pills"><span>${M.length} módulos</span><span>${nl} lecciones</span><span>Tests de ${N} preguntas</span><span>Documentos en PDF</span><span>A tu ritmo</span></div></section>
 <div class="band" aria-hidden="true"><div>${tl}${tl}</div></div>
 <div class="row" style="margin:0 0 22px;justify-content:flex-start;gap:18px">${ring(totPct())}<div><strong>${M.filter(passed).length} de ${M.length} módulos aprobados</strong><br><span class="note">${Object.keys(S.read).length} lecciones leídas · ${favs} favoritos</span><br><button class="btn alt" data-pdf="curso-completo" style="margin-top:8px">Descargar el curso completo (PDF)</button></div></div>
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
 return `<h2>Mis <em>favoritos</em></h2><p class="note">Pulsa el corazón en cualquier lección para guardarla aquí y consultarlo rápido.</p>
 ${ls.length||gs.length?"":`<div class="lock"><span style="font-size:28px;color:var(--mg)">♥</span><div>Todavía no tienes favoritos. Abre una lección y pulsa el corazón.</div></div>`}
 ${ls.length?`<h3>Lecciones</h3><div class="list">${ls.map(({l,m})=>`<div class="it"><a href="#${l.id}" style="flex:1;border:0;padding:0;background:none"><span><small class="note">Módulo ${mi(m)} · ${esc(m.t)}</small><br>${esc(l.t)}</span></a>${favBtn(l.id,1)}</div>`).join("")}</div>`:""}
 ${gs.length?`<h3>Términos del glosario</h3><div class="gl">${gs.map(g=>`<div class="g"><dl><dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd></dl>${favBtn("g:"+g[0],1)}</div>`).join("")}</div>`:""}`}

function glos(){return `<h2>Glosario <em>de términos</em></h2><p class="note">${GLOS.length} términos del curso, ordenados alfabéticamente. Escribe para filtrar.</p><p><button class="btn alt" data-pdf="glosario">Descargar el glosario (PDF)</button></p><input class="search" id="gsearch" type="search" placeholder="Buscar término o definición…" aria-label="Buscar en el glosario" value="${esc(gq)}"><div class="gplain" id="glist">${glist()}</div>`}
function glist(){const q=gq.trim().toLowerCase(),r=GLOS.filter(g=>!q||(g[0]+" "+g[1]).toLowerCase().includes(q));return r.length?r.map(g=>`<p class="gt"><b>${esc(g[0])}</b>. ${esc(g[1])}</p>`).join(""):`<p class="note">No hay términos que coincidan.</p>`}

function bib(){return `<div class="bib"><h2>Bibliografía <em>y fuentes oficiales</em></h2><p class="note">Fuentes de las que procede la información del curso, priorizando las oficiales (agencias, legislación y organismos de normalización). Los enlaces se abren fuera de la plataforma. Comprueba siempre la versión vigente de cada documento.</p>${BIB.map(([s,items])=>`<h3>${esc(s)}</h3>${items.map(([t,u,d])=>`<a class="b" href="${u}" target="_blank" rel="noopener"><span>${esc(t)}</span><small>${esc(d)} · ${esc(u.replace(/^https:\/\//,""))}</small></a>`).join("")}`).join("")}</div>`}

function help(){return `<div class="help"><h2>Cómo funciona <em>la plataforma</em></h2>
<div class="lesson"><h3 style="margin-top:0">El recorrido</h3><p>El curso tiene ${M.length} módulos y un trabajo final. Empieza por el módulo 0, pensado para quien no viene del sector. Cada módulo tiene varias lecciones largas y un test.</p>
<h3>Lecciones</h3><p>Lee cada lección completa y pulsa <strong>Marcar como leída y continuar</strong>. La siguiente lección se desbloquea al marcar la anterior. Junto al título verás el tiempo estimado de lectura.</p>
<h3>Tests</h3><p>El test se desbloquea cuando has leído todas las lecciones del módulo. Tiene ${N} preguntas elegidas al azar de un banco de más de 40 por módulo. Se aprueba con un ${PASS} %. Al corregir verás en verde la respuesta correcta, en rojo la tuya si has fallado, y el razonamiento de cada pregunta. Si no apruebas, el siguiente módulo sigue bloqueado; al repetir, el test te mostrará preguntas distintas de las del intento anterior.</p>
<h3>Progreso</h3><p>La barra superior, el menú lateral y las fichas de cada módulo muestran tu avance. Un módulo se completa con todas sus lecciones leídas y el test aprobado. El progreso se guarda en tu cuenta y lo ves en cualquier dispositivo.</p>
<h3>Favoritos</h3><p>Pulsa el corazón de una lección para guardarla. Encontrarás tus lecciones favoritas en la pestaña <strong>Favoritos</strong>.</p>
<h3>Glosario y bibliografía</h3><p>El <strong>Glosario</strong> reúne los términos y siglas del curso, con buscador y descarga en PDF. La <strong>Bibliografía</strong> enlaza a las fuentes oficiales (EMA, AEMPS, FDA, ICH, EUR-Lex y organismos de estándares).</p>
<h3>Documentos en PDF</h3><p>Cada módulo tiene un botón para descargar su documento en PDF, y en el inicio puedes descargar el curso completo con glosario y bibliografía. Los documentos contienen solo el material de estudio, sin los tests. El navegador te pedirá confirmar la descarga.</p>
<h3>Trabajo final</h3><p>Al terminar los módulos, el trabajo final te guía con una lista de tareas para construir un proyecto completo para tu portfolio.</p>
<h3>Aviso sobre el contenido</h3><p>El contenido es formativo y refleja la normativa conocida a diciembre de 2026. Algunas normas, como el Anexo 22 de GMP o el ómnibus del reglamento europeo de IA, estaban en tramitación: consulta la versión vigente en las fuentes oficiales.</p></div></div>`}

function final(){
 return `<div class="crumb"><a href="#inicio">Inicio</a> › Trabajo final</div><h2>Trabajo <em>final</em></h2><p class="lead" style="color:var(--mut)">Sustituye al TFM: un sistema de IA completo para un proceso farmacéutico real, con su documentación regulatoria.</p>
 <div class="lesson"><h3 style="margin-top:0">Temas recomendados</h3><p>Un copiloto de Regulatory Affairs sobre informes públicos de evaluación (EPAR) de la EMA. Un sistema de triaje de notificaciones de farmacovigilancia con datos públicos de openFDA. Un asistente de calidad que analiza desviaciones y propone CAPA sobre datos sintéticos.</p>
 <h3>Qué debe incluir</h3><p>Sistema funcional desplegado, documento de uso previsto y contexto de uso, análisis de riesgos y clasificación regulatoria, plan e informe de validación con métricas reales, caso de negocio y presentación de 15 minutos para dirección.</p>
 <h3>Lista de tareas</h3>${FINAL.map((f,i)=>`<label class="task"><input type="checkbox" id="t${i}" data-i="${i}" ${S.tasks[i]?"checked":""}><span>${esc(f)}</span></label>`).join("")}</div>`}

function render(){
 const h=(location.hash||"#inicio").slice(1);let html;
 if(!(cur&&h===cur.m+"-test"))cur=null;
 const m=M.find(x=>x.id===h),tm=M.find(x=>x.id+"-test"===h);let lm=null,lj=-1;
 for(const x of M){const j=x.l.findIndex(l=>l.id===h);if(j>=0){lm=x;lj=j}}
 if(m)html=mod(m);else if(lm)html=lesson(lm,lj);else if(tm)html=test(tm);else if(h==="final")html=final();else if(h==="favoritos")html=favs();else if(h==="glosario")html=glos();else if(h==="bibliografia")html=bib();else if(h==="ayuda")html=help();else html=home();
 $("main").innerHTML=html;side(h);$("side").classList.remove("open");$("menuBtn").setAttribute("aria-expanded","false");
}

async function pdf(name,btn){
 try{const dl=window.claude?.use?await window.claude.use("downloads"):null;if(!dl){const l=document.createElement("a");l.href="pdf/"+name+".pdf";l.download="";document.body.appendChild(l);l.click();l.remove();return}
  btn.disabled=true;const r=await fetch("pdf/"+name+".pdf");if(!r.ok)throw 0;const b=await r.blob();
  await dl.save({filename:(name==="curso-completo"?"Campus IA Pharma - curso completo":name==="glosario"?"Campus IA Pharma - glosario":"Campus IA Pharma - "+name.replace("m","modulo "))+".pdf",data:b});toast("Documento descargado.")}
 catch(e){if(e&&e.code==="declined")toast("Descarga cancelada.");else toast("No se pudo descargar el PDF. Inténtalo de nuevo.")}
 finally{btn.disabled=false}}

addEventListener("hashchange",()=>{render();scrollTo(0,0)});
$("menuBtn").addEventListener("click",()=>{const o=$("side").classList.toggle("open");$("menuBtn").setAttribute("aria-expanded",o)});
$("main").addEventListener("click",e=>{
 const f=e.target.closest("[data-fav]");if(f){const k=f.dataset.fav;if(S.fav[k])delete S.fav[k];else S.fav[k]=true;save();
  if((location.hash||"").slice(1)==="favoritos")render();else{f.classList.toggle("on",!!S.fav[k]);f.setAttribute("aria-pressed",!!S.fav[k]);f.setAttribute("aria-label",S.fav[k]?"Quitar de favoritos":"Añadir a favoritos")}
  toast(S.fav[k]?"Añadido a favoritos":"Quitado de favoritos");return}
 const p=e.target.closest("[data-pdf]");if(p){pdf(p.dataset.pdf,p);return}
 const b=e.target.closest("#mark");if(b){const id=b.dataset.id;if(S.read[id]){delete S.read[id];save();render();return}S.read[id]=true;save();
  for(const m of M){const j=m.l.findIndex(l=>l.id===id);if(j>=0){location.hash=m.l[j+1]?m.l[j+1].id:m.id+"-test";return}}return}
 if(e.target.closest("#retry")){const m=M.find(x=>x.id===cur.m);newTest(m);$("main").innerHTML=test(m);scrollTo(0,0)}
});
$("main").addEventListener("input",e=>{if(e.target.id==="gsearch"){gq=e.target.value;$("glist").innerHTML=glist()}});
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
 $("main").innerHTML=test(m);side(m.id+"-test");scrollTo(0,0);
});

const H=window.claude?.hot;
H?.snapshot?.(()=>({cur}));
loadLocal();
const boot=d=>{if(d&&d.cur)cur=d.cur;render()};
if(H?.ready)H.ready(boot);else boot(window.claude?.hot?.data??{});

(async()=>{try{
 const use=window.claude?.use;if(!use)return;const db=await use("db");if(!db)return;
 ref=db.doc("progreso/yolanda");
 const snap=await ref.get();
 if(snap.exists){merge(snap.data());try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(!cur||!Object.keys(cur.ans||{}).length)render();else side((location.hash||"#inicio").slice(1))}
 else if(Object.keys(S.read).length||Object.keys(S.tests).length||Object.keys(S.fav).length){ref.set(JSON.parse(JSON.stringify(S))).catch(()=>{})}
}catch(e){}})();
}
