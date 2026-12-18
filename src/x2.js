Object.assign(X,{
"m2-l1":`
<h3>Para entenderlo desde cero: los sistemas de una farmacéutica</h3>
<p>Cada área trabaja con sus propios sistemas, a menudo de proveedores distintos. En investigación: cuadernos de laboratorio electrónicos (ELN) y sistemas de gestión de laboratorio (LIMS). En clínica: EDC para los datos del ensayo, CTMS para la gestión operativa, eTMF para los documentos, IRT para la asignación aleatoria y el suministro de medicación, y ePRO para cuestionarios de pacientes. En regulatorio: sistemas de gestión de información regulatoria (RIM) y de publicación de eCTD. En seguridad: la base de datos de farmacovigilancia. En fabricación: ERP, MES, LIMS, sistemas de control de planta e historiadores de datos de proceso. En calidad: sistemas de gestión de calidad (QMS) para desviaciones, CAPA y control de cambios. Y en todas partes, gestores documentales.</p>
<p>Esta fragmentación explica por qué tantos proyectos de IA empiezan por integrar datos, y por qué los proveedores de estos sistemas están añadiendo funciones de IA en sus propios productos.</p>
<h3>Profundización: el ciclo de vida del dato</h3>
<p>Un dato en pharma pasa por creación, procesamiento, revisión, uso, archivo y destrucción, y en cada fase se exigen controles. Los periodos de conservación son largos: los documentos esenciales de un ensayo deben guardarse durante muchos años tras su finalización, y los registros de lote durante el tiempo que marca la normativa GMP. Un sistema de IA que genere registros debe respetar estos plazos y formatos de archivo.</p>
<h3>Caso de estudio: inventario de datos antes de un proyecto</h3>
<p>Para un proyecto de análisis de desviaciones en planta, el inventario incluyó: el QMS con diez años de desviaciones en texto libre, el MES con los registros de lote, el historiador de proceso con datos de sensores cada segundo y el LIMS con resultados analíticos. Las desviaciones antiguas estaban en otro sistema retirado, con formato distinto. El equipo decidió empezar solo con los últimos cuatro años, homogéneos, y dejar la migración del histórico como fase posterior. Ese tipo de decisión pragmática ahorra meses.</p>
<h3>Errores frecuentes</h3>
<p>Suponer que los datos están limpios porque están en un sistema validado. Ignorar el texto libre, que contiene la mayor parte del conocimiento. No preguntar por los permisos de uso secundario de los datos.</p>
`,
"m2-l2":`
<h3>Para entenderlo desde cero: por qué estandarizar</h3>
<p>Antes de CDISC, cada empresa y cada estudio organizaba los datos a su manera. Un revisor de la agencia tenía que aprender una estructura nueva en cada envío. Con un estándar común, las agencias pueden revisar más rápido, usar herramientas automáticas y combinar datos de varios estudios. Para las empresas, el estándar permite reutilizar programas y procesos de un estudio a otro.</p>
<h3>Profundización: de la recogida al análisis</h3>
<p>El flujo típico es: el centro introduce los datos en el eCRF diseñado según CDASH; Data Management limpia los datos con consultas a los centros; los programadores transforman los datos brutos a SDTM siguiendo una especificación de mapeo; los programadores estadísticos derivan los conjuntos ADaM (por ejemplo, calculando cambios respecto al valor basal o banderas de población); y a partir de ADaM se generan las tablas, listados y figuras del informe. Define-XML documenta todo el recorrido. Las agencias valoran mucho la trazabilidad: poder seguir cualquier número del informe hasta el dato original.</p>
<h3>Profundización: controles de conformidad</h3>
<p>Antes de enviar, los conjuntos de datos se comprueban con reglas de conformidad automatizadas que detectan variables mal nombradas, valores fuera de la terminología controlada o inconsistencias entre dominios. CDISC mantiene también terminologías controladas: listas de valores permitidos para muchas variables. Los resultados de estas comprobaciones y su explicación forman parte del paquete de envío.</p>
<h3>Caso de estudio: mapeo asistido por IA</h3>
<p>Un equipo de programación tarda varias semanas en escribir la especificación de mapeo de cada estudio. Se prueba un asistente que lee el eCRF anotado y propone, para cada campo, el dominio y la variable SDTM de destino, con una justificación. Los programadores revisan y aceptan o corrigen. En un piloto con tres estudios, el asistente acertó la mayoría de los campos estándar y falló sobre todo en campos específicos del estudio, que requieren criterio. El tiempo de especificación se redujo, y los fallos sirvieron para mejorar las instrucciones del asistente.</p>
<h3>Errores frecuentes</h3>
<p>Pensar que SDTM es solo un formato de archivo, cuando incluye reglas de contenido. Proponer IA que genere datos de envío sin trazabilidad. Olvidar las terminologías controladas.</p>
`,
"m2-l3":`
<h3>Para entenderlo desde cero: ¿por qué es tan difícil usar historias clínicas?</h3>
<p>Una historia clínica se escribe para atender al paciente, no para investigar. Hay campos estructurados (diagnósticos codificados, resultados de laboratorio, prescripciones) y mucho texto libre (notas de evolución, informes de alta). Cada hospital usa sistemas y códigos locales, la información de un mismo paciente puede estar repartida entre atención primaria y varios hospitales, y faltan datos que en un ensayo serían obligatorios. Por eso, antes de analizar, hay que extraer, mapear, limpiar y armonizar.</p>
<h3>Profundización: cómo funciona OMOP</h3>
<p>OMOP organiza los datos en tablas comunes: personas, periodos de observación, visitas, diagnósticos (condiciones), exposiciones a medicamentos, procedimientos, mediciones y observaciones. Cada valor se mapea a un concepto de un vocabulario estándar, conservando también el código original. Sobre esta estructura, OHDSI ofrece herramientas abiertas para definir cohortes, caracterizar poblaciones, estimar efectos y predecir riesgos. Un mismo paquete de análisis se distribuye a muchos socios de datos, cada uno lo ejecuta en local y devuelve resultados agregados.</p>
<h3>Profundización: FHIR en la práctica</h3>
<p>FHIR representa cada pieza de información como un recurso con una estructura definida y la expone mediante API web. Por ejemplo, un recurso Observation puede contener un resultado de laboratorio con su código LOINC, su valor, unidad y fecha. Los perfiles adaptan los recursos a usos concretos. FHIR sirve sobre todo para mover datos entre sistemas; OMOP, para analizarlos en bloque. Hay proyectos que convierten FHIR a OMOP precisamente por eso.</p>
<h3>Caso de estudio: extracción de notas clínicas</h3>
<p>Un estudio de vida real necesita saber si los pacientes fumaban, un dato que casi nunca está codificado pero suele aparecer en las notas. Se usa un LLM para leer las notas y clasificar a cada paciente como fumador, exfumador, no fumador o desconocido, citando la frase de la que extrae la conclusión. Un clínico revisa una muestra para medir la exactitud. El resultado se integra en OMOP como observación, con su procedencia documentada.</p>
<h3>Errores frecuentes</h3>
<p>Confundir interoperabilidad con armonización. Usar códigos locales sin mapear. No conservar el código original junto al estándar, lo que impide auditar el mapeo.</p>
`,
"m2-l4":`
<h3>Para entenderlo desde cero: qué es la integridad de datos</h3>
<p>Integridad significa que los datos son completos, coherentes y exactos durante todo su ciclo de vida, y que no se han alterado de forma indebida. Las agencias publican con frecuencia observaciones sobre fallos de integridad: registros borrados, resultados repetidos hasta obtener uno favorable, accesos compartidos, fechas alteradas. Por eso la integridad es una prioridad en todas las inspecciones.</p>
<h3>Profundización: controles técnicos y organizativos</h3>
<p>Técnicos: usuarios individuales con contraseñas propias, perfiles de acceso según la función, audit trail activado y revisado, sincronización de relojes, copias de seguridad probadas, firmas electrónicas vinculadas a la persona. Organizativos: procedimientos claros, formación, revisión periódica del audit trail, cultura que favorezca comunicar errores en lugar de ocultarlos. Las guías de integridad de datos de las agencias y de organismos como PIC/S desarrollan estos puntos.</p>
<h3>Profundización: integridad en modelos de IA</h3>
<p>Además de los datos de entrada y salida, en un sistema de IA hay que controlar: el conjunto de entrenamiento (de dónde viene, qué versión, qué filtros), las etiquetas (quién las puso y con qué criterio), la versión del modelo y sus parámetros, el conjunto de prueba y los resultados de validación. Si algo cambia, debe poder reconstruirse qué modelo estaba en uso en cada momento y con qué datos se construyó.</p>
<h3>Caso de estudio: un audit trail para un asistente</h3>
<p>En un asistente que propone respuestas a consultas médicas, cada interacción registra: identificador de la consulta, texto recibido, documentos recuperados con su versión, versión del modelo y del prompt, propuesta generada, cambios del revisor, aprobación con identidad y hora, y respuesta finalmente enviada. Ese registro no puede editarse. Durante una auditoría, el equipo pudo mostrar en minutos el recorrido completo de cualquier respuesta, y el auditor no planteó observaciones.</p>
<h3>Errores frecuentes</h3>
<p>Compartir usuarios genéricos en sistemas GxP. Activar el audit trail pero no revisarlo nunca. No versionar los datos de entrenamiento.</p>
`,
"m2-l5":`
<h3>Para entenderlo desde cero: los papeles en protección de datos</h3>
<p>El <strong>responsable del tratamiento</strong> decide para qué y cómo se tratan los datos (por ejemplo, el promotor de un ensayo o un hospital). El <strong>encargado del tratamiento</strong> trata los datos por cuenta del responsable (por ejemplo, un proveedor de nube o una CRO para ciertas tareas). El <strong>delegado de protección de datos</strong> asesora y supervisa el cumplimiento. Si un proveedor de IA procesa datos personales por cuenta de una farmacéutica, debe haber un contrato de encargo con garantías.</p>
<h3>Profundización: transferencias internacionales</h3>
<p>Enviar datos personales fuera del Espacio Económico Europeo solo es posible con garantías: una decisión de adecuación de la Comisión sobre el país de destino, cláusulas contractuales tipo u otros mecanismos previstos en el RGPD. Esto importa al elegir proveedores de IA en la nube: hay que saber dónde se procesan los datos, incluidas las copias y los registros.</p>
<h3>Profundización: técnicas para proteger la privacidad</h3>
<p>Seudonimización, agregación, supresión de identificadores en texto libre, entornos seguros de análisis donde los datos no salen, análisis federado (el modelo o el código viaja a los datos), privacidad diferencial (añadir ruido controlado a los resultados) y datos sintéticos. Ninguna técnica es perfecta: se combinan según el riesgo.</p>
<h3>Caso de estudio: un piloto con datos reales</h3>
<p>Tras validar un extractor de casos con datos sintéticos, la empresa quiere probarlo con datos reales. Se hace una evaluación de impacto: los datos se seudonimizan antes de enviarlos al modelo, el proveedor se compromete por contrato a no retenerlos ni usarlos para entrenar, el procesamiento se realiza en una región de la UE, los registros se guardan en la infraestructura de la empresa y solo el equipo de farmacovigilancia ve los resultados. El delegado de protección de datos da su conformidad y el piloto arranca.</p>
<h3>Errores frecuentes</h3>
<p>Copiar datos de pacientes en herramientas generales no aprobadas. Creer que quitar el nombre basta para anonimizar. No revisar dónde guarda el proveedor los registros de las interacciones.</p>
`
});
Q2.m2=[
{q:"¿Qué sistema gestiona la asignación aleatoria y el suministro de medicación en un ensayo?",o:["IRT","LIMS","ERP","RIM"],a:0,e:"Interactive Response Technology."},
{q:"¿Qué sistema gestiona desviaciones, CAPA y control de cambios?",o:["EDC","QMS","CTMS","ePRO"],a:1,e:"El sistema de gestión de calidad."},
{q:"¿Por qué tantos proyectos de IA empiezan por integrar datos?",o:["Por moda","Por la fragmentación de sistemas en la empresa","Porque lo exige la EMA","No es así"],a:1,e:"Cada área usa sistemas distintos, a menudo de proveedores diferentes."},
{q:"En el caso de las desviaciones, ¿qué decisión ahorró meses?",o:["Migrar todo el histórico primero","Empezar con los datos recientes homogéneos","Comprar otro sistema","Abandonar el proyecto"],a:1,e:"La migración del histórico quedó como fase posterior."},
{q:"¿Qué ventaja da a las agencias un estándar común de datos?",o:["Ninguna","Revisar más rápido y combinar estudios con herramientas automáticas","Cobrar más tasas","Evitar las inspecciones"],a:1,e:"No tienen que aprender una estructura distinta en cada envío."},
{q:"¿Qué se hace en los conjuntos ADaM?",o:["Recoger datos en el centro","Derivar variables de análisis como el cambio respecto al basal","Codificar MedDRA","Firmar el CSR"],a:1,e:"ADaM prepara los datos para el análisis estadístico."},
{q:"¿Qué valora mucho la agencia en los datos de un envío?",o:["El color de las tablas","La trazabilidad de cada número hasta el dato original","El tamaño de los archivos","El nombre del programador"],a:1,e:"Define-XML y la cadena SDTM-ADaM lo permiten."},
{q:"¿Qué son las terminologías controladas de CDISC?",o:["Listas de valores permitidos para muchas variables","Un tipo de ensayo","Un software","Una norma de privacidad"],a:0,e:"Se comprueban con reglas de conformidad antes del envío."},
{q:"En el piloto de mapeo asistido, ¿dónde falló más el asistente?",o:["En los campos estándar","En los campos específicos del estudio","En todos por igual","En ninguno"],a:1,e:"Los campos específicos requieren criterio del programador."},
{q:"¿Por qué cuesta usar historias clínicas para investigar?",o:["Porque se escriben para atender al paciente, con códigos locales y mucho texto libre","Porque están en papel siempre","Porque son demasiado completas","Porque son públicas"],a:0,e:"Hay que extraer, mapear, limpiar y armonizar."},
{q:"¿Qué conserva OMOP además del concepto estándar?",o:["Nada","El código original","El nombre del paciente","La dirección"],a:1,e:"Permite auditar el mapeo."},
{q:"¿Para qué sirve sobre todo FHIR frente a OMOP?",o:["FHIR para mover datos entre sistemas; OMOP para analizarlos en bloque","Son iguales","FHIR para analizar; OMOP para mover","Ninguno sirve"],a:0,e:"Por eso hay proyectos que convierten FHIR a OMOP."},
{q:"En la extracción de tabaquismo con LLM, ¿qué buena práctica se aplicó?",o:["No revisar","Citar la frase de origen y revisar una muestra con un clínico","Inventar los casos dudosos","Borrar las notas"],a:1,e:"Trazabilidad y medición de exactitud."},
{q:"¿Cuál es un fallo típico de integridad de datos?",o:["Usuarios individuales","Repetir análisis hasta obtener un resultado favorable","Audit trail revisado","Copias de seguridad probadas"],a:1,e:"Las agencias lo detectan con frecuencia en inspecciones."},
{q:"¿Qué control técnico es esencial para la integridad?",o:["Usuarios compartidos","Usuarios individuales con perfiles según función","Relojes sin sincronizar","Contraseñas en papel"],a:1,e:"Garantiza la atribución de cada acción."},
{q:"En un sistema de IA, ¿qué hay que controlar además de entradas y salidas?",o:["Solo el precio","Datos de entrenamiento, etiquetas, versión del modelo y resultados de validación","El color de la interfaz","Nada más"],a:1,e:"Para reconstruir qué modelo estaba en uso y cómo se construyó."},
{q:"¿Quién es el encargado del tratamiento?",o:["Quien decide para qué se tratan los datos","Quien trata los datos por cuenta del responsable","El paciente","La agencia"],a:1,e:"Por ejemplo, un proveedor de nube."},
{q:"¿Qué se necesita para enviar datos personales fuera del EEE?",o:["Nada","Garantías como una decisión de adecuación o cláusulas contractuales tipo","Solo el consentimiento verbal","Una factura"],a:1,e:"Importa al elegir proveedores de IA en la nube."},
{q:"¿Qué es el análisis federado?",o:["Centralizar todos los datos","Llevar el código o el modelo a los datos en lugar de mover los datos","Publicar los datos","Borrar los datos"],a:1,e:"Reduce el riesgo de privacidad."},
{q:"¿Qué práctica es un error frecuente de privacidad?",o:["Hacer una evaluación de impacto","Copiar datos de pacientes en herramientas generales no aprobadas","Seudonimizar","Firmar contratos de encargo"],a:1,e:"Es un riesgo grave de cumplimiento."}
];
