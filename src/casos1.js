const CASOS={
m1:{id:"m1-l5",t:"Casos de IA por departamento y su seguridad",b:`
<p>Esta lección aterriza lo aprendido en el módulo con casos concretos de IA para cada departamento de una farmacéutica. Para cada uno verás qué problema resuelve, cómo funciona, qué datos usa, qué riesgos tiene para la seguridad de los datos y qué controles aplicar. Es la base para construir tu propio catálogo de casos con clientes.</p>
<h3>Cómo leer cada caso</h3>
<p>Todos siguen la misma estructura: <strong>problema</strong> (qué duele hoy), <strong>solución</strong> (qué hace la IA), <strong>datos</strong> (qué información usa y de qué nivel de sensibilidad), <strong>riesgos</strong> (qué podría salir mal, sobre todo con los datos) y <strong>controles</strong> (cómo se mitiga). Esta estructura te servirá para analizar cualquier propuesta.</p>
<h3>Caso 1. Clinical Operations: previsión de reclutamiento</h3>
<p><strong>Problema</strong>: los ensayos se retrasan porque los centros reclutan menos de lo previsto.</p>
<p><strong>Solución</strong>: un modelo predice el ritmo de reclutamiento de cada centro a partir de su historial y de datos públicos de ensayos, y alerta pronto de desviaciones.</p>
<p><strong>Datos</strong>: históricos operativos de la empresa y la CRO (confidenciales, sin datos de pacientes identificables) y registros públicos.</p>
<p><strong>Riesgos</strong>: exposición de información confidencial de contratos y rendimiento de centros, uso de datos de la CRO sin permiso contractual.</p>
<p><strong>Controles</strong>: revisar el contrato con la CRO, trabajar con datos agregados por centro, acceso restringido al panel y entorno corporativo aprobado.</p>
<h3>Caso 2. Regulatory Affairs: asistente de respuestas a agencias</h3>
<p><strong>Problema</strong>: responder listas de preguntas en plazos cortos exige buscar en miles de páginas.</p>
<p><strong>Solución</strong>: un asistente con RAG localiza información en envíos previos y redacta borradores con citas.</p>
<p><strong>Datos</strong>: dosieres y correspondencia con agencias, información de máxima confidencialidad empresarial.</p>
<p><strong>Riesgos</strong>: fuga de dosieres a terceros, acceso de personas no autorizadas a productos que no les corresponden, proveedor que retiene o usa los datos.</p>
<p><strong>Controles</strong>: índice con permisos heredados por producto, modelo con no retención en región europea, cifrado, registro de accesos y clasificación de los dosieres como información restringida.</p>
<h3>Caso 3. Medical Affairs: respuesta a consultas médicas</h3>
<p><strong>Problema</strong>: muchas consultas repetitivas de profesionales que deben contestarse con información aprobada.</p>
<p><strong>Solución</strong>: el asistente propone la carta de respuesta estándar adecuada y la adapta.</p>
<p><strong>Datos</strong>: documentos aprobados, y las propias consultas, que pueden contener datos del profesional y a veces de un paciente.</p>
<p><strong>Riesgos</strong>: tratamiento de datos personales sin las garantías necesarias, no detectar un posible efecto adverso mencionado en la consulta.</p>
<p><strong>Controles</strong>: detección y enmascarado de datos personales del paciente antes de procesar, detección obligatoria de posibles efectos adversos con derivación a farmacovigilancia, contrato de encargo con el proveedor y revisión humana de cada respuesta.</p>
<h3>Caso 4. Pharmacovigilance: extracción de casos</h3>
<p><strong>Problema</strong>: volumen creciente de casos con plazos legales.</p>
<p><strong>Solución</strong>: extracción automática de los campos del caso desde correos, formularios y documentos.</p>
<p><strong>Datos</strong>: datos de salud de pacientes, categoría especial del RGPD.</p>
<p><strong>Riesgos</strong>: es el caso con más riesgo de privacidad de esta lista; una fuga obligaría a notificar a la autoridad de control.</p>
<p><strong>Controles</strong>: evaluación de impacto previa, procesamiento en un entorno controlado, seudonimización cuando sea posible, acceso solo para el equipo de seguridad, registros cifrados y plan de respuesta a incidentes que contemple el sistema.</p>
<h3>Caso 5. Quality Assurance: análisis de desviaciones</h3>
<p><strong>Problema</strong>: desviaciones recurrentes investigadas una a una.</p>
<p><strong>Solución</strong>: agrupación por similitud de textos para encontrar causas comunes y propuesta de borradores de investigación.</p>
<p><strong>Datos</strong>: registros de calidad GxP, confidenciales, normalmente sin datos de pacientes.</p>
<p><strong>Riesgos</strong>: alteración indebida de registros GxP, uso de una herramienta no validada en un proceso regulado.</p>
<p><strong>Controles</strong>: el sistema solo lee y propone (no modifica registros), revisión y aprobación humana en el QMS, validación proporcional y audit trail.</p>
<h3>Caso 6. Manufacturing: mantenimiento predictivo</h3>
<p><strong>Problema</strong>: paradas imprevistas de equipos.</p>
<p><strong>Solución</strong>: modelos que anticipan fallos a partir de datos de sensores.</p>
<p><strong>Datos</strong>: datos de proceso y equipos, confidenciales, sin datos personales.</p>
<p><strong>Riesgos</strong>: conectar sistemas de planta a servicios externos abre puertas a ataques que podrían afectar a la producción.</p>
<p><strong>Controles</strong>: segmentación de redes entre planta y sistemas corporativos, flujo de datos solo de salida desde la planta, accesos mínimos y coordinación con el equipo de ciberseguridad industrial.</p>
<h3>Caso 7. Market Access y comercial: análisis de mercado</h3>
<p><strong>Problema</strong>: preparar dosieres de valor y entender el mercado consume mucho tiempo.</p>
<p><strong>Solución</strong>: asistentes que resumen literatura, informes públicos y datos de mercado.</p>
<p><strong>Datos</strong>: datos públicos y comerciales, precios negociados (muy confidenciales).</p>
<p><strong>Riesgos</strong>: exposición de precios y estrategias, uso de datos de profesionales sanitarios sin base legal.</p>
<p><strong>Controles</strong>: separar datos públicos y confidenciales, permisos por rol, y revisión legal de cualquier tratamiento de datos de profesionales.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Ordena los siete casos por sensibilidad de los datos: el de farmacovigilancia (datos de salud) y el de regulatorio (dosieres) están en el nivel más alto; los de Medical Affairs y Market Access, en un nivel alto; el de Clinical Operations, en un nivel medio-alto; y los de calidad y fabricación, en un nivel confidencial pero sin datos personales. Esa ordenación determina dónde puede procesarse cada uno y qué controles mínimos necesita.</div>
<h3>Ideas clave</h3>
<p>Cada departamento tiene casos de IA valiosos, pero con riesgos de datos muy distintos. Analizar siempre problema, solución, datos, riesgos y controles te permite proponer con seguridad y priorizar empezando por los casos con datos menos sensibles mientras se construyen las garantías para los más sensibles.</p>
`,q:[
{q:"¿Qué estructura se usa para analizar cada caso de IA en la lección?",o:["Precio, plazo y proveedor","Problema, solución, datos, riesgos y controles","Solo el modelo elegido","Ventas y marketing"],a:1,e:"Sirve para analizar cualquier propuesta."},
{q:"¿Qué caso de la lección tiene más riesgo de privacidad?",o:["Mantenimiento predictivo","Extracción de casos de farmacovigilancia","Análisis de desviaciones","Previsión de reclutamiento"],a:1,e:"Trata datos de salud, categoría especial del RGPD."},
{q:"¿Qué control es clave en el asistente de respuestas a agencias?",o:["Usar una herramienta de consumo","Índice con permisos heredados por producto y no retención en región europea","Publicar los dosieres","No registrar accesos"],a:1,e:"Los dosieres son información restringida."},
{q:"¿Qué debe detectar obligatoriamente el asistente de Medical Affairs?",o:["El tono","Posibles efectos adversos mencionados en la consulta","La hora","El idioma"],a:1,e:"Y derivarlos a farmacovigilancia."},
{q:"En mantenimiento predictivo, ¿qué riesgo principal aparece?",o:["Datos de pacientes","Abrir puertas a ataques al conectar sistemas de planta con servicios externos","Precios","Ninguno"],a:1,e:"Se mitiga con segmentación de redes y flujos solo de salida."},
{q:"¿Qué control evita alterar registros GxP en el análisis de desviaciones?",o:["Que el sistema solo lea y proponga, con aprobación humana en el QMS","Darle permisos de escritura","Borrar el audit trail","Usar datos reales en desarrollo"],a:0,e:"La decisión y el registro siguen siendo humanos."}
]},
m2:{id:"m2-l6",t:"Casos prácticos: IA sobre datos con privacidad y seguridad",b:`
<p>Los datos son el punto de partida de cualquier proyecto de IA y también donde se concentran los riesgos. Esta lección recorre cuatro casos de IA aplicada a los datos del sector, con el foco puesto en cómo proteger la privacidad y la seguridad en cada paso.</p>
<h3>Caso 1. Mapeo asistido de datos de ensayos a SDTM</h3>
<p><strong>Cómo funciona</strong>: un asistente lee el cuaderno de recogida anotado y la especificación, y propone el dominio y la variable de destino para cada campo, además del código de transformación.</p>
<p><strong>Datos</strong>: idealmente solo metadatos (nombres de campos, descripciones, terminologías), no los datos de los pacientes.</p>
<p><strong>Seguridad</strong>: si el asistente solo ve metadatos, el riesgo de privacidad es muy bajo; este diseño debe ser una decisión explícita. Si necesita ver valores para entender un campo, usar muestras seudonimizadas o sintéticas. El código generado se revisa antes de ejecutarse sobre datos reales, en el entorno validado de programación.</p>
<h3>Caso 2. Extracción de variables de historias clínicas</h3>
<p><strong>Cómo funciona</strong>: un LLM lee notas clínicas y extrae variables no codificadas (tabaquismo, gravedad, motivo de cambio de tratamiento) para un estudio de vida real.</p>
<p><strong>Datos</strong>: datos de salud identificables en origen.</p>
<p><strong>Seguridad</strong>: el procesamiento debe hacerse dentro del entorno seguro del hospital o del socio de datos, no enviando notas a un servicio externo sin garantías. Se eliminan identificadores directos del texto antes de procesar. Solo salen del entorno las variables extraídas, seudonimizadas, y los resultados agregados. Todo amparado por la base legal del estudio, la aprobación ética y la evaluación de impacto.</p>
<h3>Caso 3. Generación de datos sintéticos para desarrollo</h3>
<p><strong>Cómo funciona</strong>: se entrena un generador con datos reales para producir datos artificiales con propiedades estadísticas parecidas, o se usan herramientas que simulan pacientes sin partir de datos reales.</p>
<p><strong>Seguridad</strong>: los datos sintéticos permiten desarrollar y probar sin exponer pacientes. Pero si se generan a partir de datos reales, hay que comprobar que no reproducen registros reales ni permiten reidentificar a nadie, sobre todo en casos raros. Hay que documentar cómo se generaron y qué controles de privacidad se aplicaron.</p>
<h3>Caso 4. Detección automática de datos personales</h3>
<p><strong>Cómo funciona</strong>: un modelo detecta nombres, fechas, direcciones, números de historia y otros identificadores en textos y documentos, y los enmascara o sustituye. Se usa como paso previo a enviar textos a otros modelos o a compartir documentos.</p>
<p><strong>Seguridad</strong>: es un control de protección, pero no es perfecto; puede dejar pasar identificadores indirectos (una profesión poco común, un lugar, una fecha muy concreta). Debe evaluarse su sensibilidad con documentos reales del dominio y combinarse con otras medidas. Nunca debe presentarse como anonimización completa sin evaluación.</p>
<h3>Patrones de diseño que protegen los datos</h3>
<p><strong>Llevar el modelo a los datos</strong> en vez de los datos al modelo: ejecutar dentro del entorno donde están los datos. <strong>Trabajar con metadatos</strong> siempre que sea posible. <strong>Minimizar</strong>: solo los campos necesarios. <strong>Seudonimizar antes de procesar</strong> y mantener la clave separada. <strong>Agregar</strong> los resultados antes de que salgan del entorno. <strong>Registrar</strong> qué datos se usaron, para qué y con qué base legal.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un equipo propone enviar diez mil informes de alta hospitalaria a un servicio de IA externo para extraer variables. La alternativa segura: desplegar el modelo dentro del entorno del hospital, eliminar identificadores antes de procesar, devolver solo una tabla seudonimizada con las variables y un informe de calidad de la extracción. El resultado científico es el mismo; el riesgo para los pacientes, mucho menor.</div>
<h3>Ideas clave</h3>
<p>En proyectos de datos, la mejor protección es arquitectónica: metadatos en lugar de datos, modelo dentro del entorno seguro, minimización, seudonimización y agregación. Los detectores de datos personales y los datos sintéticos ayudan, pero hay que evaluarlos y no tratarlos como garantía absoluta.</p>
`,q:[
{q:"En el mapeo asistido a SDTM, ¿qué diseño minimiza el riesgo de privacidad?",o:["Enviar todos los datos de pacientes","Que el asistente solo vea metadatos","Publicar los datos","No revisar el código"],a:1,e:"Debe ser una decisión explícita de diseño."},
{q:"¿Dónde debe hacerse la extracción de variables de notas clínicas?",o:["En un chatbot público","Dentro del entorno seguro del hospital o socio de datos","En el portátil del analista","En una web abierta"],a:1,e:"Solo salen variables seudonimizadas y resultados agregados."},
{q:"¿Qué hay que comprobar en datos sintéticos generados a partir de datos reales?",o:["Nada","Que no reproducen registros reales ni permiten reidentificar","Que sean idénticos","Que sean pocos"],a:1,e:"Sobre todo en casos raros."},
{q:"¿Qué limitación tienen los detectores de datos personales?",o:["Ninguna","Pueden dejar pasar identificadores indirectos","Son ilegales","Borran todo el texto"],a:1,e:"No equivalen a anonimización completa sin evaluación."},
{q:"¿Qué significa llevar el modelo a los datos?",o:["Copiar los datos al proveedor","Ejecutar el modelo dentro del entorno donde están los datos","Publicar el modelo","Borrar los datos"],a:1,e:"Es uno de los patrones de diseño más protectores."},
{q:"¿Qué debe registrarse en un proyecto de datos?",o:["Nada","Qué datos se usaron, para qué y con qué base legal","Solo el coste","Solo el nombre del modelo"],a:1,e:"Forma parte de la responsabilidad proactiva."}
]}
};
