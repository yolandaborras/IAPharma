M.push({
id:"m3",
t:"IA en desarrollo clínico",
d:"Dónde aporta la IA en el ciclo de un ensayo clínico, la parte más cara y lenta del desarrollo.",
l:[
{id:"m3-l1",t:"Anatomía de un ensayo clínico",b:`
<p>Para proponer IA en ensayos hay que conocer sus etapas y quién hace qué en cada una. Este es el recorrido típico.</p>
<h3>1. Diseño y protocolo</h3>
<p>El protocolo define objetivos, criterios de inclusión y exclusión, variables principales, calendario de visitas, tamaño de muestra y plan de análisis. Un protocolo complejo encarece el ensayo y dificulta el reclutamiento; las enmiendas posteriores cuestan tiempo y dinero.</p>
<h3>2. Puesta en marcha</h3>
<p>Se seleccionan países y centros, se obtienen las aprobaciones de autoridades y comités de ética (en la UE, a través de CTIS), se negocian contratos y se forma a los equipos. Es una fase lenta y llena de documentos.</p>
<h3>3. Reclutamiento</h3>
<p>Los centros identifican pacientes que cumplen los criterios y obtienen su consentimiento informado. Es la causa más frecuente de retrasos: muchos centros reclutan menos de lo previsto.</p>
<h3>4. Ejecución y monitorización</h3>
<p>Los pacientes siguen el calendario de visitas, los datos se introducen en el EDC y los monitores verifican calidad y cumplimiento. Los eventos adversos graves se comunican con plazos estrictos.</p>
<h3>5. Cierre, análisis e informe</h3>
<p>Se limpian y bloquean los datos, se ejecuta el análisis estadístico según el plan y se redacta el informe del estudio (CSR), que forma parte del dosier de registro. En la UE además se publican resúmenes de resultados, incluido uno en lenguaje sencillo para el público.</p>
<h3>Los actores</h3>
<p>El <strong>promotor</strong> (la farmacéutica) es el responsable último. La <strong>CRO</strong> suele ejecutar buena parte del trabajo. El <strong>investigador principal</strong> dirige el ensayo en cada centro. Los <strong>comités de ética</strong> protegen a los participantes. Las <strong>autoridades</strong> autorizan e inspeccionan.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Si te piden "acelerar ensayos", pregunta cuál es la etapa más lenta en su caso. Muchas veces la respuesta es la puesta en marcha o el reclutamiento, y ahí los casos de uso son de documentos y de búsqueda de pacientes, no de modelos predictivos sofisticados.</div>
<h3>Ideas clave</h3>
<p>El ensayo es un proceso largo con muchas partes y mucho documento. La IA rinde más donde hay volumen repetitivo y retrasos medibles.</p>
`},
{id:"m3-l2",t:"ICH E6(R3) y la calidad basada en riesgo",b:`
<p>La guía de buena práctica clínica ICH E6 se revisó a fondo y la versión R3 fue adoptada por ICH en enero de 2025. Es la referencia principal de cómo deben hacerse los ensayos.</p>
<h3>Qué cambia con R3</h3>
<p>Pone el énfasis en la <strong>calidad por diseño</strong>: identificar desde el principio qué factores son críticos para la calidad (los que afectan a la seguridad de los participantes y a la fiabilidad de los resultados) y concentrar esfuerzos en ellos. Promueve enfoques <strong>proporcionales al riesgo</strong> en lugar de controlarlo todo igual. Reconoce explícitamente el uso de tecnología, datos de distintas fuentes y diseños más flexibles.</p>
<h3>Supervisión basada en riesgo</h3>
<p>En lugar de verificar el cien por cien de los datos en visitas presenciales, se combinan la monitorización centralizada (analizar los datos de todos los centros en remoto para detectar anomalías) y visitas dirigidas a donde hay riesgo. Esto es terreno natural para la analítica y la IA.</p>
<h3>Sistemas informatizados</h3>
<p>R3 dedica atención a los sistemas usados en el ensayo: deben ser adecuados para su uso, validados de forma proporcional al riesgo, con control de acceso, audit trail y copias de seguridad. Cualquier herramienta de IA que intervenga en datos del ensayo entra aquí.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un sistema detecta que un centro registra constantes vitales demasiado parecidas entre pacientes o fechas de visita siempre en el mismo día de la semana. No es una prueba de fraude, pero sí una señal para dirigir una visita de monitorización. Ese uso encaja perfectamente con el espíritu de E6(R3).</div>
<h3>Ideas clave</h3>
<p>E6(R3) favorece exactamente lo que la IA hace bien: identificar riesgos y concentrar la atención humana donde importa. Cita la guía en tus propuestas de monitorización y calidad de datos.</p>
`},
{id:"m3-l3",t:"IA en diseño, selección de centros y reclutamiento",b:`
<p>Estas tres áreas concentran buena parte de los retrasos y por eso atraen muchos proyectos.</p>
<h3>Optimización del protocolo</h3>
<p>Comparar un borrador de protocolo con miles de ensayos registrados permite estimar su complejidad, detectar criterios de elegibilidad muy restrictivos que reducen la población disponible y prever enmiendas. Los LLM ayudan a extraer y comparar criterios, visitas y procedimientos de forma masiva.</p>
<h3>Selección de centros</h3>
<p>Modelos que combinan el historial de reclutamiento de cada centro, la prevalencia de la enfermedad en su área, la competencia de otros ensayos y el rendimiento del investigador para priorizar centros. El reto suele ser reunir datos históricos fiables.</p>
<h3>Búsqueda de pacientes</h3>
<p>Traducir criterios de inclusión y exclusión escritos en lenguaje natural a consultas sobre historias clínicas, por ejemplo sobre OMOP o FHIR, para preseleccionar candidatos que luego valora el médico. También se usan para estimar cuántos pacientes elegibles habría en cada centro antes de elegirlo.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> El criterio "adultos de 18 a 75 años con diabetes tipo 2 y HbA1c entre 7 % y 10 % en los últimos tres meses" se convierte en: edad entre 18 y 75, diagnóstico con el concepto estándar de diabetes tipo 2, y al menos una medida de HbA1c en el intervalo dentro de la ventana de tiempo. El LLM hace el paso de texto a consulta; el riesgo está en un umbral o una ventana mal interpretados.</div>
<h3>Diversidad y sesgo</h3>
<p>Las agencias piden cada vez más que los ensayos representen a la población que usará el medicamento. Un sistema de preselección puede reproducir sesgos de los datos (por ejemplo, infrarrepresentar a quienes acceden menos al sistema sanitario). Hay que medirlo.</p>
<h3>Ideas clave</h3>
<p>La IA preselecciona y prioriza; la decisión de elegibilidad la toma siempre el equipo médico. Mide precisión y sensibilidad: dejar fuera a pacientes válidos también es un error caro.</p>
`},
{id:"m3-l4",t:"Monitorización, datos y documentos del ensayo",b:`
<p>Durante la ejecución y el cierre del ensayo se generan enormes volúmenes de datos y documentos. Aquí la IA generativa tiene casos de uso inmediatos.</p>
<h3>Gestión de datos</h3>
<p>Detección automática de inconsistencias y valores atípicos, propuesta de consultas (queries) a los centros, ayuda en la codificación de eventos adversos y medicación, y apoyo al mapeo a SDTM. Todo con revisión humana y registro de decisiones.</p>
<h3>Monitorización centralizada</h3>
<p>Indicadores de riesgo por centro (retrasos en introducir datos, tasas de eventos adversos anómalas, desviaciones de protocolo) y detección de patrones inusuales para priorizar visitas.</p>
<h3>Documentación</h3>
<p>El Trial Master File (TMF) reúne todos los documentos esenciales del ensayo y debe estar completo para una inspección. La IA puede clasificar documentos, detectar faltantes y comprobar coherencia. En redacción, ayuda con el CSR, las narrativas de pacientes con eventos graves, las enmiendas y los resúmenes en lenguaje sencillo.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Las narrativas de seguridad describen caso a caso qué le pasó a cada paciente con un evento grave. Redactarlas a partir de los datos SDTM es tedioso y repetitivo. Un sistema genera un primer borrador con cada afirmación enlazada a la fila de datos de la que sale, y el redactor médico revisa. Así se acelera sin perder trazabilidad.</div>
<h3>Ideas clave</h3>
<p>Los casos documentales tienen retorno rápido y riesgo controlable si hay revisión humana. Son un buen primer proyecto con un cliente nuevo.</p>
`},
{id:"m3-l5",t:"Controles externos, gemelos digitales y diseños adaptativos",b:`
<p>Son las ideas más ambiciosas del área. Conviene entenderlas bien para no prometer lo que las agencias aún no aceptan con facilidad.</p>
<h3>Controles externos</h3>
<p>En vez de asignar pacientes a un grupo control dentro del ensayo, se compara el tratamiento con datos de pacientes externos: ensayos anteriores o datos de vida real. Puede ser útil en enfermedades raras o graves donde un grupo placebo no es viable o ético. Las agencias lo aceptan en casos concretos y exigen mucho rigor: comparabilidad de poblaciones, mismas definiciones de variables, métodos para controlar sesgos y plan estadístico definido de antemano.</p>
<h3>Gemelos digitales de pacientes</h3>
<p>Modelos entrenados con datos históricos predicen cómo evolucionaría cada participante sin el tratamiento. Se usan sobre todo para ajustar el análisis y reducir el número de pacientes necesarios en el grupo control, no para eliminarlo. La EMA ha emitido opiniones de cualificación sobre algún método de este tipo, lo que muestra interés con condiciones.</p>
<h3>Diseños adaptativos</h3>
<p>Permiten modificar aspectos del ensayo según los datos que se van acumulando (abandonar un brazo poco prometedor, ajustar el tamaño de muestra) con reglas fijadas de antemano. Requieren simulación extensa y un control estricto del error estadístico.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Una biotech de enfermedad rara te pregunta si puede usar IA para "no tener grupo control". La respuesta profesional es: se puede explorar un control externo o un gemelo digital, pero hay que plantearlo pronto con la agencia (asesoramiento científico) y demostrar comparabilidad. No es una decisión técnica sino regulatoria.</div>
<h3>Ideas clave</h3>
<p>Cuanto más influye un modelo en la conclusión sobre eficacia, más evidencia exige la agencia. Aquí se aplica de lleno el concepto de contexto de uso que verás en el módulo 7.</p>
`}
],
q:[
{q:"¿Cuál es una de las causas más frecuentes de retraso en ensayos?",o:["El análisis estadístico","El reclutamiento de pacientes","La impresión del protocolo","La traducción del CSR"],a:1,e:"Muchos centros reclutan menos de lo previsto."},
{q:"¿Qué documento define criterios, visitas y plan de análisis?",o:["El CSR","El protocolo","El TMF","El Define-XML"],a:1,e:"El protocolo es el plan del ensayo."},
{q:"¿Quién es el responsable último de un ensayo?",o:["La CRO","El promotor","El monitor","El paciente"],a:1,e:"El promotor, aunque delegue tareas."},
{q:"¿Qué es el CSR?",o:["El informe final del estudio","Un sistema de datos","Un comité","Un tipo de monitorización"],a:0,e:"Clinical Study Report."},
{q:"¿Cuándo adoptó ICH la versión R3 de E6?",o:["2016","2020","Enero de 2025","2028"],a:2,e:"ICH E6(R3) se adoptó en enero de 2025."},
{q:"¿Qué enfoque promueve E6(R3)?",o:["Verificar el cien por cien de los datos","Calidad por diseño y proporcionalidad al riesgo","Prohibir la tecnología","Eliminar comités de ética"],a:1,e:"Concentrar esfuerzos en los factores críticos."},
{q:"¿Qué es la monitorización centralizada?",o:["Visitas presenciales a todos los centros","Analizar en remoto datos de todos los centros para detectar anomalías","Un monitor por paciente","Un archivo de documentos"],a:1,e:"Permite dirigir las visitas a donde hay riesgo."},
{q:"¿Qué pide E6(R3) a los sistemas informatizados del ensayo?",o:["Nada","Validación proporcional, control de acceso y audit trail","Que sean de un proveedor concreto","Que no usen IA"],a:1,e:"Deben ser adecuados para su uso y trazables."},
{q:"Un patrón de constantes vitales casi idénticas en un centro es...",o:["Prueba de fraude","Una señal para dirigir la monitorización","Irrelevante","Motivo para cerrar el ensayo"],a:1,e:"Es una señal, no una conclusión."},
{q:"¿Para qué sirve comparar un protocolo con ensayos registrados?",o:["Para copiarlo","Para estimar complejidad y criterios restrictivos","Para obtener la autorización","Para elegir el fármaco"],a:1,e:"Ayuda a prever problemas de reclutamiento y enmiendas."},
{q:"¿Quién decide la elegibilidad de un paciente preseleccionado por IA?",o:["El modelo","El equipo médico","La CRO","El promotor comercial"],a:1,e:"La IA preselecciona; decide el médico."},
{q:"Al evaluar un sistema de preselección de pacientes, ¿qué error también es caro?",o:["Ninguno","Dejar fuera pacientes válidos","Tardar un segundo más","Usar OMOP"],a:1,e:"La baja sensibilidad reduce el reclutamiento."},
{q:"¿Qué riesgo de sesgo tiene la preselección automática?",o:["Ninguno","Reproducir la infrarrepresentación de ciertos grupos","Seleccionar demasiados pacientes","Ralentizar el EDC"],a:1,e:"Los datos reflejan desigualdades de acceso."},
{q:"¿Qué es el TMF?",o:["El archivo de documentos esenciales del ensayo","Un modelo predictivo","Una terminología","Un tipo de ensayo"],a:0,e:"Trial Master File."},
{q:"¿Qué buena práctica aplicar al generar narrativas de seguridad con IA?",o:["Publicarlas sin revisar","Enlazar cada afirmación a su dato de origen y revisar","No guardar versiones","Usar solo texto libre"],a:1,e:"Trazabilidad y revisión humana."},
{q:"¿Qué es un control externo?",o:["Un auditor externo","Comparar con pacientes fuera del ensayo","Un comité de ética","Un laboratorio central"],a:1,e:"Datos históricos o de vida real como comparador."},
{q:"¿Qué exigen las agencias para aceptar un control externo?",o:["Nada especial","Comparabilidad, definiciones comunes y plan estadístico previo","Solo que sea más barato","Que lo use una CRO"],a:1,e:"Mucho rigor para controlar sesgos."},
{q:"¿Para qué se usan principalmente los gemelos digitales en ensayos?",o:["Para eliminar el grupo control por completo","Para ajustar el análisis y reducir el tamaño del grupo control","Para fabricar el fármaco","Para firmar consentimientos"],a:1,e:"Reducen, no eliminan, el grupo control."},
{q:"¿Qué caracteriza a un diseño adaptativo?",o:["Cambios improvisados","Modificaciones según reglas fijadas de antemano","Ausencia de estadística","No necesitar protocolo"],a:1,e:"Las reglas se definen y simulan antes."},
{q:"Cuanto más influye un modelo en la conclusión de eficacia...",o:["Menos evidencia se exige","Más evidencia exige la agencia","Da igual","Antes se aprueba"],a:1,e:"El nivel de exigencia depende del contexto de uso."}
]
});
