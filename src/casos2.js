Object.assign(CASOS,{
m3:{id:"m3-l6",t:"Casos prácticos: IA en ensayos clínicos con seguridad de datos",b:`
<p>Los ensayos clínicos combinan datos de salud de participantes, información científica confidencial y obligaciones de GCP. Esta lección analiza cuatro casos de IA en ensayos con su arquitectura y sus controles de seguridad.</p>
<h3>Caso 1. Preselección de pacientes en un hospital</h3>
<p><strong>Cómo funciona</strong>: los criterios del protocolo se convierten en una consulta sobre la historia clínica armonizada del hospital, que devuelve candidatos para que el investigador los revise.</p>
<p><strong>Datos</strong>: historias clínicas identificables.</p>
<p><strong>Seguridad</strong>: la consulta se ejecuta dentro del hospital, por personal del hospital y con la base legal que corresponda; el promotor no ve datos de pacientes, solo, como mucho, recuentos agregados de elegibles. El investigador es quien contacta al paciente. Los registros de la herramienta quedan en el hospital. Ningún dato identificable viaja al promotor ni a su proveedor de IA.</p>
<h3>Caso 2. Monitorización centralizada con detección de anomalías</h3>
<p><strong>Cómo funciona</strong>: modelos estadísticos y de aprendizaje automático analizan los datos del ensayo por centro para detectar patrones atípicos.</p>
<p><strong>Datos</strong>: datos del ensayo seudonimizados (los participantes se identifican con un código, y la clave queda en el centro).</p>
<p><strong>Seguridad</strong>: los datos siguen siendo personales a efectos del RGPD; el análisis se hace en el entorno validado del promotor o la CRO, con accesos por rol y registro. Los resultados (alertas por centro) se gestionan como información del ensayo, con trazabilidad de las decisiones de monitorización.</p>
<h3>Caso 3. Redacción de narrativas de seguridad</h3>
<p><strong>Cómo funciona</strong>: a partir de los datos SDTM de cada participante con un evento grave, un LLM genera un borrador de narrativa con cada afirmación enlazada a su dato.</p>
<p><strong>Datos</strong>: datos seudonimizados de salud.</p>
<p><strong>Seguridad</strong>: el modelo debe ejecutarse en un entorno con garantías (no retención, región europea, contrato de encargo) o en la infraestructura del promotor. Se minimizan los campos enviados a los necesarios para la narrativa. El borrador y su revisión se guardan con audit trail. Las narrativas finales se integran en el informe del estudio por el circuito habitual.</p>
<h3>Caso 4. Asistente para el eTMF</h3>
<p><strong>Cómo funciona</strong>: clasifica documentos que llegan al archivo del ensayo, extrae metadatos y detecta faltantes.</p>
<p><strong>Datos</strong>: documentos del ensayo, algunos con datos personales de investigadores o, por error, de participantes (por ejemplo, un consentimiento firmado mal archivado).</p>
<p><strong>Seguridad</strong>: el sistema debe detectar y alertar de documentos con datos de participantes que no deberían estar en esa ubicación, respetar los permisos del eTMF y no copiar documentos fuera del sistema validado.</p>
<h3>Riesgos transversales en ensayos</h3>
<p><strong>Desenmascaramiento</strong>: en ensayos ciegos, un sistema con acceso a datos de asignación podría revelar involuntariamente qué recibe cada participante; hay que separar estrictamente esos datos.</p>
<p><strong>Datos de varios promotores</strong> en una CRO: separación lógica estricta entre clientes, también en índices y modelos.</p>
<p><strong>Transferencias internacionales</strong> en ensayos multinacionales: garantías del RGPD para cada flujo.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Una CRO quiere un único asistente para todos sus estudios. El diseño seguro crea índices separados por cliente y por estudio, aplica los permisos del equipo de cada estudio, impide que una pregunta recupere documentos de otro cliente y excluye del índice cualquier dato de asignación de tratamiento en estudios ciegos. Las pruebas de seguridad incluyen intentos deliberados de obtener información de otro cliente.</div>
<h3>Ideas clave</h3>
<p>En ensayos, el principio es que los datos identificables se quedan en el centro, los seudonimizados se procesan en entornos validados con permisos por rol, y la IA nunca debe romper el enmascaramiento ni mezclar datos de distintos estudios o clientes.</p>
`,q:[
{q:"En la preselección de pacientes, ¿quién ve los datos identificables?",o:["El promotor","El personal del hospital","El proveedor de IA","Cualquiera"],a:1,e:"El promotor ve como mucho recuentos agregados."},
{q:"Los datos seudonimizados de un ensayo, a efectos del RGPD...",o:["Son anónimos","Siguen siendo personales","No existen","Son públicos"],a:1,e:"La clave queda en el centro, pero los datos siguen siendo personales."},
{q:"¿Qué riesgo transversal es específico de ensayos ciegos?",o:["El coste","El desenmascaramiento involuntario","La traducción","El formato"],a:1,e:"Hay que separar estrictamente los datos de asignación."},
{q:"En una CRO con muchos clientes, ¿qué exige un asistente único?",o:["Un índice común para todos","Índices separados por cliente y estudio con permisos","Publicar todo","Nada especial"],a:1,e:"Con pruebas de intentos de acceso cruzado."},
{q:"¿Qué debe detectar el asistente del eTMF?",o:["El color de los documentos","Documentos con datos de participantes mal ubicados","El número de páginas","Nada"],a:1,e:"Y respetar los permisos del sistema validado."},
{q:"Al generar narrativas con un LLM, ¿qué se hace con los campos enviados?",o:["Enviar todo","Minimizarlos a los necesarios","Añadir datos identificables","No registrar nada"],a:1,e:"Junto a entorno con garantías y audit trail."}
]},
m4:{id:"m4-l5",t:"Casos prácticos: IA en farmacovigilancia con protección de datos",b:`
<p>La farmacovigilancia es el área donde la IA tiene más volumen de aplicación y donde los datos son más sensibles: cada caso contiene información de salud de una persona. Esta lección analiza casos concretos y cómo protegerlos.</p>
<h3>Caso 1. Ingesta inteligente de casos</h3>
<p><strong>Cómo funciona</strong>: los documentos que llegan (correos, formularios web, PDF escaneados, transcripciones de llamadas) se clasifican, se extraen los datos del caso y se proponen para su introducción en la base de seguridad.</p>
<p><strong>Seguridad</strong>: el buzón y los documentos de entrada contienen datos de salud; el sistema debe procesarlos en un entorno con garantías equivalentes a la base de seguridad. Los documentos no se copian a ubicaciones no controladas. Cada extracción se vincula al documento original para auditoría. Los permisos limitan el acceso al equipo de farmacovigilancia.</p>
<h3>Caso 2. Escucha de canales digitales</h3>
<p><strong>Cómo funciona</strong>: modelos que analizan canales gestionados por la empresa (formularios, chat de soporte, comentarios en perfiles propios) para detectar posibles reacciones adversas.</p>
<p><strong>Seguridad y privacidad</strong>: solo deben analizarse los canales que la empresa gestiona o tiene obligación de vigilar, con información clara a los usuarios sobre el tratamiento de sus datos. La recogida debe limitarse a lo necesario para la farmacovigilancia, sin perfilar a las personas. Los posibles casos se derivan al circuito de seguridad.</p>
<h3>Caso 3. Revisión de literatura</h3>
<p><strong>Cómo funciona</strong>: un sistema busca y criba artículos científicos para encontrar casos de reacciones adversas con los medicamentos de la empresa, y resume los relevantes.</p>
<p><strong>Seguridad</strong>: los artículos publicados no suelen contener datos identificables, así que el riesgo de privacidad es menor; el foco está en la exactitud (no perder casos) y en la trazabilidad de qué artículos se revisaron y por qué se descartaron. Es un buen caso para empezar por su menor sensibilidad.</p>
<h3>Caso 4. Asistente para el informe periódico de seguridad</h3>
<p><strong>Cómo funciona</strong>: reúne datos acumulados, tablas de casos, señales evaluadas y literatura, y propone borradores de secciones del informe.</p>
<p><strong>Seguridad</strong>: trabaja con datos agregados y resúmenes, lo que reduce el riesgo, pero el informe es confidencial hasta su envío. Acceso restringido, entorno corporativo, versiones controladas.</p>
<h3>Cómo se protege un sistema de farmacovigilancia con IA</h3>
<p><strong>Evaluación de impacto</strong> antes de empezar. <strong>Entorno equivalente</strong> en seguridad a la base de datos de farmacovigilancia. <strong>Contrato de encargo</strong> y acuerdo de calidad con el proveedor. <strong>Minimización</strong>: solo los campos necesarios en cada paso. <strong>Seudonimización</strong> en análisis agregados. <strong>Conservación limitada</strong> de los registros del modelo, alineada con la de los casos. <strong>Plan de incidentes</strong> que contemple el sistema de IA y la notificación de brechas en 72 horas.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Durante las pruebas de un extractor de casos, el equipo descubre que el proveedor guardaba los textos enviados durante 30 días para detectar abusos. Aunque el contrato lo permitía, era incompatible con la política de la empresa para datos de salud. Se negoció una configuración sin retención para ese servicio y se documentó en la evaluación de impacto. Detectarlo en pruebas, y no en producción, evitó un problema serio.</div>
<h3>Ideas clave</h3>
<p>En farmacovigilancia, la IA procesa casi siempre datos de salud. El sistema debe tener el mismo nivel de protección que la base de datos de seguridad, minimizar datos, no retenerlos más de lo necesario y estar cubierto por la evaluación de impacto, el contrato y el plan de incidentes.</p>
`,q:[
{q:"¿Qué nivel de protección necesita el sistema de ingesta de casos?",o:["Ninguno especial","Equivalente al de la base de datos de farmacovigilancia","Menor que el de una web pública","El de una hoja de cálculo"],a:1,e:"Los documentos de entrada contienen datos de salud."},
{q:"¿Qué canales digitales deben analizarse para farmacovigilancia?",o:["Todas las redes sociales sin límite","Los que la empresa gestiona o tiene obligación de vigilar, informando a los usuarios","Los perfiles personales de los empleados","Ninguno"],a:1,e:"Sin perfilar a las personas."},
{q:"¿Por qué la revisión de literatura es buen caso para empezar?",o:["Porque es más cara","Porque los artículos publicados no suelen tener datos identificables","Porque no necesita exactitud","Porque no es obligatoria"],a:1,e:"El foco está en no perder casos y en la trazabilidad."},
{q:"En el caso del proveedor que retenía textos 30 días, ¿qué se hizo?",o:["Ignorarlo","Negociar una configuración sin retención y documentarlo","Publicar los datos","Cambiar de departamento"],a:1,e:"Detectarlo en pruebas evitó un problema serio."},
{q:"¿Qué plazo de notificación de brechas debe contemplar el plan de incidentes?",o:["72 horas a la autoridad de control","15 días","Un año","No hay plazo"],a:0,e:"Para brechas de datos personales con riesgo."},
{q:"¿Qué se hace con los registros del modelo en farmacovigilancia?",o:["Guardarlos indefinidamente en cualquier sitio","Limitar su conservación y alinearla con la de los casos","Publicarlos","Borrarlos antes de usarlos"],a:1,e:"Conservación limitada y protegida."}
]}
});
