M.push({
id:"m6",
t:"IA generativa y agentes en pharma",
d:"Aplicar LLM y agentes a los procesos documentales del sector, con las garantías que exige un entorno regulado.",
l:[
{id:"m6-l1",t:"Mapa de casos de uso documentales",b:`
<p>Una farmacéutica es, en buena medida, una fábrica de documentos regulados. Por eso la IA generativa encuentra aquí sus proyectos más rápidos y medibles.</p>
<h3>Dónde están los documentos</h3>
<p><strong>Desarrollo clínico</strong>: protocolos, consentimientos, informes de estudio, narrativas, resúmenes en lenguaje sencillo. <strong>Regulatory Affairs</strong>: dosieres CTD, respuestas a agencias, variaciones, fichas técnicas y prospectos. <strong>Farmacovigilancia</strong>: casos, informes periódicos, planes de gestión de riesgos. <strong>Calidad y fabricación</strong>: SOP, desviaciones, CAPA, registros de lote. <strong>Medical Affairs y comercial</strong>: respuestas médicas, materiales científicos y promocionales.</p>
<h3>Cuatro patrones que se repiten</h3>
<p><strong>Buscar y responder</strong>: RAG sobre una base documental con citas. <strong>Extraer</strong>: convertir texto libre en datos estructurados. <strong>Redactar</strong>: generar borradores a partir de datos y plantillas. <strong>Revisar</strong>: comprobar coherencia, completitud o cumplimiento de reglas. Casi todos los proyectos combinan dos o tres.</p>
<h3>Agentes</h3>
<p>Un agente encadena pasos: busca, lee, compara, redacta, verifica. En pharma conviene que los agentes trabajen con herramientas acotadas, permisos mínimos y un punto de aprobación humana antes de cualquier acción con efecto (enviar, firmar, publicar).</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Para priorizar, puntúa cada caso por volumen (cuántas veces al año), horas por unidad, coste del error y si toca un proceso GxP. Responder consultas médicas repetitivas tiene mucho volumen y riesgo moderado con revisión humana; redactar la sección de eficacia de un dosier tiene poco volumen y riesgo alto. El primero es mejor punto de partida.</div>
<h3>Ideas clave</h3>
<p>Empieza por casos con volumen, plantillas claras y revisión humana natural. Deja los documentos más críticos para cuando el cliente tenga gobernanza y experiencia.</p>
`},
{id:"m6-l2",t:"Regulatory Affairs y el eCTD",b:`
<p>Regulatory Affairs gestiona el dosier de cada medicamento durante toda su vida. Conocer su estructura es imprescindible para cualquier proyecto en esta área.</p>
<h3>El CTD</h3>
<p>El Common Technical Document, definido en ICH M4, organiza el dosier en cinco módulos. <strong>Módulo 1</strong>: información administrativa y regional (distinta en cada región, incluye la ficha técnica y el prospecto en la UE). <strong>Módulo 2</strong>: resúmenes y visiones generales de calidad, preclínica y clínica. <strong>Módulo 3</strong>: calidad (química, fabricación y controles). <strong>Módulo 4</strong>: informes de estudios preclínicos. <strong>Módulo 5</strong>: informes de estudios clínicos. El eCTD es su versión electrónica, con una estructura de carpetas y metadatos que permite enviar cambios incrementales.</p>
<h3>El trabajo diario</h3>
<p>Preparar envíos iniciales, responder listas de preguntas de las agencias en plazos ajustados, gestionar variaciones (cambios de fabricación, nuevas indicaciones, actualizaciones de seguridad), mantener la coherencia de la información en todos los países y vigilar la normativa.</p>
<h3>Casos de uso</h3>
<p>Búsqueda en envíos anteriores para responder preguntas de agencias. Borradores de secciones de resumen a partir de los informes. Comprobación de coherencia entre la ficha técnica y los datos del dosier. Comparación de versiones de la ficha técnica entre países. Seguimiento automatizado de nuevas guías y su impacto. Generación de tablas de cambios para variaciones.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> La agencia pregunta por qué se eligió cierto límite de una impureza. Un agente busca en el módulo 3 del envío original, en respuestas anteriores y en informes de desarrollo; redacta un borrador con cada afirmación enlazada a su documento y página; y lo deja pendiente de revisión. El especialista ahorra horas de búsqueda y conserva el control.</div>
<h3>Lo que exige el área</h3>
<p>Trazabilidad total de cada afirmación, coherencia absoluta con lo ya presentado y confidencialidad: el dosier es de lo más sensible de la empresa. Muchos clientes exigirán que el modelo no use sus datos para entrenar y que los datos no salgan de una región concreta.</p>
<h3>Ideas clave</h3>
<p>En regulatorio la IA vale por el tiempo que ahorra buscando y redactando, nunca por su autonomía. La cita verificable es un requisito, no un extra.</p>
`},
{id:"m6-l3",t:"Medical writing, Medical Affairs y revisión MLR",b:`
<p>Tres áreas con mucho texto, mucho conocimiento científico y reglas estrictas sobre qué se puede decir.</p>
<h3>Medical writing</h3>
<p>Los redactores médicos producen protocolos, informes de estudio, narrativas, resúmenes del módulo 2 y publicaciones. El valor de la IA está en los primeros borradores a partir de datos y plantillas, en la coherencia entre documentos y en la adaptación a distintos públicos (por ejemplo, resúmenes en lenguaje sencillo para pacientes, que la UE exige publicar para los ensayos).</p>
<h3>Medical Affairs</h3>
<p>Información médica responde consultas de profesionales sobre los medicamentos de la empresa. Muchas preguntas se repiten, y las respuestas deben basarse en documentos aprobados (cartas de respuesta estándar, ficha técnica, publicaciones). Un asistente puede proponer la respuesta adecuada y personalizarla. Además debe detectar si la consulta menciona un posible efecto adverso o una queja de calidad, para derivarla.</p>
<h3>Revisión MLR</h3>
<p>Todo material promocional o científico pasa por revisión médica, legal y regulatoria antes de usarse. El comité comprueba que cada afirmación esté respaldada por una referencia, que no se promocione fuera de la indicación autorizada y que se cumpla el código de buenas prácticas de la industria. Es un cuello de botella habitual.</p>
<h3>Cómo ayuda la IA en MLR</h3>
<p>Prerevisión automática antes de llegar al comité: comprobar que cada afirmación tiene referencia, que la referencia la respalda, que los datos coinciden con la fuente, que no hay términos prohibidos y que el contenido respeta la ficha técnica. El comité recibe el material con los problemas ya señalados.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un folleto dice "reduce los síntomas un 40 %" con una referencia. El sistema abre el artículo, comprueba que el dato aparece, en qué población y con qué comparador, y avisa si el folleto omite que era frente a placebo o en un subgrupo. Esa verificación ahorra rondas de revisión y reduce riesgos de cumplimiento.</div>
<h3>Ideas clave</h3>
<p>En estas áreas la IA propone y verifica; las personas aprueban. Diseña siempre la detección de efectos adversos en cualquier canal que reciba texto de profesionales o pacientes.</p>
`},
{id:"m6-l4",t:"Arquitectura para entornos regulados",b:`
<p>Un piloto de IA generativa se monta en días. Un sistema que puede usarse en un proceso regulado necesita una arquitectura pensada para el control.</p>
<h3>Componentes</h3>
<p><strong>Fuentes controladas</strong>: solo documentos aprobados y vigentes, con su versión. <strong>Indexación gestionada</strong>: cuando un documento cambia, el índice se actualiza de forma controlada. <strong>Recuperación con citas</strong>: cada respuesta enlaza al fragmento exacto. <strong>Modelo versionado</strong>: se sabe qué modelo y versión respondió. <strong>Prompts versionados</strong>, tratados como configuración bajo control de cambios. <strong>Registro completo</strong> de cada interacción. <strong>Revisión humana</strong> con identidad y decisión registradas.</p>
<h3>Datos y proveedores</h3>
<p>Dónde se procesan los datos (región), si el proveedor los retiene o los usa para entrenar, qué certificaciones tiene, cómo avisa de cambios de modelo y qué ocurre si retira una versión. Todo esto entra en la evaluación de proveedores que exige el Anexo 11.</p>
<h3>Controles de seguridad</h3>
<p>Permisos mínimos para agentes, separación de datos por usuario o proyecto, protección frente a instrucciones maliciosas en documentos (inyección de prompts), filtrado de datos personales cuando no son necesarios y límites claros a las acciones automáticas.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> El proveedor anuncia que retira la versión del modelo que validaste. Si tu arquitectura tiene un conjunto de pruebas de referencia automatizado, ejecutas las pruebas con la nueva versión, comparas resultados con los criterios de aceptación y documentas el cambio por control de cambios. Sin ese conjunto, tendrías que revalidar a mano.</div>
<h3>Ideas clave</h3>
<p>Diseña desde el principio para auditar: versiones, citas, registros y pruebas automatizadas. Es lo que convierte un piloto en un sistema que Quality Assurance puede aprobar.</p>
`},
{id:"m6-l5",t:"Evaluación y riesgos de los LLM",b:`
<p>Medir bien es lo que separa un proyecto serio de una demostración. En pharma, además, la evaluación forma parte de la validación.</p>
<h3>Conjuntos de prueba</h3>
<p>Prepara preguntas o documentos de referencia con la respuesta correcta acordada por expertos del área. Incluye casos fáciles, difíciles, ambiguos y preguntas cuya respuesta no está en los documentos (el sistema debe decir que no lo sabe). Mantén estos conjuntos separados de lo que uses para ajustar prompts.</p>
<h3>Métricas</h3>
<p>Para extracción: precisión y sensibilidad por campo. Para respuestas con RAG: corrección de la respuesta, fidelidad a las fuentes (que no afirme nada que no esté en ellas), corrección de la cita y tasa de abstención adecuada. Para redacción: valoración de expertos con una rúbrica y tiempo de edición necesario. Usar un LLM como evaluador acelera, pero debe calibrarse con juicio humano.</p>
<h3>Riesgos específicos</h3>
<p><strong>Alucinaciones</strong>: afirmaciones plausibles pero falsas, incluidas referencias inventadas. <strong>Variabilidad</strong>: la misma pregunta puede dar respuestas distintas. <strong>Deriva</strong>: el desempeño cambia si cambian los documentos, el modelo o el tipo de preguntas. <strong>Sesgo de automatización</strong>: el revisor humano acaba aceptando sin leer. <strong>Fugas de información</strong> y <strong>dependencia del proveedor</strong>.</p>
<h3>Mitigaciones</h3>
<p>Citas obligatorias verificadas automáticamente, temperatura baja y formatos estructurados, monitorización continua con muestras revisadas, formación de los revisores, muestreo de control de calidad de lo aprobado y planes de contingencia si el sistema falla.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Para combatir el sesgo de automatización, el sistema puede pedir al revisor que confirme explícitamente cada cita en casos de riesgo alto, y QA puede revisar cada mes una muestra aleatoria de respuestas aprobadas. Si la tasa de error sube, se activa una investigación como con cualquier desviación.</div>
<h3>Ideas clave</h3>
<p>Mide antes, durante y después. Un sistema sin conjunto de pruebas y sin monitorización no es validable ni defendible ante un auditor.</p>
`}
],
q:[
{q:"¿Cuál de estos NO es uno de los cuatro patrones documentales?",o:["Buscar y responder","Extraer","Fabricar","Revisar"],a:2,e:"Los patrones son buscar, extraer, redactar y revisar."},
{q:"¿Qué debe tener un agente antes de una acción con efecto, como enviar?",o:["Más tokens","Un punto de aprobación humana","Acceso total","Nada"],a:1,e:"Permisos mínimos y aprobación humana."},
{q:"¿Qué es mejor primer proyecto?",o:["Redactar la sección de eficacia de un dosier","Responder consultas médicas repetitivas con revisión","Decidir liberaciones de lote","Evaluar causalidad"],a:1,e:"Mucho volumen y riesgo controlable."},
{q:"¿Cuántos módulos tiene el CTD?",o:["Tres","Cuatro","Cinco","Siete"],a:2,e:"Cinco módulos."},
{q:"¿Qué contiene el módulo 3 del CTD?",o:["Calidad: química, fabricación y controles","Estudios clínicos","Información administrativa","Estudios preclínicos"],a:0,e:"El módulo 3 es calidad."},
{q:"¿Qué módulo del CTD es regional y distinto en cada región?",o:["Módulo 1","Módulo 2","Módulo 4","Módulo 5"],a:0,e:"El módulo 1 incluye información administrativa y regional."},
{q:"¿Qué es una variación?",o:["Un cambio en un medicamento ya autorizado","Un tipo de ensayo","Un error del modelo","Una CAPA"],a:0,e:"Se notifica o solicita a la agencia."},
{q:"En regulatorio, la IA vale sobre todo por...",o:["Su autonomía","El tiempo que ahorra buscando y redactando","Sustituir al especialista","Firmar envíos"],a:1,e:"Con citas verificables y control humano."},
{q:"¿Qué exige la UE publicar para los ensayos?",o:["El código fuente del EDC","Resúmenes en lenguaje sencillo","Los datos individuales","Los contratos"],a:1,e:"Resúmenes comprensibles para el público."},
{q:"¿Qué debe detectar un asistente de información médica?",o:["El tono del correo","Posibles efectos adversos o quejas de calidad","La hora de envío","El idioma solamente"],a:1,e:"Deben derivarse a farmacovigilancia o calidad."},
{q:"¿Qué significa MLR?",o:["Médica, legal y regulatoria","Machine learning regulado","Manual de laboratorio","Modelo lineal robusto"],a:0,e:"Revisión de materiales antes de su uso."},
{q:"¿Qué comprueba una prerevisión MLR con IA?",o:["El diseño gráfico","Que cada afirmación tiene referencia que la respalda","El precio","El número de páginas"],a:1,e:"Y que respeta la ficha técnica."},
{q:"¿Por qué versionar los prompts?",o:["Por estética","Porque son configuración que afecta al resultado y debe controlarse","Para ahorrar tokens","No hace falta"],a:1,e:"Van bajo control de cambios."},
{q:"¿Qué es una inyección de prompts?",o:["Una técnica de entrenamiento","Instrucciones maliciosas ocultas en el contenido que procesa el modelo","Un formato de datos","Una prueba de rendimiento"],a:1,e:"Hay que protegerse frente a ella."},
{q:"Si el proveedor retira la versión validada del modelo, lo ideal es...",o:["Ignorarlo","Ejecutar el conjunto de pruebas de referencia y documentar por control de cambios","Dejar de usar IA","Cambiar de cliente"],a:1,e:"Las pruebas automatizadas facilitan la revalidación."},
{q:"¿Qué debe incluir un conjunto de prueba?",o:["Solo casos fáciles","Casos fáciles, difíciles, ambiguos y sin respuesta en los documentos","Solo preguntas del desarrollador","Nada, se evalúa en producción"],a:1,e:"El sistema debe saber abstenerse."},
{q:"¿Qué mide la fidelidad en un sistema RAG?",o:["La velocidad","Que no afirme nada que no esté en las fuentes","El número de citas","La longitud"],a:1,e:"Fidelidad a las fuentes recuperadas."},
{q:"¿Qué es el sesgo de automatización?",o:["Un sesgo en los datos","Que el revisor acepte las propuestas sin leerlas","Un fallo del servidor","La deriva del modelo"],a:1,e:"Se mitiga con diseño, formación y muestreo."},
{q:"¿Qué es la deriva de un sistema de IA?",o:["Un cambio de desempeño con el tiempo","Un error de compilación","Un tipo de prompt","Un formato de cita"],a:0,e:"Por cambios en documentos, modelo o preguntas."},
{q:"Usar un LLM como evaluador...",o:["Sustituye por completo a los expertos","Acelera, pero debe calibrarse con juicio humano","Está prohibido","No sirve"],a:1,e:"Hay que comprobar que coincide con los expertos."}
]
});
