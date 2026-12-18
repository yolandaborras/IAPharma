Object.assign(X,{
"m6-l1":`
<h3>Para entenderlo desde cero: qué es un LLM en este contexto</h3>
<p>Un gran modelo de lenguaje genera texto prediciendo la continuación más probable a partir de lo que ha aprendido y de lo que se le da como contexto. No consulta una base de datos de verdades: si no se le dan las fuentes correctas, puede generar texto plausible pero falso. Por eso en pharma casi siempre se combina con recuperación de documentos (RAG), instrucciones precisas, formatos estructurados y revisión humana.</p>
<h3>Profundización: priorizar con una matriz sencilla</h3>
<p>Para cada caso documental, puntúa de 1 a 5: volumen anual, horas por unidad, estandarización (¿hay plantillas?), disponibilidad de fuentes fiables, coste de un error y carga regulatoria. Los mejores primeros proyectos combinan volumen y horas altos, buena estandarización y fuentes, y un coste de error moderado gracias a la revisión humana. Así justificas la elección ante dirección con criterios explícitos.</p>
<h3>Profundización: agentes con control</h3>
<p>Un agente útil en pharma suele tener herramientas como: buscar en el gestor documental, leer un documento, consultar una base de datos de solo lectura, redactar en una plantilla y crear una tarea de revisión. No debería tener herramientas para enviar a una agencia, aprobar un documento o modificar datos GxP. Cada paso queda registrado. Si el agente encuentra información contradictoria, debe señalarla en lugar de elegir por su cuenta.</p>
<h3>Caso de estudio: el primer proyecto de una filial</h3>
<p>La filial española de una multinacional quiere empezar con IA generativa. Tras entrevistar a los departamentos, elige un asistente para que Medical Affairs encuentre la respuesta estándar adecuada a cada consulta y la adapte. Tiene mucho volumen, plantillas aprobadas, revisión humana natural y un riesgo controlable. En tres meses está en uso con un procedimiento, formación y monitorización. Su éxito abre la puerta a un segundo proyecto en regulatorio.</p>
<h3>Errores frecuentes</h3>
<p>Empezar por el documento más crítico. Dar a un agente permisos de escritura en sistemas GxP. No definir qué hace el agente cuando las fuentes se contradicen.</p>
`,
"m6-l2":`
<h3>Para entenderlo desde cero: el ciclo de vida regulatorio</h3>
<p>El trabajo regulatorio no termina con la autorización. Durante años hay que presentar variaciones por cambios de fabricación, proveedores, ficha técnica o nuevas indicaciones; renovar autorizaciones; incorporar información de seguridad; responder a requerimientos; y mantener la información coherente en todos los países. Una empresa con muchos productos y países gestiona miles de trámites. Los sistemas de gestión de información regulatoria (RIM) llevan el control.</p>
<h3>Profundización: la ficha técnica y las traducciones</h3>
<p>En la UE, la información del producto debe estar en todas las lenguas oficiales y seguir plantillas de redacción establecidas. Cada cambio en la ficha técnica debe trasladarse a todas las versiones lingüísticas y al prospecto, y a menudo al etiquetado. Comparar versiones, detectar incoherencias y preparar los textos para revisión son tareas muy adecuadas para la IA, con revisión de especialistas.</p>
<h3>Profundización: inteligencia regulatoria</h3>
<p>Las agencias publican continuamente guías, borradores para consulta, preguntas y respuestas, y decisiones. Seguirlo todo y valorar su impacto en los productos de la empresa es la función de inteligencia regulatoria. Un sistema puede vigilar las publicaciones, resumirlas, clasificarlas por tema y producto, y proponer una primera valoración de impacto para el especialista.</p>
<h3>Caso de estudio: responder una lista de preguntas</h3>
<p>Tras un envío, la agencia remite una lista con decenas de preguntas y un plazo ajustado. Un sistema descompone cada pregunta, busca en el dosier y en respuestas previas, identifica qué departamento debe contestar, prepara borradores con citas y un cuadro de seguimiento. Los especialistas completan y validan. El equipo gana días en la fase de búsqueda y organización, que suele ser la más lenta.</p>
<h3>Errores frecuentes</h3>
<p>Permitir que el sistema introduzca afirmaciones sin fuente. No controlar la versión de los documentos usados. Olvidar las versiones lingüísticas al cambiar la ficha técnica.</p>
`,
"m6-l3":`
<h3>Para entenderlo desde cero: por qué tanta revisión</h3>
<p>La comunicación sobre medicamentos está muy regulada porque puede influir en decisiones de salud. Una afirmación exagerada, sin base o fuera de indicación puede llevar a un uso inadecuado y a sanciones. Por eso todo material pasa por revisión médica (exactitud científica), legal (cumplimiento normativo y de códigos) y regulatoria (coherencia con la ficha técnica).</p>
<h3>Profundización: el lenguaje sencillo</h3>
<p>Los resúmenes de resultados en lenguaje sencillo deben explicar a personas sin formación médica qué se estudió, cómo y qué se encontró, sin promocionar. Existen recomendaciones europeas sobre su contenido. Los LLM son buenos simplificando, pero tienden a omitir matices o a exagerar beneficios: hay que revisarlos con criterios claros y, si es posible, probarlos con lectores reales.</p>
<h3>Profundización: Medical Affairs y los profesionales</h3>
<p>Los MSL mantienen relaciones científicas con profesionales y necesitan prepararse con literatura, datos y preguntas frecuentes. Un asistente puede preparar resúmenes de publicaciones, detectar preguntas recurrentes en sus informes de interacciones y sugerir materiales aprobados. Todo dentro de la separación entre lo científico y lo comercial.</p>
<h3>Caso de estudio: prerevisión de un material</h3>
<p>Un material de 12 páginas con 40 afirmaciones llega a revisión. El sistema comprueba cada afirmación contra su referencia, marca tres con discrepancias (una cifra redondeada al alza, un subgrupo presentado como población general, una referencia que no respalda la frase), señala un término no permitido y una indicación no incluida en la ficha técnica. El comité recibe el material con las alertas y lo resuelve en una ronda en lugar de tres.</p>
<h3>Errores frecuentes</h3>
<p>Usar la IA para generar materiales promocionales sin control. Simplificar en exceso los resúmenes para pacientes. Mezclar fuentes comerciales y científicas en un mismo asistente sin separación.</p>
`,
"m6-l4":`
<h3>Para entenderlo desde cero: qué es RAG</h3>
<p>La generación aumentada por recuperación consiste en buscar primero fragmentos relevantes en una base documental y dárselos al modelo como contexto, pidiéndole que responda solo con esa información y que cite de dónde la saca. Reduce las invenciones y permite verificar cada respuesta. La calidad depende mucho de cómo se dividen e indexan los documentos y de la búsqueda.</p>
<h3>Profundización: decisiones de diseño</h3>
<p>Cómo trocear los documentos (por secciones, respetando su estructura), qué metadatos guardar (versión, fecha de vigencia, producto, país), cómo combinar búsqueda semántica y por palabras clave, cuántos fragmentos recuperar, cómo obligar al modelo a citar y a abstenerse, y cómo presentar al usuario las fuentes para que las compruebe con un clic. Cada decisión se documenta porque afecta a la validación.</p>
<h3>Profundización: despliegue y proveedores</h3>
<p>Opciones típicas: modelos de un proveedor en la nube con garantías contractuales y región europea, modelos desplegados en la nube privada de la empresa, o modelos abiertos alojados internamente. Se valoran calidad, coste, control de versiones, privacidad y facilidad de validación. Muchas empresas usan varias opciones según el caso.</p>
<h3>Caso de estudio: un control de cambios de modelo</h3>
<p>Una empresa decide cambiar a una versión nueva del modelo porque es más precisa. El control de cambios incluye: evaluación de impacto, ejecución del conjunto de pruebas de referencia con la versión nueva, comparación con los criterios de aceptación, revisión de diferencias significativas por expertos, actualización de la documentación y aprobación de calidad. El cambio se implanta en una fecha concreta y queda registrado qué versión respondió a cada consulta antes y después.</p>
<h3>Errores frecuentes</h3>
<p>Indexar documentos obsoletos. No guardar la versión del documento citado. Cambiar de modelo sin pruebas de regresión.</p>
`,
"m6-l5":`
<h3>Para entenderlo desde cero: por qué medir es tan difícil</h3>
<p>Con un modelo clásico basta comparar la predicción con el valor real. Con un LLM, la respuesta es texto libre: puede ser correcta con otras palabras, parcialmente correcta o correcta pero sin fuente. Por eso se necesitan respuestas de referencia, rúbricas claras y, a menudo, varios evaluadores. Invertir en un buen conjunto de evaluación es lo más rentable de un proyecto.</p>
<h3>Profundización: tipos de pruebas</h3>
<p>Pruebas funcionales (¿responde bien a las preguntas típicas?), de robustez (¿y si la pregunta está mal escrita o es ambigua?), de abstención (¿dice que no lo sabe cuando no está en las fuentes?), de seguridad (¿resiste instrucciones maliciosas en documentos?), de sesgo y de regresión (¿sigue funcionando tras un cambio?). Cada tipo tiene sus métricas y criterios.</p>
<h3>Profundización: monitorización en producción</h3>
<p>Una vez en uso, se miden indicadores como tasa de respuestas aceptadas sin cambios, tiempo de edición, tasa de abstención, quejas de usuarios y resultados del muestreo de calidad. Se fijan umbrales que, si se superan, activan una revisión. También se vigilan cambios en el tipo de preguntas o en los documentos que puedan afectar al desempeño.</p>
<h3>Caso de estudio: un conjunto de evaluación</h3>
<p>Para un asistente regulatorio se crea un conjunto de 200 preguntas: 120 frecuentes, 40 difíciles, 20 ambiguas y 20 sin respuesta en los documentos. Dos especialistas acuerdan la respuesta de referencia y la fuente. Se miden corrección, fidelidad, exactitud de la cita y abstención. Un LLM evaluador se calibra comparando sus juicios con los de los especialistas en 50 preguntas antes de usarlo en el resto. Los resultados se documentan en el informe de validación.</p>
<h3>Errores frecuentes</h3>
<p>Evaluar con pocas preguntas fáciles. Usar las mismas preguntas para ajustar y para validar. No medir la abstención.</p>
`
});
Q2.m6=[
{q:"¿Por qué un LLM puede generar texto plausible pero falso?",o:["Porque consulta una base de verdades","Porque genera la continuación más probable sin garantía de veracidad","Porque está mal instalado","No puede"],a:1,e:"Por eso se combina con RAG, instrucciones y revisión."},
{q:"¿Qué criterio NO está en la matriz de priorización documental?",o:["Volumen anual","Estandarización","Coste de un error","Color de la plantilla"],a:3,e:"Volumen, horas, estandarización, fuentes, coste de error y carga regulatoria."},
{q:"¿Qué herramienta NO debería tener un agente en pharma?",o:["Buscar en el gestor documental","Crear una tarea de revisión","Enviar documentos a una agencia","Leer un documento"],a:2,e:"Las acciones con efecto requieren aprobación humana."},
{q:"¿Qué debe hacer un agente ante fuentes contradictorias?",o:["Elegir una al azar","Señalar la contradicción","Inventar una tercera","Ignorarlas"],a:1,e:"La decisión la toma una persona."},
{q:"¿Qué controlan los sistemas RIM?",o:["Los trámites e información regulatoria","La fabricación","Los ensayos","Las ventas"],a:0,e:"Regulatory Information Management."},
{q:"¿Qué hay que actualizar cuando cambia la ficha técnica en la UE?",o:["Nada más","Todas las versiones lingüísticas, el prospecto y a menudo el etiquetado","Solo la versión inglesa","Solo la web"],a:1,e:"Es una tarea adecuada para IA con revisión."},
{q:"¿Qué es la inteligencia regulatoria?",o:["Espiar a la competencia","Seguir publicaciones de las agencias y valorar su impacto","Un tipo de IA","Un comité"],a:1,e:"Un sistema puede vigilar, resumir y proponer valoraciones."},
{q:"¿Dónde gana más tiempo el equipo al responder una lista de preguntas?",o:["En la firma","En la búsqueda y organización","En el envío","En ninguna fase"],a:1,e:"Los especialistas completan y validan."},
{q:"¿Qué comprueba la revisión regulatoria de un material?",o:["El diseño gráfico","La coherencia con la ficha técnica","El presupuesto","El idioma"],a:1,e:"Médica: exactitud; legal: normas; regulatoria: ficha técnica."},
{q:"¿Qué riesgo tienen los LLM al simplificar para pacientes?",o:["Ninguno","Omitir matices o exagerar beneficios","Ser demasiado técnicos","Tardar mucho"],a:1,e:"Hay que revisarlos con criterios claros."},
{q:"¿Qué separación debe respetar un asistente de Medical Affairs?",o:["Entre idiomas","Entre lo científico y lo comercial","Entre países","Ninguna"],a:1,e:"No deben mezclarse fuentes sin control."},
{q:"En la prerevisión del material de 12 páginas, ¿qué detectó el sistema?",o:["Nada","Discrepancias con referencias, un término no permitido y una indicación fuera de ficha técnica","Solo faltas de ortografía","El precio"],a:1,e:"El comité lo resolvió en una ronda."},
{q:"¿De qué depende mucho la calidad de un RAG?",o:["Del color","De cómo se trocean e indexan los documentos y de la búsqueda","Del número de usuarios","Del idioma del modelo"],a:1,e:"Cada decisión de diseño se documenta."},
{q:"¿Qué metadatos conviene guardar al indexar?",o:["Ninguno","Versión, vigencia, producto y país","Solo el título","El autor de la web"],a:1,e:"Permiten citar con precisión."},
{q:"¿Qué incluye el control de cambios de un modelo?",o:["Cambiarlo sin más","Evaluación de impacto, pruebas de referencia, revisión y aprobación de calidad","Solo avisar a usuarios","Nada"],a:1,e:"Y registrar qué versión respondió en cada momento."},
{q:"¿Qué es una prueba de abstención?",o:["Comprobar que el sistema dice que no lo sabe cuando no está en las fuentes","Apagar el sistema","No hacer pruebas","Medir la velocidad"],a:0,e:"Evita respuestas inventadas."},
{q:"¿Qué es una prueba de regresión?",o:["Comprobar que el sistema sigue funcionando tras un cambio","Volver a una versión antigua","Medir costes","Formar usuarios"],a:0,e:"Imprescindible al cambiar modelo o prompts."},
{q:"¿Qué indicador de producción es útil?",o:["El logotipo","La tasa de respuestas aceptadas sin cambios","El número de reuniones","Las vacaciones"],a:1,e:"Junto al tiempo de edición y el muestreo de calidad."},
{q:"¿Cómo se calibró el LLM evaluador en el caso de estudio?",o:["No se calibró","Comparando sus juicios con los de especialistas en 50 preguntas","Con el precio","Con otro LLM"],a:1,e:"Antes de usarlo en el resto."},
{q:"¿Qué error de evaluación es frecuente?",o:["Usar muchas preguntas difíciles","Usar las mismas preguntas para ajustar y validar","Medir la abstención","Documentar"],a:1,e:"Infla artificialmente los resultados."}
];
