Object.assign(X,{
"m4-l1":`
<h3>Para entenderlo desde cero: conceptos básicos de seguridad</h3>
<p>Un <strong>acontecimiento adverso</strong> es cualquier problema de salud que aparece en una persona que toma un medicamento, tenga o no relación con él. Una <strong>reacción adversa</strong> es una respuesta nociva y no intencionada a un medicamento, es decir, cuando se sospecha relación causal. Una reacción es <strong>esperada</strong> si está descrita en la ficha técnica, e <strong>inesperada</strong> si no lo está. Estos conceptos determinan qué se notifica, en qué plazo y cómo se evalúa.</p>
<h3>Profundización: documentos clave del sistema</h3>
<p>El <strong>documento maestro del sistema de farmacovigilancia</strong> (PSMF) describe cómo se organiza el sistema de la empresa: personas, procesos, bases de datos, proveedores, auditorías. El <strong>plan de gestión de riesgos</strong> (RMP) describe los riesgos importantes identificados y potenciales, la información que falta y las medidas para gestionarlos. El <strong>informe periódico de seguridad</strong> (PSUR) evalúa periódicamente el balance beneficio-riesgo con toda la información acumulada. Los tres son documentos largos, regulados y actualizados con frecuencia.</p>
<h3>Profundización: medidas de minimización de riesgos</h3>
<p>Cuando se identifica un riesgo, las medidas pueden ir desde actualizar la ficha técnica y el prospecto hasta materiales educativos para profesionales y pacientes, programas de acceso controlado o, en casos extremos, la suspensión o retirada. También se usan comunicaciones directas a profesionales sanitarios para informar de nuevos riesgos importantes.</p>
<h3>Caso de estudio: un canal digital y la farmacovigilancia</h3>
<p>Una empresa lanza un chatbot de información para pacientes. Antes de lanzarlo, farmacovigilancia exige que el sistema detecte cualquier mención de posible reacción adversa, la registre con la conversación completa y la envíe al equipo de seguridad en el día. Además, el chatbot debe indicar al paciente que consulte a su médico ante cualquier problema. Se prueba con conversaciones simuladas que incluyen menciones indirectas ("desde que tomo esto duermo fatal") para comprobar que no se escapan casos.</p>
<h3>Errores frecuentes</h3>
<p>Diseñar canales digitales sin pensar en la farmacovigilancia. Confundir acontecimiento adverso con reacción adversa. Olvidar que la literatura científica también es una fuente obligatoria de casos.</p>
`,
"m4-l2":`
<h3>Para entenderlo desde cero: qué contiene un caso</h3>
<p>Un caso completo incluye datos del paciente (edad, sexo, otras enfermedades), del notificador, de los medicamentos (sospechosos y concomitantes, dosis, fechas), de las reacciones (descripción, fechas, desenlace), pruebas relevantes y una narrativa que cuenta lo ocurrido en orden cronológico. Rara vez llega completo: el equipo hace seguimiento para obtener la información que falta.</p>
<h3>Profundización: la codificación MedDRA</h3>
<p>MedDRA tiene cinco niveles jerárquicos: términos de nivel más bajo (los más cercanos a cómo se expresa el notificador), términos preferentes, términos de nivel alto, grupos de términos de nivel alto y clases de órganos del sistema. El codificador elige el término de nivel más bajo que mejor refleja lo notificado, y de ahí se derivan los demás niveles. Existen también consultas normalizadas (SMQ), agrupaciones de términos para buscar casos de un mismo tipo de problema. La codificación coherente es esencial para detectar señales.</p>
<h3>Profundización: evaluación de causalidad</h3>
<p>Para valorar si un medicamento pudo causar una reacción se consideran la secuencia temporal, si la reacción mejora al retirar el medicamento, si reaparece al reintroducirlo, si hay explicaciones alternativas y si es un efecto conocido. Existen métodos estructurados para hacerlo. Es una evaluación médica que la IA puede apoyar resumiendo la información, pero no sustituir.</p>
<h3>Caso de estudio: medir un sistema de triaje</h3>
<p>Un sistema clasifica los casos entrantes en graves y no graves para priorizar. En la validación se usan mil casos ya evaluados por expertos. Se exige una sensibilidad muy alta para los casos graves, aceptando más falsos positivos (casos no graves marcados como graves), porque el coste de no detectar un caso grave es mucho mayor. Además, todos los casos pasan después por revisión humana: el triaje solo ordena la cola de trabajo.</p>
<h3>Errores frecuentes</h3>
<p>Optimizar la exactitud media en lugar de la sensibilidad para casos graves. Dejar que la IA decida la causalidad. Perder la fecha de recepción, que marca el inicio del plazo legal.</p>
`,
"m4-l3":`
<h3>Para entenderlo desde cero: por qué se necesita estadística</h3>
<p>Las bases de notificaciones contienen millones de casos de miles de medicamentos. Es imposible revisarlos uno a uno buscando patrones. Los métodos de desproporcionalidad ayudan a encontrar las combinaciones medicamento-reacción que aparecen más de lo esperado, para que los expertos revisen primero las más llamativas. Son herramientas de cribado, no de diagnóstico.</p>
<h3>Profundización: otras fuentes para señales</h3>
<p>Además de las notificaciones espontáneas, las señales pueden surgir de ensayos clínicos, estudios observacionales, literatura, datos de vida real o información de otras autoridades. En la UE, la EMA y los Estados miembros vigilan EudraVigilance de forma regular, y los titulares también deben vigilar sus datos. Las señales validadas se debaten en el PRAC, que puede recomendar actualizar la ficha técnica u otras medidas.</p>
<h3>Profundización: el papel de los LLM en señales</h3>
<p>Los LLM pueden ayudar a resumir los casos de una señal, extraer patrones de las narrativas (tiempo hasta el inicio, desenlace, factores de riesgo), buscar y resumir literatura relevante y redactar borradores del informe de evaluación. Todo ello acelera el trabajo del evaluador, que debe comprobar las fuentes y decidir.</p>
<h3>Caso de estudio: práctica con datos públicos</h3>
<p>Con la API pública de notificaciones de la FDA puedes construir tu propia tabla 2x2 para un medicamento y una reacción, calcular PRR y ROR con sus intervalos de confianza y comparar el resultado con lo que dice la ficha técnica. Si la reacción ya figura como conocida y obtienes una desproporción alta, tu cálculo es coherente. Si obtienes una desproporción para algo no descrito, recuerda las limitaciones: puede deberse a sesgos de notificación o a la enfermedad tratada.</p>
<h3>Errores frecuentes</h3>
<p>Presentar un PRR alto como prueba de daño. Ignorar el sesgo de notificación por noticias en los medios. No considerar que la enfermedad tratada puede explicar la reacción.</p>
`,
"m4-l4":`
<h3>Para entenderlo desde cero: ensayo frente a vida real</h3>
<p>Un ensayo clínico responde a la pregunta "¿funciona este medicamento en condiciones controladas?". La vida real responde a "¿qué pasa cuando lo usan pacientes reales, con otras enfermedades y otros tratamientos, en la práctica habitual?". Ambas preguntas son necesarias. Los ensayos tienen alta validez interna; la vida real aporta representatividad y seguimiento a largo plazo.</p>
<h3>Profundización: el catálogo europeo de fuentes y estudios</h3>
<p>La EMA y la red de agencias mantienen un catálogo público de fuentes de datos de vida real y de estudios realizados con ellas. Permite saber qué bases existen, qué contienen y qué estudios se han hecho, y es útil para planificar un estudio o un proyecto de datos.</p>
<h3>Profundización: emulación de ensayo diana</h3>
<p>La idea es diseñar el análisis observacional como si fuera un ensayo: definir criterios de elegibilidad, el momento de inicio del seguimiento, las estrategias de tratamiento a comparar, el desenlace y el análisis, igual que en un protocolo. Esto evita errores frecuentes, como empezar a contar el seguimiento en momentos distintos para cada grupo. Es una buena práctica cada vez más exigida por agencias y revistas.</p>
<h3>Caso de estudio: IA para preparar datos de vida real</h3>
<p>Un estudio de efectividad necesita variables que solo están en informes de radiología y en notas. Se usa un LLM para extraer esas variables con citas a la frase de origen, se valida la extracción contra una muestra revisada por clínicos y se documenta la tasa de error. El análisis estadístico incluye un análisis de sensibilidad que tiene en cuenta los posibles errores de extracción. La metodología se describe en el protocolo antes de ejecutar el estudio.</p>
<h3>Errores frecuentes</h3>
<p>Comparar tratados y no tratados sin ajustar. Usar variables extraídas por IA sin medir su error. Elegir el análisis después de ver los resultados.</p>
`
});
Q2.m4=[
{q:"¿Qué es un acontecimiento adverso?",o:["Una reacción con causalidad probada","Cualquier problema de salud en alguien que toma un medicamento, tenga o no relación","Un error de fabricación","Una queja comercial"],a:1,e:"La reacción adversa implica sospecha de relación causal."},
{q:"¿Cuándo es inesperada una reacción adversa?",o:["Cuando es grave","Cuando no está descrita en la ficha técnica","Cuando la notifica un paciente","Siempre"],a:1,e:"La esperabilidad se mide contra la información de referencia aprobada."},
{q:"¿Qué documento describe cómo se organiza el sistema de farmacovigilancia de la empresa?",o:["PSUR","PSMF","CSR","SmPC"],a:1,e:"El documento maestro del sistema."},
{q:"¿Qué describe el RMP?",o:["Los precios","Los riesgos importantes, la información que falta y las medidas para gestionarlos","Los ensayos de fase I","La fabricación"],a:1,e:"El plan de gestión de riesgos."},
{q:"¿Qué debe hacer un chatbot para pacientes respecto a la farmacovigilancia?",o:["Nada","Detectar menciones de posibles reacciones adversas y enviarlas a seguridad","Diagnosticar","Recomendar dosis"],a:1,e:"Incluidas las menciones indirectas."},
{q:"¿Cuántos niveles jerárquicos tiene MedDRA?",o:["Tres","Cinco","Siete","Dos"],a:1,e:"De término de nivel más bajo a clase de órganos del sistema."},
{q:"¿Qué son las SMQ?",o:["Agrupaciones de términos MedDRA para buscar casos de un mismo tipo de problema","Un tipo de informe","Una agencia","Un formato de envío"],a:0,e:"Consultas normalizadas MedDRA."},
{q:"¿Qué se considera al evaluar causalidad?",o:["El precio","Secuencia temporal, retirada, reintroducción y explicaciones alternativas","El nombre del notificador","El idioma"],a:1,e:"Es una evaluación médica estructurada."},
{q:"En un sistema de triaje de gravedad, ¿qué se acepta para no perder casos graves?",o:["Más falsos negativos","Más falsos positivos","Menos revisión humana","Nada"],a:1,e:"No detectar un caso grave es mucho más costoso."},
{q:"¿Qué marca el inicio del plazo legal de un caso?",o:["La fecha de recepción","La fecha de evaluación médica","La fecha de envío","La fecha de la reacción"],a:0,e:"Perderla es un error grave."},
{q:"¿Para qué sirven los métodos de desproporcionalidad?",o:["Para diagnosticar","Para cribar combinaciones que aparecen más de lo esperado","Para fijar precios","Para autorizar"],a:1,e:"Los expertos revisan primero las más llamativas."},
{q:"¿Quién debate las señales validadas en la UE?",o:["El CHMP solo","El PRAC","La Comisión de Precios","El fabricante"],a:1,e:"Puede recomendar actualizar la ficha técnica u otras medidas."},
{q:"¿Qué puede hacer un LLM en la gestión de señales?",o:["Decidir la acción regulatoria","Resumir casos y literatura y redactar borradores para el evaluador","Retirar el medicamento","Nada"],a:1,e:"El evaluador comprueba las fuentes y decide."},
{q:"Si obtienes una desproporción alta para algo no descrito en la ficha técnica, ¿qué debes recordar?",o:["Que es un daño probado","Que puede deberse a sesgos de notificación o a la enfermedad tratada","Que hay que publicarlo","Nada"],a:1,e:"La desproporción es una hipótesis."},
{q:"¿Qué aporta la vida real frente al ensayo?",o:["Mayor validez interna","Representatividad y seguimiento a largo plazo","Aleatorización","Doble ciego"],a:1,e:"Los ensayos tienen alta validez interna."},
{q:"¿Qué permite el catálogo europeo de fuentes y estudios de vida real?",o:["Saber qué bases existen y qué estudios se han hecho","Comprar datos","Autorizar medicamentos","Publicar precios"],a:0,e:"Lo mantienen la EMA y la red de agencias."},
{q:"¿Qué es la emulación de ensayo diana?",o:["Hacer un ensayo real","Diseñar el análisis observacional como si fuera un ensayo","Simular datos","Copiar un protocolo"],a:1,e:"Evita errores como empezar el seguimiento en momentos distintos."},
{q:"¿Qué se hizo con las variables extraídas por LLM en el caso de estudio?",o:["Usarlas sin medir","Validar contra una muestra clínica y hacer análisis de sensibilidad","Borrarlas","Publicarlas"],a:1,e:"Se midió y documentó la tasa de error."},
{q:"¿Qué es un error metodológico en vida real?",o:["Preespecificar el análisis","Elegir el análisis después de ver los resultados","Ajustar por confusión","Usar comparador activo"],a:1,e:"Debe definirse en el protocolo antes."},
{q:"¿Qué medida de minimización puede usarse además de actualizar la ficha técnica?",o:["Materiales educativos para profesionales y pacientes","Subir el precio","Cambiar el logotipo","Nada"],a:0,e:"También comunicaciones directas a profesionales o acceso controlado."}
];
