M.push({
id:"m4",
t:"Farmacovigilancia y evidencia de vida real",
d:"Cómo se vigila la seguridad de un medicamento comercializado y cómo se generan conclusiones con datos fuera de ensayos.",
l:[
{id:"m4-l1",t:"El sistema de farmacovigilancia",b:`
<p>La farmacovigilancia es la actividad de detectar, evaluar, comprender y prevenir los efectos adversos de los medicamentos. Es obligatoria por ley durante toda la vida del producto.</p>
<h3>Por qué existe</h3>
<p>Los ensayos clínicos incluyen un número limitado de pacientes durante un tiempo limitado. Algunos efectos raros, o que aparecen en poblaciones poco estudiadas, solo se detectan cuando el medicamento lo usan muchas personas. Por eso la vigilancia continúa tras la autorización.</p>
<h3>Las piezas del sistema</h3>
<p>Cada titular de autorización debe tener un sistema de farmacovigilancia descrito en un documento maestro (PSMF) y una persona cualificada responsable en la UE (QPPV). En Europa, las notificaciones se centralizan en EudraVigilance, gestionada por la EMA. El comité PRAC de la EMA evalúa los riesgos y recomienda medidas.</p>
<h3>Las guías GVP</h3>
<p>Las buenas prácticas de farmacovigilancia (GVP) se organizan en módulos. Los más relevantes para ti: el módulo VI (gestión y notificación de casos), el módulo VII (informes periódicos de seguridad, PSUR), el módulo IX (gestión de señales) y el módulo V (planes de gestión de riesgos).</p>
<h3>Fuentes de información</h3>
<p>Notificaciones espontáneas de profesionales y pacientes, casos de estudios clínicos y observacionales, literatura científica (que el titular debe revisar de forma sistemática), autoridades, socios comerciales y, en algunos casos, medios digitales que la empresa gestiona.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un paciente comenta en la web de soporte de una farmacéutica que tuvo erupción tras empezar un tratamiento. Si identifica al paciente, al notificador, el medicamento y la reacción, es un caso que debe procesarse en plazo. Un sistema de IA que analice esas comunicaciones debe detectarlo y enviarlo a farmacovigilancia; no puede "perderlo".</div>
<h3>Ideas clave</h3>
<p>Farmacovigilancia combina mucho volumen, texto libre y plazos legales. Es un área ideal para la IA, siempre que no se pierdan casos y todo sea trazable.</p>
`},
{id:"m4-l2",t:"Gestión de casos e IA",b:`
<p>El caso individual de seguridad (ICSR) es la unidad básica de trabajo. Entender su ciclo de vida te permite ver dónde automatizar.</p>
<h3>Criterios mínimos</h3>
<p>Un caso es válido para notificarse si tiene, al menos, un <strong>paciente identificable</strong>, un <strong>notificador identificable</strong>, un <strong>medicamento sospechoso</strong> y una <strong>reacción adversa</strong>. Si falta alguno, se intenta obtener la información.</p>
<h3>El ciclo del caso</h3>
<p><strong>Recepción</strong> y registro (el día de recepción cuenta para los plazos). <strong>Triaje</strong>: validez, gravedad y prioridad. <strong>Introducción de datos</strong> en la base de seguridad. <strong>Codificación</strong> con MedDRA y WHODrug. <strong>Evaluación médica</strong>: gravedad, esperabilidad (si la reacción aparece en la ficha técnica) y causalidad. <strong>Envío</strong> electrónico a las autoridades en formato ICH E2B(R3).</p>
<h3>Plazos en la UE</h3>
<p>Los casos graves se envían en 15 días naturales y los no graves en 90 días desde la recepción. Un caso es grave si causa muerte, pone en peligro la vida, requiere o prolonga hospitalización, causa discapacidad significativa, anomalía congénita, o se considera médicamente importante.</p>
<h3>Dónde aporta la IA</h3>
<p>Extracción de datos de documentos de entrada (correos, formularios, PDF, transcripciones), detección de duplicados, propuesta de codificación MedDRA, triaje de gravedad, revisión sistemática de literatura para encontrar casos y generación de borradores de narrativa. La evaluación médica de causalidad sigue siendo humana.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un sistema lee un correo de un farmacéutico y propone: paciente mujer de 64 años, medicamento sospechoso X, reacción "mareo intenso con caída", posible gravedad por hospitalización. El técnico revisa, corrige y valida. La métrica clave no es solo la exactitud media, sino la sensibilidad para casos graves: no detectar uno grave es el peor error.</div>
<h3>Ideas clave</h3>
<p>Automatiza la preparación, no la decisión. Diseña las métricas según el impacto del error, priorizando no perder casos graves ni plazos.</p>
`},
{id:"m4-l3",t:"Detección de señales",b:`
<p>Una señal es información que sugiere una posible nueva asociación causal entre un medicamento y un evento, o un aspecto nuevo de una asociación conocida, que merece investigarse.</p>
<h3>Métodos de desproporcionalidad</h3>
<p>Comparan cuántas veces se notifica una pareja medicamento-reacción frente a lo esperado según el resto de la base. Se construye una tabla 2x2:</p>
<p><strong>a</strong> = notificaciones con el medicamento X y la reacción Y. <strong>b</strong> = con X y otras reacciones. <strong>c</strong> = con otros medicamentos y la reacción Y. <strong>d</strong> = con otros medicamentos y otras reacciones.</p>
<p><strong>PRR</strong> (proportional reporting ratio) = [a/(a+b)] / [c/(c+d)]. <strong>ROR</strong> (reporting odds ratio) = (a/b) / (c/d) = (a·d)/(b·c).</p>
<div class="ej"><strong>Ejemplo práctico.</strong> a = 20, b = 980, c = 200, d = 98.800. PRR = (20/1.000) / (200/99.000) = 0,02 / 0,00202 ≈ 9,9. ROR = (20 × 98.800) / (980 × 200) ≈ 10,1. Un criterio clásico de cribado considera señal un PRR de al menos 2 con un mínimo de 3 casos y un chi-cuadrado de al menos 4. Aquí se superaría, y el caso pasaría a evaluación médica.</div>
<h3>Limitaciones</h3>
<p>Las notificaciones espontáneas no indican cuántas personas toman el medicamento, y se notifica más lo que es nuevo o mediático. Una desproporción estadística no prueba causalidad: solo prioriza qué revisar. Los métodos bayesianos (como los que usan algunas agencias) suavizan los resultados cuando hay pocos casos.</p>
<h3>El proceso de gestión de señales</h3>
<p>Detección, validación (¿hay suficiente evidencia para investigar?), análisis y priorización, evaluación y recomendación de medidas (por ejemplo, actualizar la ficha técnica). Todo debe quedar documentado según el módulo IX de GVP.</p>
<h3>Dónde aporta la IA</h3>
<p>Además de los métodos clásicos, modelos que integran varias fuentes (notificaciones, literatura, datos de vida real) y LLM que resumen la evidencia de cada señal para el evaluador. El objetivo es priorizar mejor, no decidir.</p>
<h3>Ideas clave</h3>
<p>Las señales son hipótesis. La IA ayuda a encontrarlas antes y a ordenar la evidencia, pero la conclusión requiere juicio médico y datos complementarios.</p>
`},
{id:"m4-l4",t:"Evidencia de vida real",b:`
<p>Los datos de vida real (RWD) son datos sobre la salud de los pacientes recogidos fuera de los ensayos. La evidencia de vida real (RWE) es la conclusión que se obtiene al analizarlos con métodos adecuados.</p>
<h3>Fuentes</h3>
<p>Historias clínicas electrónicas, registros de enfermedades o de productos, datos de dispensación en farmacia, datos administrativos y de aseguradoras, datos que generan los propios pacientes con dispositivos o aplicaciones.</p>
<h3>Usos</h3>
<p>Estudios de seguridad posautorización, conocimiento de la historia natural de una enfermedad, apoyo al diseño de ensayos, controles externos, evaluación de efectividad en práctica real para el acceso al mercado y, en algunos casos, apoyo a decisiones regulatorias.</p>
<h3>DARWIN EU</h3>
<p>La EMA creó la red DARWIN EU para acceder a datos de vida real de toda Europa y generar evidencia para sus comités. Trabaja con fuentes de datos convertidas a OMOP y ejecuta estudios de forma federada: el código viaja a los datos y solo vuelven resultados agregados.</p>
<h3>Retos metodológicos</h3>
<p>Datos incompletos o registrados con fines asistenciales, no de investigación. Sesgo de confusión: los pacientes que reciben un tratamiento no son comparables a los que no lo reciben. Se usan técnicas como emparejamiento por puntuación de propensión, diseños de nuevo usuario y emulación de ensayo diana (diseñar el análisis como si fuera un ensayo).</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Para estudiar si un efecto es más frecuente con un medicamento, no basta con comparar pacientes tratados y no tratados: quizá los tratados estaban más enfermos. Un buen estudio define con precisión la población, el momento de inicio, el comparador activo y ajusta por las diferencias. Los LLM pueden ayudar a extraer variables de notas clínicas, pero la metodología la define el epidemiólogo.</div>
<h3>Ideas clave</h3>
<p>La RWE es cada vez más importante para agencias y pagadores. La IA aporta en la extracción y armonización de datos; el valor del estudio depende de su diseño.</p>
`}
],
q:[
{q:"¿Por qué continúa la vigilancia tras la autorización?",o:["Por marketing","Porque los ensayos no detectan todos los efectos raros","Porque lo pide la CRO","No continúa"],a:1,e:"Los ensayos tienen pacientes y tiempo limitados."},
{q:"¿Qué es la QPPV?",o:["Un formulario","La persona cualificada responsable de farmacovigilancia en la UE","Un comité de la FDA","Un tipo de señal"],a:1,e:"Qualified Person for Pharmacovigilance."},
{q:"¿Qué base de datos centraliza las notificaciones en la UE?",o:["FAERS","EudraVigilance","CTIS","VigiBase"],a:1,e:"EudraVigilance, gestionada por la EMA."},
{q:"¿Qué comité de la EMA evalúa los riesgos de los medicamentos?",o:["CHMP","PRAC","PDCO","COMP"],a:1,e:"El PRAC es el comité de farmacovigilancia."},
{q:"¿Qué módulo GVP trata la gestión de casos?",o:["Módulo V","Módulo VI","Módulo IX","Módulo VII"],a:1,e:"GVP módulo VI."},
{q:"¿Qué módulo GVP trata la gestión de señales?",o:["Módulo IX","Módulo II","Módulo VI","Módulo I"],a:0,e:"GVP módulo IX."},
{q:"¿Cuál NO es un criterio mínimo de validez de un caso?",o:["Paciente identificable","Notificador identificable","Número de lote","Medicamento sospechoso"],a:2,e:"Los cuatro criterios son paciente, notificador, medicamento y reacción."},
{q:"¿En qué plazo se envían los casos graves en la UE?",o:["7 días","15 días","30 días","90 días"],a:1,e:"15 días naturales desde la recepción."},
{q:"¿En qué plazo se envían los casos no graves en la UE?",o:["15 días","60 días","90 días","1 año"],a:2,e:"90 días."},
{q:"¿Qué formato se usa para enviar casos electrónicamente?",o:["SDTM","ICH E2B(R3)","FHIR","eCTD"],a:1,e:"ICH E2B(R3)."},
{q:"¿Qué tarea sigue siendo humana en la gestión de casos?",o:["La detección de duplicados","La evaluación médica de causalidad","La extracción de campos","La clasificación de documentos"],a:1,e:"La causalidad requiere juicio médico."},
{q:"En un extractor de casos, ¿qué métrica es más crítica?",o:["La velocidad","La sensibilidad para casos graves","El número de campos","El coste del modelo"],a:1,e:"No detectar un caso grave es el peor error."},
{q:"¿Qué es una señal?",o:["Una causalidad probada","Información que sugiere una posible nueva asociación que merece investigarse","Una alerta del sistema informático","Un caso grave"],a:1,e:"Es una hipótesis."},
{q:"¿Cómo se calcula el ROR?",o:["(a·d)/(b·c)","a/(a+b)","(a+b)/(c+d)","a·b·c·d"],a:0,e:"ROR = (a/b)/(c/d)."},
{q:"¿Qué representa la casilla a de la tabla 2x2?",o:["Notificaciones con X y la reacción Y","Notificaciones sin X","Notificaciones con otras reacciones","El total"],a:0,e:"a = medicamento X con reacción Y."},
{q:"Un PRR alto demuestra...",o:["Causalidad","Desproporción que merece revisión","Que hay que retirar el fármaco","Un error de datos"],a:1,e:"La desproporción no prueba causalidad."},
{q:"¿Qué limitación tienen las notificaciones espontáneas?",o:["Son demasiado precisas","No indican cuántas personas toman el medicamento","Son siempre falsas","Solo existen en EE. UU."],a:1,e:"Falta el denominador y hay infranotificación."},
{q:"¿Cómo trabaja DARWIN EU?",o:["Centraliza todos los datos en Ámsterdam","De forma federada sobre fuentes en OMOP","Solo con datos de ensayos","Con encuestas"],a:1,e:"El código viaja a los datos."},
{q:"¿Qué es el sesgo de confusión en vida real?",o:["Un error de tecleo","Que los grupos comparados difieren en factores que afectan al resultado","Un fallo del modelo","Un tipo de privacidad"],a:1,e:"Los tratados y no tratados no son comparables sin ajuste."},
{q:"¿Qué técnica ayuda a controlar la confusión?",o:["Puntuación de propensión","Aumentar el tamaño de letra","Borrar datos","Usar solo un hospital"],a:0,e:"Junto con comparador activo y emulación de ensayo diana."}
]
});
