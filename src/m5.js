M.push({
id:"m5",
t:"Fabricación, calidad y Pharma 4.0",
d:"Cómo funciona una planta regulada y qué exige la normativa para introducir IA en ella.",
l:[
{id:"m5-l1",t:"La planta GMP y el sistema de calidad",b:`
<p>Una planta farmacéutica produce bajo GMP, que en la UE recoge el volumen 4 de EudraLex. Todo está pensado para que cada lote tenga la calidad prevista y se pueda demostrar.</p>
<h3>El ciclo de un lote</h3>
<p>Recepción y análisis de materias primas, fabricación siguiendo un registro de lote (cada paso documentado), controles durante el proceso, análisis del producto terminado en el laboratorio de control de calidad, revisión de la documentación y certificación por la persona cualificada antes de la liberación.</p>
<h3>El sistema de calidad farmacéutico</h3>
<p>Descrito en ICH Q10. Sus elementos clave son: <strong>desviaciones</strong> (cualquier cosa que no sale como estaba previsto, que se investiga), <strong>CAPA</strong> (acciones correctivas y preventivas tras investigar la causa raíz), <strong>control de cambios</strong> (ningún cambio se hace sin evaluar su impacto y aprobarlo), <strong>revisión de calidad de producto</strong> anual y <strong>revisión por la dirección</strong>.</p>
<h3>Calidad por diseño</h3>
<p>ICH Q8 propone entender el proceso para definir los atributos críticos de calidad del producto y los parámetros críticos del proceso que los afectan, con un espacio de diseño dentro del cual el proceso es fiable. ICH Q9 aporta la gestión de riesgos que prioriza dónde controlar más.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Una tableta sale con dureza fuera de especificación. Se abre una desviación, se investiga la causa (por ejemplo, humedad del granulado), se define una CAPA (control más estricto de humedad) y se hace un control de cambios si se modifica el proceso. Cada paso deja documentos. Un sistema de IA que ayude a investigar causas raíz entra en este circuito.</div>
<h3>Pharma 4.0</h3>
<p>Es la adaptación de la industria 4.0 al entorno regulado: digitalización de registros de lote, integración de sensores, datos en tiempo real, analítica avanzada y, cada vez más, IA. La particularidad es que todo debe seguir siendo validado y trazable.</p>
<h3>Ideas clave</h3>
<p>Desviación, CAPA y control de cambios son el vocabulario diario de calidad. Cualquier propuesta en planta debe explicar cómo encaja en estos procesos.</p>
`},
{id:"m5-l2",t:"Casos de uso de IA en planta y laboratorio",b:`
<p>La fabricación genera muchos datos de proceso y mucha documentación. Estos son los casos más habituales.</p>
<h3>Mantenimiento predictivo</h3>
<p>Modelos que analizan vibraciones, temperaturas o consumos de los equipos para anticipar fallos y planificar el mantenimiento antes de que se pare la línea o se pierda un lote. Suele ser un buen primer proyecto porque el impacto en calidad es indirecto.</p>
<h3>Tecnología analítica de procesos (PAT)</h3>
<p>Medir atributos de calidad durante la fabricación (por ejemplo, con espectroscopia en línea) en vez de esperar al análisis final. Los modelos quimiométricos y de ML convierten la señal del sensor en una estimación del atributo. Permite controlar el proceso en tiempo real y, en algunos casos, la liberación en tiempo real.</p>
<h3>Inspección visual</h3>
<p>Visión artificial para detectar partículas, grietas o defectos de llenado en viales, jeringas y comprimidos. Es un caso de alto impacto en calidad, porque el modelo decide si una unidad se rechaza, y por tanto requiere validación exigente.</p>
<h3>Predicción de rendimiento y gemelos de proceso</h3>
<p>Modelos que predicen el rendimiento o la calidad de un lote a partir de parámetros de proceso y materias primas, para ajustar a tiempo. Los gemelos digitales de proceso simulan la planta para probar cambios.</p>
<h3>Calidad documental</h3>
<p>Búsqueda semántica en procedimientos (SOP), análisis de tendencias en desviaciones, ayuda a redactar investigaciones y CAPA, revisión de registros de lote electrónicos para detectar errores. Aquí brillan los LLM, normalmente como apoyo no crítico con revisión humana.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un técnico pregunta "¿qué hago si el pH del tampón está fuera de rango antes de la filtración?". Un asistente RAG responde citando la sección exacta del SOP vigente y su versión. Si el SOP cambia, el índice debe actualizarse con control de cambios; si no, el asistente podría citar una versión obsoleta, que es un problema GMP.</div>
<h3>Ideas clave</h3>
<p>Clasifica cada caso según su impacto en la calidad: indirecto (mantenimiento, búsqueda), de apoyo a una decisión humana (investigación de desviaciones) o de decisión directa (rechazo de unidades). El esfuerzo de validación crece en ese orden.</p>
`},
{id:"m5-l3",t:"Validación: GAMP 5, CSA y Anexo 11",b:`
<p>Validar es demostrar con evidencia documentada que un sistema hace de forma fiable lo que se pretende. En pharma es obligatorio para sistemas GxP.</p>
<h3>GAMP 5</h3>
<p>La guía de ISPE, en su segunda edición de 2022, es el marco de referencia de la industria. Su idea central es un enfoque basado en el riesgo y en el ciclo de vida: especificar requisitos, evaluar riesgos, verificar en proporción al riesgo, operar con control y retirar el sistema ordenadamente. Clasifica el software por categorías: 1 (infraestructura), 3 (software estándar no configurado), 4 (configurado) y 5 (desarrollado a medida). Cuanto más alta la categoría, más esfuerzo de verificación.</p>
<h3>Documentos típicos</h3>
<p>Plan de validación, especificación de requisitos de usuario (URS), evaluación de riesgos, especificaciones funcionales y de diseño, pruebas (a menudo llamadas IQ, OQ y PQ: instalación, operación y desempeño), matriz de trazabilidad entre requisitos y pruebas, e informe de validación.</p>
<h3>CSA</h3>
<p>Computer Software Assurance es el enfoque que impulsa la FDA, publicado en borrador de guía en 2022. Pide centrar el esfuerzo en las funciones de alto riesgo, usar pruebas no guionizadas donde el riesgo es bajo y evitar documentación que no aporta. Es compatible con GAMP 5.</p>
<h3>Anexo 11 y Part 11</h3>
<p>El Anexo 11 de las GMP europeas regula los sistemas informatizados: validación, integridad de datos, audit trail, seguridad, gestión de proveedores y continuidad. En 2025 la Comisión Europea consultó una revisión a fondo. En EE. UU., 21 CFR Part 11 regula registros y firmas electrónicas.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Para un asistente de SOP, un requisito podría ser "el sistema cita siempre la sección y versión del SOP de la que obtiene la respuesta". Su prueba: 100 preguntas de referencia, y el criterio de aceptación "el 100 % de las respuestas incluye cita y el 95 % de las citas son correctas". Ese requisito, su riesgo y su prueba quedan enlazados en la matriz de trazabilidad.</div>
<h3>Ideas clave</h3>
<p>La validación de IA reutiliza la lógica de siempre (requisitos, riesgo, pruebas, trazabilidad) y añade lo propio del modelo: datos de entrenamiento y prueba, métricas y monitorización del desempeño en el tiempo.</p>
`},
{id:"m5-l4",t:"El Anexo 22 y la guía GAMP de IA",b:`
<p>Europa está creando el primer marco GMP específico para IA. Es un tema muy reciente, así que comprueba su estado cuando estudies esta lección.</p>
<h3>El borrador del Anexo 22</h3>
<p>En julio de 2025 la Comisión Europea abrió consulta sobre un nuevo Anexo 22 de IA, junto con la revisión del Anexo 11 y del capítulo 4 (documentación). Se aplica a modelos que se usan en la fabricación de principios activos y medicamentos, cuando afectan a la seguridad del paciente, la calidad del producto o la integridad de los datos.</p>
<h3>Qué pide</h3>
<p>Definir con detalle el <strong>uso previsto</strong> del modelo, incluidos los datos de entrada esperados y su variabilidad. Fijar <strong>métricas de desempeño</strong> y criterios de aceptación de antemano. Controlar la <strong>calidad e independencia de los datos</strong> de prueba respecto a los de entrenamiento. Aportar <strong>explicabilidad</strong> y medidas de confianza cuando proceda. Y tras la puesta en marcha, <strong>monitorizar</strong> el desempeño, tratando cambios del modelo o de su entorno mediante control de cambios.</p>
<h3>Modelos estáticos y la IA generativa</h3>
<p>El borrador cubre modelos estáticos, cuyos parámetros no cambian durante el uso, con resultados deterministas. Excluía de las aplicaciones críticas los modelos dinámicos (que aprenden en uso), los probabilísticos y la IA generativa o los LLM. Para usos no críticos los admite con un humano cualificado responsable de revisar.</p>
<h3>La evolución</h3>
<p>La consulta mostró apoyo a abrir la puerta a la IA generativa con controles. En junio de 2026 la EMA organizó un taller con reguladores, industria y expertos que exploró un enfoque neutral respecto a la tecnología, basado en el riesgo de cada uso y en el ciclo de vida, con controles de prevención, detección, contención y alternativa, supervisión humana y gobierno de proveedores. Su informe no es todavía el texto final.</p>
<h3>La guía GAMP de IA</h3>
<p>ISPE publicó en julio de 2025 su guía GAMP de Inteligencia Artificial, de unas 290 páginas, que adapta GAMP 5 a sistemas con IA. Es de pago (1.125 dólares para no socios), pero ISPE publica artículos abiertos que resumen sus conceptos.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un LLM que resume informes de desviación para que el técnico los revise es un uso no crítico con humano en el circuito, admisible incluso en el borrador restrictivo. Un modelo de visión que rechaza viales es crítico y estático: necesita uso previsto, métricas fijadas, datos de prueba independientes, validación y monitorización. Un LLM que decidiera la liberación de un lote quedaría excluido en el borrador.</div>
<h3>Ideas clave</h3>
<p>Para cualquier caso en planta, responde tres preguntas: ¿es crítico para GMP?, ¿el modelo es estático?, ¿hay un humano que revisa? Con esas respuestas sabes qué exigencia aplica.</p>
`}
],
q:[
{q:"¿Dónde se recogen las GMP de la UE?",o:["EudraLex volumen 4","ICH E6","21 CFR Part 11","GVP módulo VI"],a:0,e:"EudraLex volumen 4."},
{q:"¿Qué guía ICH describe el sistema de calidad farmacéutico?",o:["Q8","Q9","Q10","E9"],a:2,e:"ICH Q10."},
{q:"¿Qué es una CAPA?",o:["Un tipo de lote","Acción correctiva y preventiva","Un análisis de laboratorio","Un registro de firma"],a:1,e:"Se define tras investigar la causa raíz."},
{q:"¿Qué garantiza el control de cambios?",o:["Que ningún cambio se hace sin evaluar su impacto y aprobarlo","Que no haya cambios nunca","Que los cambios sean rápidos","Que los decida el proveedor"],a:0,e:"Es un pilar del sistema de calidad."},
{q:"¿Quién certifica cada lote antes de liberarlo?",o:["El jefe de producción","La persona cualificada","El auditor externo","La agencia"],a:1,e:"La persona cualificada (QP)."},
{q:"¿Qué propone ICH Q8?",o:["Calidad por diseño","Notificación de casos","Formato CTD","Buena práctica clínica"],a:0,e:"Entender el proceso y definir el espacio de diseño."},
{q:"¿Qué es PAT?",o:["Medir atributos de calidad durante la fabricación","Un tipo de patente","Un comité","Un formato de datos"],a:0,e:"Process Analytical Technology."},
{q:"¿Qué caso de uso tiene mayor impacto directo en calidad?",o:["Mantenimiento predictivo","Búsqueda en SOP","Inspección visual que rechaza unidades","Resumen de reuniones"],a:2,e:"El modelo decide sobre el producto."},
{q:"¿Qué riesgo GMP tiene un asistente RAG sobre SOP?",o:["Ninguno","Citar una versión obsoleta del procedimiento","Ser demasiado rápido","Usar demasiada memoria"],a:1,e:"El índice debe mantenerse con control de cambios."},
{q:"¿En qué año se publicó la segunda edición de GAMP 5?",o:["2008","2015","2022","2026"],a:2,e:"GAMP 5 segunda edición, 2022."},
{q:"¿Qué categoría GAMP corresponde al software a medida?",o:["1","3","4","5"],a:3,e:"Categoría 5."},
{q:"¿Qué es la URS?",o:["Especificación de requisitos de usuario","Un informe de seguridad","Un registro de lote","Una prueba de rendimiento"],a:0,e:"User Requirements Specification."},
{q:"¿Qué enlaza la matriz de trazabilidad?",o:["Requisitos con pruebas","Lotes con clientes","Usuarios con contraseñas","Modelos con proveedores"],a:0,e:"Demuestra que cada requisito se ha verificado."},
{q:"¿Qué promueve CSA?",o:["Más documentación en todo","Centrar el esfuerzo en las funciones de alto riesgo","No validar","Validar solo hardware"],a:1,e:"Computer Software Assurance, impulsado por la FDA."},
{q:"¿Qué regula el Anexo 11?",o:["Sistemas informatizados en GMP","Ensayos clínicos","Precios","Farmacovigilancia"],a:0,e:"Anexo 11 de las GMP de la UE."},
{q:"¿Cuándo abrió la Comisión Europea la consulta del Anexo 22?",o:["Julio de 2025","Enero de 2023","Diciembre de 2026","Marzo de 2024"],a:0,e:"Julio de 2025, junto con Anexo 11 y capítulo 4."},
{q:"¿Qué tipo de modelos cubre el borrador del Anexo 22?",o:["Modelos estáticos","Solo LLM","Solo modelos que aprenden en uso","Ninguno"],a:0,e:"Modelos cuyos parámetros no cambian durante el uso."},
{q:"En el borrador del Anexo 22, la IA generativa en aplicaciones críticas...",o:["Estaba recomendada","Quedaba excluida","Era obligatoria","No se mencionaba"],a:1,e:"Se admitía solo en usos no críticos con humano responsable."},
{q:"¿Qué enfoque exploró el taller de la EMA de junio de 2026?",o:["Prohibir toda IA","Neutral a la tecnología y basado en el riesgo de cada uso","Aprobar cualquier LLM","Eliminar la validación"],a:1,e:"Con controles de ciclo de vida y supervisión humana."},
{q:"¿Cómo debe tratarse el reentrenamiento de un modelo en GMP?",o:["Como mantenimiento rutinario sin registro","Mediante control de cambios","No está permitido nunca","Lo decide el proveedor"],a:1,e:"Un cambio en el modelo puede afectar a su desempeño validado."}
]
});
