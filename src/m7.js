M.push({
id:"m7",
t:"Regulación, validación y ética",
d:"El marco que decide si un sistema de IA puede usarse en pharma: EMA, FDA, reglamento europeo de IA y gobernanza.",
l:[
{id:"m7-l1",t:"La visión de la EMA",b:`
<p>La EMA publicó en septiembre de 2024 su documento de reflexión sobre el uso de IA en el ciclo de vida del medicamento, adoptado por sus comités de medicamentos humanos y veterinarios. Es la referencia europea para usar IA en datos que llegan a las agencias.</p>
<h3>El principio central</h3>
<p>El titular o solicitante es responsable de que cualquier algoritmo, modelo, conjunto de datos o proceso que use sea adecuado para su finalidad y cumpla las normas aplicables (GxP, protección de datos). Cuanto mayor sea el impacto regulatorio y el riesgo para el paciente, mayor será el escrutinio y más pronto conviene consultar con la agencia.</p>
<h3>Recorrido por el ciclo de vida</h3>
<p>Repasa el descubrimiento (bajo riesgo regulatorio en general), el desarrollo preclínico, los ensayos clínicos (con especial atención si un modelo influye en la evidencia principal de eficacia o seguridad), la medicina de precisión, la información del producto y la fase posautorización, incluida la farmacovigilancia.</p>
<h3>Aspectos técnicos</h3>
<p>Calidad y representatividad de los datos, separación estricta entre datos de entrenamiento, validación y prueba, desarrollo y evaluación documentados, explicabilidad cuando sea posible, y gestión de modelos que se actualizan. En ensayos, los modelos que influyen en la evidencia principal deberían quedar fijados antes de abrir los datos y su uso, preespecificado.</p>
<h3>Otros documentos de la EMA</h3>
<p>La EMA y la red de agencias publicaron también principios para el uso de grandes modelos de lenguaje en su propio trabajo regulatorio y mantienen un plan de trabajo sobre IA. Revisa su página de guías de IA para ver lo más reciente.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un promotor quiere usar un modelo para predecir la respuesta de cada paciente y ajustar el análisis principal de eficacia. Según el documento de reflexión, es un uso de alto impacto: conviene pedir asesoramiento científico a la EMA, fijar el modelo antes de abrir los datos y documentarlo a fondo. Usar IA para redactar borradores del protocolo, en cambio, tiene bajo impacto regulatorio.</div>
<h3>Ideas clave</h3>
<p>La EMA no prohíbe ni aprueba la IA en abstracto: evalúa el impacto de cada uso y espera más evidencia y diálogo temprano cuanto más alto es.</p>
`},
{id:"m7-l2",t:"El marco de credibilidad de la FDA",b:`
<p>En enero de 2025 la FDA publicó un borrador de guía sobre el uso de IA para producir información o datos que apoyen decisiones regulatorias sobre seguridad, eficacia o calidad de medicamentos y productos biológicos. Su aportación clave es un marco de credibilidad basado en el riesgo.</p>
<h3>Contexto de uso</h3>
<p>Es la pieza central: describe exactamente qué papel tiene el modelo y su alcance para responder a una pregunta concreta. El mismo modelo puede tener contextos de uso distintos, con exigencias distintas.</p>
<h3>Los siete pasos</h3>
<p><strong>1.</strong> Definir la pregunta de interés. <strong>2.</strong> Definir el contexto de uso del modelo. <strong>3.</strong> Evaluar el riesgo del modelo, combinando la influencia del modelo (cuánto pesa su resultado en la decisión frente a otras evidencias) y la consecuencia de la decisión (qué pasa si es errónea). <strong>4.</strong> Elaborar un plan para establecer la credibilidad del modelo en ese contexto. <strong>5.</strong> Ejecutar el plan. <strong>6.</strong> Documentar los resultados y cualquier desviación. <strong>7.</strong> Determinar si el modelo es adecuado para el contexto de uso.</p>
<h3>Mantenimiento</h3>
<p>La guía insiste en gestionar el ciclo de vida: los modelos pueden cambiar de desempeño con nuevos datos, así que hay que monitorizarlos y gestionar los cambios con un plan proporcional al riesgo.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un modelo clasifica a pacientes de un ensayo en riesgo bajo o alto de un efecto adverso para decidir quién necesita vigilancia hospitalaria. Si es la única base de esa decisión (influencia alta) y un error podría dejar sin vigilancia a alguien de riesgo (consecuencia alta), el riesgo del modelo es alto y el plan de credibilidad debe ser exigente. Si el modelo solo complementa el criterio médico, la influencia baja y también el riesgo.</div>
<h3>Ideas clave</h3>
<p>Influencia por consecuencia es una forma muy útil de razonar el riesgo de cualquier caso de uso, también fuera del ámbito de la FDA. Úsala en tus propuestas.</p>
`},
{id:"m7-l3",t:"El reglamento europeo de IA",b:`
<p>El Reglamento (UE) 2024/1689 de IA entró en vigor en agosto de 2024 con obligaciones escalonadas. Su lógica es clasificar los sistemas según su riesgo.</p>
<h3>Niveles de riesgo</h3>
<p><strong>Prácticas prohibidas</strong> (por ejemplo, manipulación que causa daño o puntuación social), aplicables desde febrero de 2025. <strong>Alto riesgo</strong>: sistemas de áreas sensibles enumeradas en el Anexo III (empleo, educación, acceso a servicios esenciales...) o que son componentes de seguridad de productos regulados por la legislación del Anexo I, como los productos sanitarios. <strong>Obligaciones de transparencia</strong> para ciertos sistemas, como los que interactúan con personas o generan contenido. Los <strong>modelos de IA de uso general</strong> tienen obligaciones propias desde agosto de 2025.</p>
<h3>Requisitos de alto riesgo</h3>
<p>Sistema de gestión de riesgos, gobernanza de datos, documentación técnica, registros automáticos, transparencia hacia quien lo usa, supervisión humana, exactitud, robustez y ciberseguridad, y un sistema de gestión de la calidad del proveedor.</p>
<h3>El ómnibus digital</h3>
<p>En noviembre de 2025 la Comisión propuso simplificar y retrasar parte del reglamento. En mayo de 2026 Parlamento y Consejo alcanzaron un acuerdo político que fija nuevas fechas para las obligaciones de alto riesgo: 2 de diciembre de 2027 para los sistemas del Anexo III y 2 de agosto de 2028 para los integrados en productos regulados. Comprueba el texto publicado definitivo.</p>
<h3>Qué significa para pharma</h3>
<p>La mayoría de usos internos de una farmacéutica (redactar documentos, analizar procesos, apoyar la farmacovigilancia) no están en las áreas de alto riesgo del reglamento, aunque sí están sujetos a GxP y al RGPD. Pueden ser de alto riesgo los sistemas que son o forman parte de un producto sanitario, o los usados en áreas del Anexo III, como la selección de personal de la propia empresa.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un asistente de redacción de informes de seguridad: no es alto riesgo según el reglamento, pero es un sistema GxP que debe validarse. Una app que recomienda ajustes de dosis a pacientes: probablemente sea producto sanitario y, como tal, IA de alto riesgo. Distinguir ambos casos te diferencia como consultora.</div>
<h3>Ideas clave</h3>
<p>Analiza siempre dos marcos a la vez: el reglamento de IA (¿es alto riesgo?) y la normativa sectorial (¿es GxP?, ¿es producto sanitario?). Son exigencias distintas que pueden sumarse.</p>
`},
{id:"m7-l4",t:"Software con IA como producto sanitario",b:`
<p>Algunos sistemas de IA que desarrollan o usan las farmacéuticas pueden ser productos sanitarios. Es una frontera que conviene conocer, aunque no te especialices en ella.</p>
<h3>Cuándo un software es producto sanitario</h3>
<p>En la UE, según el Reglamento (UE) 2017/745 de productos sanitarios (MDR), un software es producto sanitario si su fabricante lo destina a fines médicos como diagnosticar, prevenir, monitorizar, predecir, pronosticar o tratar enfermedades en personas concretas. Lo que cuenta es la finalidad prevista que declara el fabricante, no la tecnología.</p>
<h3>Clasificación</h3>
<p>La regla 11 del MDR clasifica el software que proporciona información para decisiones diagnósticas o terapéuticas, normalmente en clase IIa o superior según la gravedad de las consecuencias posibles. A partir de la clase IIa interviene un organismo notificado en la evaluación de conformidad, y entonces el sistema de IA se considera de alto riesgo según el reglamento de IA.</p>
<h3>Relación con los medicamentos</h3>
<p>Aparecen casos como aplicaciones que acompañan a un tratamiento, herramientas que ayudan a seleccionar pacientes para un medicamento o software de monitorización remota usado en ensayos. En Estados Unidos, la FDA tiene un marco propio para el software con IA como dispositivo, incluidos planes predefinidos de cambios para modelos que se actualizan.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Una farmacéutica quiere lanzar una app que recuerde a los pacientes tomar su medicación: probablemente no sea producto sanitario. Si la app analiza síntomas y recomienda acudir a urgencias o ajustar el tratamiento, la finalidad pasa a ser médica y entra en el MDR. La decisión de clasificación debe tomarla regulatorio con expertos en productos sanitarios.</div>
<h3>Ideas clave</h3>
<p>La finalidad prevista decide. Si un proyecto empieza a "recomendar" o "decidir" algo sobre un paciente concreto, levanta la mano y consulta con regulatorio.</p>
`},
{id:"m7-l5",t:"Gobernanza y ética de la IA",b:`
<p>Más allá de cada normativa, una farmacéutica necesita un modelo de gobierno que decida qué IA se usa, cómo y con qué controles.</p>
<h3>Elementos de un modelo de gobierno</h3>
<p><strong>Política de IA</strong> aprobada por la dirección. <strong>Inventario</strong> de todos los casos de uso y herramientas, incluidas las de proveedores. <strong>Clasificación por riesgo</strong> combinando GxP, reglamento de IA, privacidad e impacto en el paciente. <strong>Comité de IA</strong> multidisciplinar (negocio, calidad, regulatorio, legal, privacidad, IT, seguridad) que aprueba los casos de más riesgo. <strong>Procedimientos</strong> de desarrollo, validación, monitorización y retirada. <strong>Formación</strong> y alfabetización en IA de todo el personal que la usa.</p>
<h3>Uso de herramientas generales</h3>
<p>Muchas empresas empiezan por regular el uso de asistentes generales: qué información se puede introducir, qué herramientas están aprobadas y para qué tareas. Es una necesidad inmediata y un buen punto de entrada para una consultora.</p>
<h3>Ética</h3>
<p><strong>Sesgos</strong>: los datos clínicos infrarrepresentan a ciertos grupos (por sexo, edad, origen), y un modelo puede funcionar peor para ellos. <strong>Transparencia</strong> con profesionales y pacientes sobre cuándo interviene la IA. <strong>Responsabilidad</strong>: siempre debe haber una persona o función responsable de cada decisión. <strong>Privacidad</strong> y respeto al consentimiento de los pacientes.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Una plantilla de evaluación de casos de uso puede tener cuatro bloques: descripción y contexto de uso; clasificación (GxP, reglamento de IA, privacidad, producto sanitario); riesgos y controles (influencia por consecuencia, sesgos, seguridad); y decisión (aprobado, con condiciones, rechazado) con responsable y fecha de revisión. Es un entregable muy reutilizable con clientes.</div>
<h3>Ideas clave</h3>
<p>La gobernanza permite decir que sí a la IA de forma ordenada. Sin ella, las empresas o lo prohíben todo o pierden el control de lo que se usa.</p>
`}
],
q:[
{q:"¿Cuándo publicó la EMA su documento de reflexión sobre IA en el ciclo de vida del medicamento?",o:["Septiembre de 2024","Enero de 2020","Julio de 2026","Marzo de 2022"],a:0,e:"Septiembre de 2024."},
{q:"Según la EMA, ¿quién es responsable de que un modelo sea adecuado para su finalidad?",o:["La EMA","El titular o solicitante","El proveedor del modelo","Nadie"],a:1,e:"El titular o solicitante."},
{q:"Según la EMA, ¿qué conviene hacer con un uso de IA de alto impacto regulatorio?",o:["No contarlo","Consultar pronto con la agencia","Esperar a la inspección","Usarlo sin documentar"],a:1,e:"Diálogo temprano, por ejemplo asesoramiento científico."},
{q:"En ensayos, los modelos que influyen en la evidencia principal deberían...",o:["Ajustarse tras ver los resultados","Quedar fijados antes de abrir los datos","No documentarse","Cambiar en cada análisis"],a:1,e:"Uso preespecificado y modelo fijado."},
{q:"¿Cuándo publicó la FDA su borrador de guía sobre IA para decisiones regulatorias de medicamentos?",o:["Enero de 2025","Enero de 2019","Julio de 2023","Diciembre de 2026"],a:0,e:"Enero de 2025."},
{q:"¿Qué es el contexto de uso?",o:["El entorno de programación","El papel concreto y el alcance del modelo para responder una pregunta","El país donde se usa","El precio del modelo"],a:1,e:"Pieza central del marco de la FDA."},
{q:"¿Cuántos pasos tiene el marco de credibilidad de la FDA?",o:["Tres","Cinco","Siete","Diez"],a:2,e:"Siete pasos."},
{q:"En la FDA, el riesgo del modelo combina...",o:["Coste y velocidad","Influencia del modelo y consecuencia de la decisión","Tamaño y precisión","Proveedor y país"],a:1,e:"Influencia por consecuencia."},
{q:"¿Cuándo entró en vigor el reglamento europeo de IA?",o:["Agosto de 2024","Enero de 2023","Diciembre de 2027","Mayo de 2026"],a:0,e:"Agosto de 2024, con aplicación escalonada."},
{q:"¿Desde cuándo aplican las prácticas prohibidas del reglamento de IA?",o:["Febrero de 2025","Agosto de 2028","Agosto de 2024","Nunca"],a:0,e:"Febrero de 2025."},
{q:"Según el acuerdo del ómnibus de mayo de 2026, ¿cuándo aplican las obligaciones de alto riesgo del Anexo III?",o:["2 de agosto de 2026","2 de diciembre de 2027","2 de agosto de 2028","2030"],a:1,e:"2 de diciembre de 2027."},
{q:"¿Y las de la IA integrada en productos regulados (Anexo I)?",o:["2 de agosto de 2028","2 de diciembre de 2027","2025","2026"],a:0,e:"2 de agosto de 2028."},
{q:"Un asistente interno de redacción de informes de seguridad es, normalmente...",o:["IA prohibida","Alto riesgo según el reglamento de IA","No alto riesgo, pero sistema GxP a validar","Producto sanitario"],a:2,e:"Hay que analizar los dos marcos."},
{q:"¿Qué reglamento regula los productos sanitarios en la UE?",o:["2017/745 (MDR)","2024/1689","536/2014","2016/679"],a:0,e:"Reglamento de productos sanitarios."},
{q:"¿Qué decide si un software es producto sanitario?",o:["La tecnología que usa","La finalidad prevista declarada por el fabricante","Su precio","El número de usuarios"],a:1,e:"La finalidad médica prevista."},
{q:"¿Qué regla del MDR clasifica el software?",o:["Regla 1","Regla 11","Regla 22","Regla 5"],a:1,e:"La regla 11."},
{q:"Un software sanitario con IA que necesita organismo notificado es, según el reglamento de IA...",o:["De riesgo mínimo","De alto riesgo","Prohibido","Exento"],a:1,e:"Por estar en el Anexo I y requerir evaluación de terceros."},
{q:"¿Qué elemento NO forma parte típica de un modelo de gobierno de IA?",o:["Inventario de casos de uso","Comité multidisciplinar","Clasificación por riesgo","Prohibición de toda documentación"],a:3,e:"La documentación es esencial."},
{q:"¿Qué sesgo es frecuente en datos clínicos?",o:["Exceso de datos","Infrarrepresentación de ciertos grupos","Datos demasiado recientes","Ninguno"],a:1,e:"Por sexo, edad u origen, entre otros."},
{q:"¿Cuál es un buen punto de entrada en gobernanza para una consultora?",o:["Regular el uso de asistentes generales en la empresa","Desarrollar un modelo de diagnóstico","Fabricar lotes","Diseñar moléculas"],a:0,e:"Es una necesidad inmediata de casi todas las empresas."}
]
});
