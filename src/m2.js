M.push({
id:"m2",
t:"Datos, estándares y privacidad",
d:"Qué datos genera el sector, qué estándares los ordenan y qué reglas limitan su uso.",
l:[
{id:"m2-l1",t:"Tipos de datos en pharma",b:`
<p>En pharma, el cuello de botella de un proyecto de IA casi nunca es el modelo: es encontrar, entender y poder usar los datos. Este mapa te ayuda a saber qué pedir y a quién.</p>
<h3>Los grandes bloques</h3>
<p><strong>Datos de investigación</strong>: resultados de laboratorio y de estudios preclínicos, normalmente en sistemas de laboratorio (LIMS, cuadernos electrónicos). <strong>Datos clínicos</strong>: los que se recogen en los ensayos mediante cuadernos de recogida electrónicos (eCRF) en sistemas EDC, más datos de laboratorio central, dispositivos y cuestionarios de pacientes (ePRO). <strong>Datos de vida real</strong>: historias clínicas electrónicas, registros de enfermedades, datos de dispensación y de aseguradoras.</p>
<p><strong>Datos de fabricación</strong>: señales de sensores, registros de lote electrónicos, resultados de control de calidad, desviaciones y CAPA. <strong>Datos de seguridad</strong>: notificaciones de reacciones adversas y su evaluación. <strong>Datos documentales</strong>: protocolos, informes, procedimientos, dosieres de registro y correspondencia con agencias. Este último bloque es enorme y es el terreno natural de los LLM.</p>
<h3>Estructurados y no estructurados</h3>
<p>Los datos clínicos de un ensayo están muy estructurados. La mayor parte del conocimiento de una farmacéutica, en cambio, está en texto libre: narrativas de casos de seguridad, informes de desviación, notas médicas. Convertir ese texto en datos estructurados es uno de los casos de uso más rentables de la IA generativa.</p>
<h3>Quién es el dueño</h3>
<p>Cada sistema tiene un propietario de negocio y un propietario técnico. Antes de prometer nada, averigua quién puede autorizar el uso de los datos, con qué finalidad se recogieron y qué dice el contrato o el consentimiento de los pacientes.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Quieres un modelo que prediga qué centros reclutarán bien. Necesitas el histórico de ensayos (Clinical Operations, sistema CTMS), quizá datos de la CRO (contrato) y datos públicos de ClinicalTrials.gov. La primera reunión no es técnica: es para saber si puedes cruzar esas fuentes.</div>
<h3>Ideas clave</h3>
<p>Antes de diseñar un modelo, mapea qué datos existen, en qué sistema, con qué calidad y con qué permiso de uso. Esa pregunta ahorra meses.</p>
`},
{id:"m2-l2",t:"Estándares clínicos CDISC",b:`
<p>CDISC es la organización que define los estándares de datos de investigación clínica. La FDA exige varios de ellos en los envíos electrónicos de estudios y la agencia japonesa también; en Europa son la práctica habitual del sector.</p>
<h3>Los estándares principales</h3>
<p><strong>CDASH</strong> define cómo recoger los datos en el ensayo, es decir, cómo diseñar el cuaderno de recogida. <strong>SDTM</strong> define cómo organizar los datos tabulados que se entregan a la agencia, agrupados en dominios. <strong>ADaM</strong> define los conjuntos de datos preparados para el análisis estadístico, con trazabilidad hasta SDTM. <strong>SEND</strong> es el equivalente de SDTM para estudios preclínicos. <strong>Define-XML</strong> describe los metadatos: qué significa cada variable y de dónde sale.</p>
<h3>Cómo es SDTM por dentro</h3>
<p>Cada dominio tiene un código de dos letras: DM (demografía), AE (eventos adversos), CM (medicación concomitante), LB (laboratorio), VS (constantes vitales), EX (exposición al tratamiento). Cada fila representa una observación y las variables siguen nombres estándar. En AE, por ejemplo, USUBJID identifica al sujeto, AETERM recoge el término tal como lo escribió el investigador y AEDECOD el término codificado con MedDRA.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> El investigador escribe "dolor de cabeza fuerte desde ayer". En SDTM, AETERM guarda ese texto literal, AEDECOD guarda el término preferente MedDRA "Cefalea", AESTDTC la fecha de inicio en formato ISO 8601 y AESEV la intensidad. Un LLM puede proponer la codificación y la fecha, pero un codificador humano valida.</div>
<h3>Dónde aporta la IA</h3>
<p>Mapear datos de origen a SDTM sigue siendo muy manual. La IA ayuda a proponer mapeos, generar especificaciones, detectar inconsistencias entre dominios y escribir el código de transformación. También a generar Define-XML y la documentación de revisión. Son casos con retorno claro porque el trabajo se repite en cada estudio.</p>
<h3>Ideas clave</h3>
<p>Si un proyecto toca datos de ensayos, va a tocar CDISC. Conocer la lógica de dominios y la cadena CDASH, SDTM, ADaM te permite entender las conversaciones de Data Management y Bioestadística y detectar oportunidades de automatización.</p>
`},
{id:"m2-l3",t:"Interoperabilidad, vida real y terminologías",b:`
<p>Fuera de los ensayos, los datos sanitarios viven en sistemas hospitalarios muy diversos. Dos estándares permiten trabajar con ellos de forma sistemática.</p>
<h3>HL7 FHIR</h3>
<p>FHIR es un estándar para intercambiar datos sanitarios mediante recursos (Patient, Observation, Condition, MedicationRequest...) accesibles por API. Es la base de la interoperabilidad moderna entre hospitales, aplicaciones y plataformas de investigación. Si un proyecto necesita leer datos de una historia clínica en tiempo real, probablemente pase por FHIR.</p>
<h3>OMOP y OHDSI</h3>
<p>El modelo común de datos OMOP, mantenido por la comunidad OHDSI, transforma datos de distintas fuentes a una misma estructura y vocabulario. Así, el mismo análisis puede ejecutarse en hospitales de varios países sin mover los datos: cada centro ejecuta el código en local y comparte solo resultados agregados. La red europea DARWIN EU de la EMA trabaja sobre OMOP.</p>
<h3>Terminologías</h3>
<p><strong>MedDRA</strong>: terminología médica para eventos adversos y regulatoria, jerárquica (de términos de nivel bajo a clases de órganos y sistemas). <strong>WHODrug</strong>: diccionario de medicamentos. <strong>SNOMED CT</strong>: terminología clínica muy amplia. <strong>CIE (ICD)</strong>: clasificación de enfermedades. <strong>LOINC</strong>: pruebas de laboratorio. <strong>ATC</strong>: clasificación anatómica, terapéutica y química de medicamentos.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un hospital registra un diagnóstico en CIE-10 y otro en SNOMED. Al convertir ambos a OMOP, los dos quedan mapeados a un mismo concepto estándar, y una consulta como "pacientes con diabetes tipo 2 tratados con metformina" funciona igual en los dos.</div>
<h3>Dónde aporta la IA</h3>
<p>Mapear términos locales a vocabularios estándar, extraer conceptos clínicos de notas en texto libre y convertir criterios escritos en consultas sobre OMOP. Los LLM son buenos en estas tareas, pero necesitan validación porque un mapeo erróneo contamina todos los análisis posteriores.</p>
<h3>Ideas clave</h3>
<p>FHIR mueve datos; OMOP los armoniza para analizarlos; las terminologías dan significado común. Los tres aparecerán en cualquier proyecto de evidencia de vida real.</p>
`},
{id:"m2-l4",t:"Integridad de datos: ALCOA+",b:`
<p>La integridad de datos es una obsesión de las agencias, y con razón: si los datos no son fiables, ninguna decisión basada en ellos lo es. Cualquier sistema de IA que genere o modifique datos GxP hereda estas exigencias.</p>
<h3>ALCOA+</h3>
<p>Un dato debe ser <strong>Atribuible</strong> (se sabe quién lo generó o cambió), <strong>Legible</strong>, <strong>Contemporáneo</strong> (registrado cuando ocurre), <strong>Original</strong> (o copia verificada) y <strong>Exacto</strong>. El "+" añade <strong>Completo</strong>, <strong>Consistente</strong>, <strong>Duradero</strong> y <strong>Disponible</strong>.</p>
<h3>Audit trail</h3>
<p>Los sistemas GxP deben registrar automáticamente quién creó, cambió o borró un dato, cuándo y por qué, sin que el usuario pueda alterar ese registro. En Europa lo exige el Anexo 11 de las GMP; en Estados Unidos, la norma 21 CFR Part 11 sobre registros y firmas electrónicas.</p>
<h3>Qué implica para un sistema de IA</h3>
<p>Hay que poder reconstruir cómo se produjo cada resultado: qué versión del modelo, con qué datos de entrada, qué salida dio y quién la revisó y aprobó. En un sistema con LLM eso incluye la versión del prompt y de los documentos recuperados. Los datos de entrenamiento también deben estar controlados: origen, versión y criterios de selección.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un asistente propone la codificación MedDRA de un evento adverso y el codificador la acepta. El registro debe guardar la propuesta del modelo, la versión del modelo, la decisión del codificador, su identidad y la hora. Si un inspector pregunta dentro de tres años, se puede reconstruir todo.</div>
<h3>Ideas clave</h3>
<p>Diseña la trazabilidad desde el principio, no al final. Un piloto brillante sin audit trail tendrá que rehacerse antes de pasar a producción en un entorno regulado.</p>
`},
{id:"m2-l5",t:"Privacidad: RGPD, EHDS y datos sintéticos",b:`
<p>Los datos de salud son de los más protegidos por la ley europea. Conocer las reglas básicas evita propuestas inviables.</p>
<h3>RGPD</h3>
<p>Los datos relativos a la salud son una categoría especial (artículo 9), cuyo tratamiento está prohibido salvo excepciones, como el consentimiento explícito, razones de salud pública o la investigación científica con garantías adecuadas. Hay que definir la base legal, la finalidad, minimizar los datos y, cuando hay alto riesgo, hacer una evaluación de impacto (EIPD).</p>
<h3>Seudonimizar no es anonimizar</h3>
<p>Seudonimizar es sustituir los identificadores directos por un código, guardando la clave por separado. Los datos siguen siendo personales y el RGPD sigue aplicando. Anonimizar es hacer que la persona no pueda reidentificarse por ningún medio razonable; solo entonces los datos salen del RGPD. En salud, la anonimización real es difícil: una combinación de edad, código postal y diagnóstico raro puede identificar a alguien.</p>
<h3>Espacio Europeo de Datos Sanitarios</h3>
<p>El Reglamento del Espacio Europeo de Datos Sanitarios (EHDS), aprobado en 2025, crea un marco para el uso primario (atención al paciente) y secundario (investigación, innovación, políticas públicas) de los datos de salud. Para el uso secundario, se solicitará acceso a organismos nacionales que permitirán trabajar en entornos seguros. Su aplicación será progresiva durante varios años.</p>
<h3>Datos sintéticos</h3>
<p>Son datos generados artificialmente que imitan las propiedades estadísticas de los reales. Sirven para desarrollar, probar sistemas y formar equipos sin exponer pacientes. Herramientas como Synthea generan historias clínicas sintéticas completas. No sustituyen a los datos reales para conclusiones científicas, y hay que comprobar que no reproduzcan registros reales.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Para un piloto de extracción de datos de notificaciones de seguridad, empieza con narrativas sintéticas. Así validas la arquitectura y las métricas sin pedir acceso a datos reales. Cuando el sistema funcione, la conversación con privacidad será más fácil porque tendrás claro qué datos necesitas exactamente.</div>
<h3>Ideas clave</h3>
<p>Antes de mover datos de pacientes a un modelo o a un proveedor en la nube, define base legal, finalidad, ubicación de los datos y medidas de seguridad, con el delegado de protección de datos.</p>
`}
],
q:[
{q:"¿Dónde suele estar el cuello de botella de un proyecto de IA en pharma?",o:["En la elección del modelo","En los datos","En la potencia de cálculo","En la interfaz"],a:1,e:"Encontrar, entender y poder usar los datos es lo más difícil."},
{q:"¿En qué sistema se recogen los datos de un ensayo clínico?",o:["LIMS","EDC","ERP","CRM"],a:1,e:"Los cuadernos electrónicos (eCRF) se gestionan en sistemas EDC."},
{q:"¿Qué estándar CDISC define los datos tabulados que se entregan a la agencia?",o:["CDASH","SDTM","ADaM","LOINC"],a:1,e:"SDTM organiza los datos por dominios."},
{q:"¿Qué estándar CDISC prepara los datos para el análisis estadístico?",o:["ADaM","SEND","CDASH","FHIR"],a:0,e:"ADaM, con trazabilidad hasta SDTM."},
{q:"¿Qué dominio SDTM contiene los eventos adversos?",o:["DM","AE","LB","EX"],a:1,e:"AE = Adverse Events."},
{q:"En SDTM, ¿qué variable guarda el término literal del investigador?",o:["AEDECOD","AETERM","USUBJID","AESEV"],a:1,e:"AETERM es el texto original; AEDECOD el término codificado."},
{q:"¿Qué es SEND?",o:["El equivalente a SDTM para estudios preclínicos","Un formato de envío a la EMA","Un diccionario de fármacos","Un portal de ensayos"],a:0,e:"SEND estandariza datos no clínicos."},
{q:"¿Para qué sirve HL7 FHIR?",o:["Para codificar eventos adversos","Para intercambiar datos sanitarios mediante API","Para validar software","Para calcular señales"],a:1,e:"FHIR define recursos sanitarios intercambiables."},
{q:"¿Qué permite el modelo OMOP?",o:["Ejecutar el mismo análisis en distintas fuentes armonizadas","Fabricar lotes","Redactar dosieres","Firmar electrónicamente"],a:0,e:"OMOP armoniza estructura y vocabularios."},
{q:"¿Qué red de la EMA usa OMOP?",o:["CTIS","DARWIN EU","EudraLex","IRIS"],a:1,e:"DARWIN EU genera evidencia de vida real sobre OMOP."},
{q:"¿Qué terminología se usa para codificar eventos adversos?",o:["LOINC","MedDRA","ATC","WHODrug"],a:1,e:"MedDRA es la terminología regulatoria médica."},
{q:"¿Qué codifica WHODrug?",o:["Medicamentos","Diagnósticos","Pruebas de laboratorio","Procedimientos"],a:0,e:"WHODrug es un diccionario de medicamentos."},
{q:"¿Qué significa la C de ALCOA?",o:["Completo","Contemporáneo","Confidencial","Certificado"],a:1,e:"Contemporáneo: registrado cuando ocurre. Completo es del '+'."},
{q:"¿Qué norma de EE. UU. regula registros y firmas electrónicas?",o:["21 CFR Part 11","ICH E9","HIPAA Part 2","ISO 9001"],a:0,e:"21 CFR Part 11."},
{q:"¿Qué debe registrar un audit trail?",o:["Solo los errores","Quién, cuándo y por qué se creó o cambió un dato","Solo los accesos","La velocidad del sistema"],a:1,e:"Y el usuario no debe poder alterarlo."},
{q:"En un sistema con LLM, ¿qué conviene guardar para la trazabilidad?",o:["Solo la respuesta final","Versión del modelo, prompt, entradas, salida y revisión humana","Solo el nombre del usuario","Nada, el modelo es determinista"],a:1,e:"Hay que poder reconstruir cómo se produjo cada resultado."},
{q:"Según el RGPD, los datos de salud son...",o:["Datos ordinarios","Una categoría especial","Datos públicos","Datos anónimos"],a:1,e:"Artículo 9 del RGPD."},
{q:"Los datos seudonimizados...",o:["Quedan fuera del RGPD","Siguen siendo datos personales","Son siempre anónimos","No pueden usarse en investigación"],a:1,e:"Mientras exista una clave de reidentificación, son personales."},
{q:"¿Qué regula el EHDS?",o:["Los precios de medicamentos","El uso primario y secundario de datos de salud en la UE","La fabricación GMP","Los ensayos en animales"],a:1,e:"Espacio Europeo de Datos Sanitarios."},
{q:"¿Para qué son útiles los datos sintéticos?",o:["Para sustituir los datos reales en el registro","Para desarrollar y probar sin exponer pacientes","Para evitar validar","Para eludir el RGPD siempre"],a:1,e:"Sirven para desarrollo y pruebas, no para conclusiones científicas."}
]
});
