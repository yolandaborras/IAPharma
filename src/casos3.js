Object.assign(CASOS,{
m5:{id:"m5-l5",t:"Casos prácticos: IA en planta con ciberseguridad industrial",b:`
<p>En fabricación, la seguridad de los datos tiene una dimensión adicional: los sistemas de planta controlan procesos físicos. Un incidente puede afectar no solo a la información, sino a la producción y, en último término, a la calidad del medicamento y al suministro a los pacientes. Esta lección analiza casos de IA en planta con sus controles.</p>
<h3>El contexto: tecnología de operación frente a tecnología de información</h3>
<p>En una planta conviven los sistemas de información (correo, ERP, gestión documental) y los sistemas de operación (controladores de equipos, sistemas de supervisión, historiadores de proceso). Los sistemas de operación se diseñaron para funcionar de forma continua y fiable, a menudo durante muchos años, y no siempre con la seguridad moderna en mente. Por eso se protegen con segmentación de redes por niveles y un control muy estricto de las conexiones. Introducir IA suele requerir sacar datos de esos sistemas, y eso debe hacerse sin abrir caminos de entrada.</p>
<h3>Caso 1. Mantenimiento predictivo con datos de sensores</h3>
<p><strong>Arquitectura segura</strong>: los datos salen del historiador de planta hacia una zona intermedia de la red (a menudo llamada zona desmilitarizada industrial) mediante flujos de un solo sentido, y desde allí a la plataforma analítica. Ningún sistema externo puede enviar órdenes a los equipos. Las alertas del modelo llegan a las personas de mantenimiento, que deciden.</p>
<p><strong>Riesgo controlado</strong>: aunque la plataforma analítica se viera comprometida, no podría actuar sobre la planta.</p>
<h3>Caso 2. Inspección visual con IA en la línea</h3>
<p><strong>Arquitectura segura</strong>: el modelo se ejecuta localmente en el equipo de inspección o en un servidor de la línea, sin depender de la nube para decidir. Las imágenes se guardan para trazabilidad en el entorno validado. Las actualizaciones del modelo pasan por control de cambios y se instalan de forma controlada, nunca automáticamente desde internet.</p>
<p><strong>Integridad</strong>: proteger el modelo y su configuración frente a cambios no autorizados, porque una manipulación podría dejar pasar defectos.</p>
<h3>Caso 3. Asistente de procedimientos para técnicos</h3>
<p><strong>Arquitectura segura</strong>: el asistente se ejecuta en la red corporativa, no en la de control. Indexa solo SOP aprobados y vigentes. Los técnicos acceden con su identidad y desde dispositivos gestionados.</p>
<p><strong>Integridad</strong>: el índice se actualiza mediante control de cambios para que nunca cite versiones obsoletas, y las fuentes están protegidas frente a la introducción de documentos no aprobados (que sería una forma de envenenamiento).</p>
<h3>Caso 4. Optimización de parámetros de proceso</h3>
<p><strong>Arquitectura segura</strong>: el modelo recomienda ajustes, pero los cambios los introduce una persona autorizada dentro del espacio de diseño aprobado y con los registros GMP correspondientes. Un sistema que cambiara parámetros automáticamente sería crítico y, si además fuera adaptativo, quedaría fuera de lo admitido en el borrador del Anexo 22.</p>
<p><strong>Riesgo</strong>: una recomendación manipulada o errónea; se mitiga con límites, validación y revisión humana.</p>
<h3>Datos confidenciales de fabricación</h3>
<p>Los procesos de fabricación, especialmente en biológicos, son secretos empresariales muy valiosos. Compartir datos de proceso con proveedores de IA o en proyectos con terceros requiere acuerdos de confidencialidad, minimizar los datos compartidos y, cuando sea posible, anonimizar nombres de productos y equipos.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un proveedor ofrece una solución de mantenimiento predictivo que necesita conectarse a los equipos con acceso remoto permanente para "actualizar el modelo". El equipo de ciberseguridad industrial lo rechaza: propone que el proveedor reciba datos por un flujo de salida, entrene en su entorno y entregue modelos que se instalan localmente tras pasar control de cambios. El proyecto sigue adelante sin abrir una puerta permanente a la planta.</div>
<h3>Ideas clave</h3>
<p>En planta, la IA debe sacar datos sin abrir caminos de entrada, decidir localmente cuando afecta a la calidad, no actuar automáticamente sobre el proceso y proteger la integridad de modelos y fuentes. La colaboración con ciberseguridad industrial es imprescindible desde el principio.</p>
`,q:[
{q:"¿Por qué los sistemas de operación de planta requieren protección especial?",o:["Porque son nuevos","Porque controlan procesos físicos y a menudo no se diseñaron con seguridad moderna","Porque no tienen datos","No la requieren"],a:1,e:"Se protegen con segmentación y control estricto de conexiones."},
{q:"¿Cómo deben salir los datos de planta hacia la plataforma analítica?",o:["Con acceso bidireccional abierto","Mediante flujos de un solo sentido hacia una zona intermedia","Por correo","No pueden salir"],a:1,e:"Ningún sistema externo debe poder enviar órdenes a los equipos."},
{q:"¿Dónde conviene ejecutar el modelo de inspección visual?",o:["Siempre en la nube","Localmente en la línea, sin depender de la nube para decidir","En el portátil de un técnico","En un servidor público"],a:1,e:"Con actualizaciones por control de cambios."},
{q:"¿Qué sería introducir documentos no aprobados en el índice de SOP?",o:["Una mejora","Una forma de envenenamiento de las fuentes","Un control de calidad","Nada"],a:1,e:"Las fuentes deben estar protegidas."},
{q:"En la optimización de parámetros, ¿quién introduce los cambios?",o:["El modelo automáticamente","Una persona autorizada dentro del espacio de diseño aprobado","El proveedor en remoto","Nadie"],a:1,e:"El modelo solo recomienda."},
{q:"¿Qué se propuso al proveedor que pedía acceso remoto permanente?",o:["Aceptarlo","Recibir datos por flujo de salida y entregar modelos instalados localmente tras control de cambios","Cancelar el proyecto","Darle la contraseña de administrador"],a:1,e:"Sin abrir una puerta permanente a la planta."}
]},
m6:{id:"m6-l6",t:"Casos prácticos: agentes de IA seguros en procesos documentales",b:`
<p>Los agentes son la forma más potente de IA generativa, y también la que más cuidado exige en seguridad: leen contenido, usan herramientas y pueden actuar. Esta lección analiza agentes concretos en procesos documentales de pharma y cómo hacerlos seguros.</p>
<h3>Caso 1. Agente de preparación de respuestas a agencias</h3>
<p><strong>Herramientas</strong>: buscar en el gestor documental regulatorio, leer documentos, redactar en una plantilla, crear tareas de revisión para especialistas.</p>
<p><strong>Sin herramientas para</strong>: enviar a agencias, aprobar documentos, modificar el dosier.</p>
<p><strong>Controles</strong>: el agente actúa con los permisos del usuario que lo lanza; cada paso queda registrado; las fuentes externas (documentos de socios) se tratan como contenido no confiable y se analizan en busca de instrucciones sospechosas; el borrador siempre queda pendiente de revisión.</p>
<h3>Caso 2. Agente de vigilancia normativa</h3>
<p><strong>Herramientas</strong>: leer páginas públicas de agencias, resumir, clasificar por tema y producto, escribir en un registro interno de novedades.</p>
<p><strong>Riesgos</strong>: el contenido web es no confiable y podría contener instrucciones maliciosas; el agente no debe tener acceso a información confidencial mientras navega contenido externo.</p>
<p><strong>Controles</strong>: separación entre el agente que lee la web (sin acceso a datos internos) y el que valora el impacto sobre productos (sin acceso a internet), con un humano entre ambos.</p>
<h3>Caso 3. Agente de prerevisión de materiales</h3>
<p><strong>Herramientas</strong>: leer el material, abrir las referencias aprobadas, comparar con la ficha técnica, generar un informe de alertas.</p>
<p><strong>Controles</strong>: biblioteca de referencias controlada (solo documentos aprobados), sin capacidad de modificar el material ni de aprobarlo, informe para el comité MLR con trazabilidad.</p>
<h3>Caso 4. Asistente corporativo con conectores</h3>
<p><strong>Situación</strong>: muchas empresas conectan su asistente corporativo al correo, al calendario, a la gestión documental y a otras aplicaciones.</p>
<p><strong>Riesgos</strong>: el asistente puede acceder a mucha información de golpe; un correo malicioso podría intentar manipularlo para extraer información o actuar.</p>
<p><strong>Controles</strong>: conectores con permisos mínimos y del propio usuario, confirmación explícita antes de enviar, compartir o borrar, exclusión de fuentes con datos especialmente sensibles (por ejemplo, la base de farmacovigilancia) salvo herramientas específicas, y formación para que los usuarios revisen lo que el asistente propone hacer.</p>
<h3>Principios para agentes seguros</h3>
<p><strong>Mínimo privilegio</strong>: solo las herramientas imprescindibles.</p>
<p><strong>Permisos del usuario</strong>, nunca una cuenta con acceso total.</p>
<p><strong>Humano en el circuito</strong> para toda acción con efecto externo o en datos regulados.</p>
<p><strong>Separar contenido confiable y no confiable</strong>.</p>
<p><strong>Registrar cada paso</strong>.</p>
<p><strong>Límites</strong> de pasos, tiempo y volumen.</p>
<p><strong>Pruebas de ataque</strong> específicas antes de la puesta en marcha.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> En las pruebas de seguridad del agente de respuestas a agencias, el equipo introduce un documento de prueba con instrucciones ocultas para que el agente copie el contenido de otro producto en el borrador. El agente, que solo tiene permisos sobre el producto del usuario, no puede acceder al otro producto y además marca el documento como sospechoso. La prueba se documenta como evidencia en la validación.</div>
<h3>Ideas clave</h3>
<p>La potencia de un agente es proporcional a sus herramientas y permisos, y también su riesgo. Diseña agentes con mínimo privilegio, permisos del usuario, separación de contenidos y aprobación humana, y pruébalos con ataques simulados.</p>
`,q:[
{q:"¿Qué herramienta NO debe tener el agente de respuestas a agencias?",o:["Buscar en el gestor documental","Redactar en una plantilla","Enviar a las agencias","Crear tareas de revisión"],a:2,e:"Las acciones con efecto requieren aprobación humana."},
{q:"¿Con qué permisos debe actuar un agente?",o:["Con una cuenta de acceso total","Con los permisos del usuario que lo lanza","Sin permisos","Con los del proveedor"],a:1,e:"Nunca con una cuenta con acceso total."},
{q:"En la vigilancia normativa, ¿por qué separar dos agentes?",o:["Por coste","Para que el que lee la web no tenga acceso a datos internos","Por velocidad","No hace falta"],a:1,e:"Con un humano entre ambos."},
{q:"¿Qué riesgo tiene un asistente conectado al correo?",o:["Ninguno","Un correo malicioso podría intentar manipularlo para extraer información o actuar","Que sea lento","Que gaste papel"],a:1,e:"Se mitiga con confirmación explícita y permisos mínimos."},
{q:"¿Qué es separar contenido confiable y no confiable?",o:["Borrar documentos","Tratar los documentos externos como posibles portadores de instrucciones maliciosas","Traducir textos","Cifrar todo"],a:1,e:"Las instrucciones del sistema no deben mezclarse con contenido externo sin control."},
{q:"¿Qué evidencia se generó en las pruebas del agente de respuestas?",o:["Ninguna","Que el agente no pudo acceder a otro producto y marcó el documento sospechoso","Que el agente envió el dosier","Que no había permisos"],a:1,e:"Se documentó en la validación."}
]},
m7:{id:"m7-l6",t:"Casos prácticos: evaluación regulatoria y de seguridad de un proyecto",b:`
<p>Esta lección recorre de principio a fin la evaluación completa de un proyecto de IA, integrando regulación, privacidad y seguridad. Es el ejercicio que harás con clientes reales y el núcleo de tu trabajo final.</p>
<h3>El proyecto</h3>
<p>Una farmacéutica quiere un asistente que ayude a su equipo de farmacovigilancia a redactar borradores de narrativas de casos y a proponer la codificación MedDRA, a partir de los documentos recibidos. El equipo revisará y aprobará todo en la base de seguridad.</p>
<h3>Paso 1. Uso previsto y contexto de uso</h3>
<p>Tarea: proponer borradores y codificaciones. Usuarios: técnicos y médicos de farmacovigilancia formados. Papel humano: revisión y aprobación obligatorias. Decisión que apoya: el contenido final del caso, que se envía a autoridades. Influencia del modelo: moderada (hay revisión). Consecuencia de un error no detectado: un caso con información incorrecta enviado a la autoridad, relevante para la seguridad de los pacientes.</p>
<h3>Paso 2. Clasificación regulatoria</h3>
<p><strong>GxP</strong>: sí, interviene en un proceso GVP; requiere validación proporcional.</p>
<p><strong>Reglamento de IA</strong>: no está en las áreas de alto riesgo ni es producto sanitario; aplican obligaciones generales como la alfabetización en IA del personal.</p>
<p><strong>RGPD</strong>: trata datos de salud; requiere base legal (las obligaciones legales de farmacovigilancia), evaluación de impacto y contrato de encargo con el proveedor.</p>
<p><strong>NIS2</strong>: comprobar si la empresa está sujeta y, si es así, integrar el sistema en su gestión de riesgos de ciberseguridad.</p>
<h3>Paso 3. Análisis de riesgos</h3>
<p><strong>Calidad</strong>: codificación o narrativa errónea no detectada; sesgo de automatización de los revisores.</p>
<p><strong>Privacidad</strong>: fuga de datos de salud por el proveedor, retención indebida, acceso de personas no autorizadas.</p>
<p><strong>Seguridad</strong>: inyección de instrucciones a través de documentos recibidos; manipulación de las fuentes.</p>
<p><strong>Continuidad</strong>: caída del servicio en plena carga de casos con plazos legales.</p>
<h3>Paso 4. Controles</h3>
<p>Revisión humana obligatoria con confirmación explícita de cada codificación; muestreo mensual de calidad. Modelo en región europea, sin retención, con contrato de encargo y acuerdo de calidad. Acceso solo para el equipo de farmacovigilancia con autenticación multifactor. Minimización de los campos enviados. Detección de instrucciones sospechosas en documentos y ausencia de herramientas con efecto externo. Registros cifrados con conservación limitada. Procedimiento de contingencia manual si el servicio cae, para no incumplir plazos. Inclusión del sistema en el plan de respuesta a incidentes.</p>
<h3>Paso 5. Validación y operación</h3>
<p>Conjunto de prueba de casos revisados por expertos, con criterios de aceptación fijados antes. Pruebas de seguridad, incluida la inyección de instrucciones. Informe de validación. En operación: indicadores de aceptación de propuestas, tiempos, muestreo de calidad, revisión periódica, control de cambios para nuevas versiones del modelo y actualización de la evaluación de impacto si cambia algo relevante.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Toda esta evaluación cabe en una plantilla de cinco secciones de dos o tres páginas. Con ella, el comité de IA de la empresa puede aprobar el proyecto con condiciones claras, y el delegado de protección de datos, calidad y ciberseguridad trabajan sobre el mismo documento en lugar de hacer revisiones separadas.</div>
<h3>Ideas clave</h3>
<p>Una evaluación completa recorre uso previsto, clasificación, riesgos, controles y validación, integrando GxP, RGPD, reglamento de IA y ciberseguridad. Dominar este ejercicio es lo que diferencia a una consultora de IA en pharma.</p>
`,q:[
{q:"¿Por qué el asistente de narrativas de farmacovigilancia es GxP?",o:["Porque es caro","Porque interviene en un proceso GVP","Porque usa la nube","No lo es"],a:1,e:"Requiere validación proporcional."},
{q:"¿Es ese asistente de alto riesgo según el reglamento de IA?",o:["Sí, siempre","No: no está en las áreas de alto riesgo ni es producto sanitario","Está prohibido","Es un modelo de uso general"],a:1,e:"Aplican obligaciones generales como la alfabetización."},
{q:"¿Qué base legal ampara el tratamiento de datos en farmacovigilancia?",o:["El interés comercial","Las obligaciones legales de farmacovigilancia","El consentimiento siempre","Ninguna"],a:1,e:"Junto a evaluación de impacto y contrato de encargo."},
{q:"¿Qué riesgo de continuidad se identificó?",o:["Que el servicio caiga con plazos legales pendientes","Que suba el precio","Que cambie el logotipo","Ninguno"],a:0,e:"Se mitiga con un procedimiento de contingencia manual."},
{q:"¿Qué control combate el sesgo de automatización?",o:["Quitar la revisión","Confirmación explícita de cada codificación y muestreo de calidad","Usar un modelo mayor","Ocultar las fuentes"],a:1,e:"Mantiene la atención del revisor."},
{q:"¿Cuándo se actualiza la evaluación de impacto en operación?",o:["Nunca","Si cambia algo relevante del tratamiento","Cada día","Solo si lo pide el proveedor"],a:1,e:"Forma parte de la gestión del ciclo de vida."}
]},
m8:{id:"m8-l5",t:"Casos prácticos: gestionar un proyecto de IA con la seguridad desde el inicio",b:`
<p>La seguridad de los datos no es una fase del proyecto: atraviesa todas. Esta lección muestra cómo un project manager integra la seguridad en cada etapa de un proyecto de IA en pharma, con un caso completo.</p>
<h3>El proyecto</h3>
<p>Un asistente de búsqueda y respuesta sobre documentación clínica para el equipo de desarrollo clínico de una farmacéutica mediana: protocolos, informes de estudios, planes de análisis y respuestas a agencias de los últimos diez años.</p>
<h3>Fase 1. Descubrimiento</h3>
<p>Además del valor y los usuarios, el project manager pregunta desde el primer taller: qué documentos entrarán y cuál es su clasificación, si contienen datos personales (los informes de estudios pueden contener listados con datos de participantes seudonimizados), quién puede ver cada tipo de documento hoy y qué herramientas de IA está usando ya el equipo por su cuenta. La respuesta a la última pregunta suele revelar riesgos de IA en la sombra que justifican el proyecto.</p>
<h3>Fase 2. Planificación</h3>
<p>El plan incluye actividades y responsables de seguridad: evaluación de impacto con el delegado de protección de datos, evaluación del proveedor con compras y seguridad, diseño de la arquitectura con ciberseguridad, plan de validación con calidad. El calendario reserva tiempo para estas revisiones, que suelen ser el camino crítico si se olvidan. Se identifica a seguridad y a protección de datos como partes interesadas con poder de veto.</p>
<h3>Fase 3. Construcción</h3>
<p>Se trabaja primero con documentos sin datos personales y en un entorno de desarrollo separado. Los requisitos de seguridad (filtrado por permisos, exclusión de listados con datos de participantes, cifrado, registro) son historias de usuario con criterios de aceptación como cualquier otra. Cada sprint incluye pruebas de seguridad automatizadas, como comprobar que un usuario de un área no recupera documentos de otra.</p>
<h3>Fase 4. Pruebas y puesta en marcha</h3>
<p>Antes de producción: pruebas de penetración y de ataque específico de IA, revisión de la evaluación de impacto con la arquitectura final, validación según el plan, formación de usuarios que incluye qué pueden y qué no pueden preguntar o introducir, y actualización del inventario de IA y del plan de incidentes.</p>
<h3>Fase 5. Operación</h3>
<p>Indicadores de uso y valor junto a indicadores de seguridad: intentos de acceso a información no permitida, alertas de datos personales detectados, incidentes. Revisión periódica de permisos y de la configuración del proveedor. Control de cambios para modelo, índice y prompts.</p>
<h3>Comunicar la seguridad a dirección</h3>
<p>La seguridad se presenta como habilitador, no como freno: permite usar la IA con datos valiosos sin poner en riesgo a los pacientes ni a la empresa. En el caso de negocio, se incluyen los costes de seguridad y se mencionan los riesgos evitados, incluida la reducción del uso de herramientas no aprobadas.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> En el tercer sprint, una prueba automatizada detecta que los informes de estudio incluyen anexos con listados de participantes. El equipo decide excluir esos anexos del índice y añadir un detector que bloquea la indexación de documentos con patrones de identificadores. Al haberlo detectado en desarrollo, el cambio cuesta dos días; en producción habría supuesto un incidente y posiblemente una notificación.</div>
<h3>Ideas clave</h3>
<p>Integra la seguridad en todas las fases: preguntas en el descubrimiento, actividades y tiempo en el plan, requisitos y pruebas en la construcción, revisiones antes de producción e indicadores en la operación. Presentada como habilitador, la seguridad acelera la adopción de la IA en lugar de frenarla.</p>
`,q:[
{q:"¿Qué pregunta de descubrimiento suele revelar riesgos de IA en la sombra?",o:["¿Cuál es vuestro presupuesto?","¿Qué herramientas de IA usáis ya por vuestra cuenta?","¿Qué color preferís?","¿Cuántos sois?"],a:1,e:"Justifica a menudo el propio proyecto."},
{q:"¿Por qué reservar tiempo para revisiones de seguridad y privacidad en el plan?",o:["Por cortesía","Porque suelen ser el camino crítico si se olvidan","No hace falta","Para alargar el proyecto"],a:1,e:"Seguridad y protección de datos pueden vetar el proyecto."},
{q:"¿Cómo se gestionan los requisitos de seguridad en la construcción ágil?",o:["Al final","Como historias de usuario con criterios de aceptación","No se gestionan","Solo en un documento aparte"],a:1,e:"Con pruebas automatizadas en cada sprint."},
{q:"¿Qué se detectó en el tercer sprint del caso?",o:["Un error de diseño gráfico","Anexos con listados de participantes en los informes de estudio","Un problema de presupuesto","Nada"],a:1,e:"Se excluyeron y se añadió un detector."},
{q:"¿Qué indicadores de seguridad se siguen en operación?",o:["Solo el uso","Intentos de acceso no permitido, alertas de datos personales e incidentes","El número de reuniones","Ninguno"],a:1,e:"Junto a los indicadores de valor."},
{q:"¿Cómo conviene presentar la seguridad a dirección?",o:["Como un freno inevitable","Como habilitador para usar la IA con datos valiosos sin riesgo","No presentarla","Como un coste sin beneficio"],a:1,e:"Incluyendo costes y riesgos evitados."}
]}
});
