Object.assign(X,{
"m3-l1":`
<h3>Para entenderlo desde cero: tipos de estudios clínicos</h3>
<p>Los <strong>ensayos clínicos</strong> son estudios en los que se asigna un tratamiento a los participantes según un protocolo. Los <strong>estudios observacionales</strong> (o no intervencionales) observan lo que ocurre en la práctica habitual, sin decidir el tratamiento. Dentro de los ensayos, hay de fase temprana y tardía, con o sin grupo control, aleatorizados o no, abiertos o con enmascaramiento, en uno o varios países. Los ensayos multicéntricos internacionales de fase III pueden involucrar cientos de centros.</p>
<h3>Profundización: el Reglamento europeo de ensayos clínicos</h3>
<p>El Reglamento (UE) 536/2014 armonizó la autorización de ensayos en la UE. La solicitud se presenta una sola vez en el portal CTIS y la evalúan los Estados miembros implicados de forma coordinada: una parte común (científica) y una parte nacional (aspectos éticos y locales). El reglamento también exige transparencia: mucha información del ensayo y sus resultados se hace pública en CTIS. Desde enero de 2023 los nuevos ensayos deben presentarse por esta vía, y los ensayos en curso tuvieron que transferirse al nuevo sistema.</p>
<h3>Profundización: el consentimiento informado</h3>
<p>Ningún participante puede entrar en un ensayo sin dar su consentimiento libre e informado, tras recibir información comprensible sobre objetivos, procedimientos, riesgos, beneficios y derechos, incluido el de retirarse en cualquier momento. La redacción de hojas de información claras es un caso de uso habitual de la IA generativa, siempre con revisión del comité de ética.</p>
<h3>Caso de estudio: el cronograma de un ensayo de fase III</h3>
<p>Un ensayo de fase III típico puede dedicar muchos meses a la puesta en marcha antes del primer paciente, varios años al reclutamiento y seguimiento, y varios meses más al cierre, análisis e informe. Si el reclutamiento se retrasa un trimestre, todo el calendario de registro se desplaza. Por eso los equipos de operaciones clínicas siguen semanalmente el ritmo de reclutamiento contra lo planificado, y por eso los modelos de previsión de reclutamiento interesan tanto.</p>
<h3>Errores frecuentes</h3>
<p>Confundir estudios observacionales con ensayos. Ignorar que la parte nacional de la evaluación sigue existiendo en la UE. Olvidar la obligación de transparencia de resultados.</p>
`,
"m3-l2":`
<h3>Para entenderlo desde cero: factores críticos para la calidad</h3>
<p>En un ensayo, no todos los datos importan igual. Si se registra mal la hora exacta de una visita rutinaria, el impacto es pequeño; si se registra mal la variable principal o un evento adverso grave, el impacto es enorme. E6(R3) pide identificar esos factores críticos (los que afectan a la seguridad de los participantes y a la fiabilidad de los resultados) y concentrar en ellos los controles.</p>
<h3>Profundización: la estructura de E6(R3)</h3>
<p>La nueva versión se organiza en principios generales aplicables a cualquier ensayo y anexos con detalles. Los principios cubren la protección de los participantes, el consentimiento, la revisión ética, la calidad científica, la gestión basada en riesgo, la proporcionalidad, la claridad del protocolo, la fiabilidad de los datos, las responsabilidades y el uso de sistemas. Su lenguaje es deliberadamente neutral respecto a la tecnología, lo que facilita incorporar herramientas nuevas siempre que sean adecuadas para su finalidad.</p>
<h3>Profundización: gobierno de datos en el ensayo</h3>
<p>E6(R3) presta atención a todo el ciclo de los datos: cómo se capturan, procesan, revisan, protegen y conservan, quién puede acceder y cómo se garantiza la integridad. También a los sistemas informatizados: validación según riesgo, gestión de accesos, audit trail, copias de seguridad y gestión de incidencias. Cualquier herramienta de IA que procese datos del ensayo debe encajar en este gobierno.</p>
<h3>Caso de estudio: indicadores de riesgo en un ensayo</h3>
<p>Un promotor define indicadores de riesgo clave para un ensayo: tasa de eventos adversos por paciente y centro, retraso medio en introducir datos, número de consultas abiertas, desviaciones de protocolo importantes y tasa de abandonos. Un panel calcula estos indicadores cada semana y señala los centros fuera de los umbrales. Un modelo estadístico detecta además patrones atípicos multivariantes. El equipo de monitorización dirige las visitas a los centros señalados y documenta las acciones.</p>
<h3>Errores frecuentes</h3>
<p>Seguir verificando el cien por cien de los datos por inercia. Implantar monitorización centralizada sin documentar las decisiones que genera. Tratar la herramienta de IA como externa al gobierno de datos del ensayo.</p>
`,
"m3-l3":`
<h3>Para entenderlo desde cero: criterios de inclusión y exclusión</h3>
<p>Los criterios de inclusión describen a quién se quiere estudiar (por ejemplo, edad, diagnóstico confirmado, gravedad). Los de exclusión, a quién no se puede incluir por seguridad o para no distorsionar los resultados (otras enfermedades, otros tratamientos, embarazo, participación en otro ensayo). Cuantos más criterios y más estrictos, menos pacientes elegibles y más lento el reclutamiento, pero también menos representativa la población del ensayo.</p>
<h3>Profundización: estimar la viabilidad</h3>
<p>Antes de elegir países y centros, los equipos hacen estudios de viabilidad: cuántos pacientes elegibles hay, cuántos ensayos competidores reclutan la misma población, qué experiencia tiene cada centro. Tradicionalmente se hacía con cuestionarios a los centros, que tienden a sobrestimar. Las consultas sobre datos de historias clínicas armonizadas permiten estimaciones más objetivas, y los LLM facilitan convertir los criterios en consultas.</p>
<h3>Profundización: herramientas para pacientes</h3>
<p>También hay casos de uso orientados a pacientes: buscadores de ensayos en lenguaje sencillo, asistentes que explican qué implica participar y preselección en línea. Deben cumplir las normas sobre información al paciente y no pueden presentarse como promoción de un medicamento en investigación.</p>
<h3>Caso de estudio: evaluar un sistema de preselección</h3>
<p>Para evaluar un sistema que preselecciona pacientes en un hospital, se toma una muestra de historias revisadas manualmente por dos investigadores. Se mide la sensibilidad (de los elegibles reales, cuántos detecta el sistema) y el valor predictivo positivo (de los que señala, cuántos son realmente elegibles). Un sistema con alta sensibilidad y valor predictivo moderado puede ser útil: ahorra revisar miles de historias y el investigador descarta los falsos positivos. Además se compara la distribución por sexo y edad de los preseleccionados frente a la población elegible, para detectar sesgos.</p>
<h3>Errores frecuentes</h3>
<p>Medir solo la exactitud global. No evaluar sesgos. Presentar al paciente información que parezca promocional.</p>
`,
"m3-l4":`
<h3>Para entenderlo desde cero: qué hace Data Management</h3>
<p>Data Management diseña la base de datos del ensayo, define las comprobaciones automáticas (por ejemplo, que una fecha de visita no sea anterior al consentimiento), gestiona las consultas a los centros cuando un dato es dudoso, coordina la codificación médica, concilia datos de distintas fuentes (como el laboratorio central o los eventos adversos graves de la base de seguridad) y finalmente bloquea la base de datos para el análisis. Es un trabajo meticuloso y repetitivo, ideal para la automatización asistida.</p>
<h3>Profundización: documentos que la IA puede ayudar a redactar</h3>
<p>Protocolo y sus enmiendas, hoja de información al paciente, plan de análisis estadístico (con mucho cuidado), plan de gestión de datos, plan de monitorización, informes de monitorización, narrativas de pacientes, CSR, resumen de resultados para registros públicos y resumen en lenguaje sencillo. Existen plantillas de referencia para algunos de ellos, lo que facilita la redacción estructurada.</p>
<h3>Profundización: el TMF</h3>
<p>El archivo maestro del ensayo debe contener los documentos esenciales que permiten reconstruir cómo se hizo el ensayo. Muchos promotores usan un modelo de referencia común de la industria para organizarlo. Mantener el eTMF completo y al día es un esfuerzo continuo y una fuente frecuente de observaciones en inspecciones. La IA puede clasificar documentos, extraer metadatos (centro, fecha, tipo), detectar documentos faltantes o caducados y avisar antes de una inspección.</p>
<h3>Caso de estudio: consultas automáticas con revisión</h3>
<p>Un asistente revisa cada noche los datos nuevos del ensayo y propone consultas para los centros cuando detecta incoherencias que las reglas fijas no cubren, como una medicación concomitante incompatible con un criterio de exclusión. Un gestor de datos revisa las propuestas por la mañana y decide cuáles enviar. Se mide la proporción de propuestas aceptadas para ajustar el asistente. El tiempo de limpieza antes del bloqueo de la base se reduce.</p>
<h3>Errores frecuentes</h3>
<p>Enviar consultas automáticas a los centros sin revisión humana, lo que satura a los centros. Generar documentos sin trazabilidad a los datos. Olvidar la conciliación con la base de seguridad.</p>
`,
"m3-l5":`
<h3>Para entenderlo desde cero: por qué no siempre hay grupo placebo</h3>
<p>En algunas enfermedades graves o raras no es ético ni viable dar placebo a un grupo de pacientes, o hay tan pocos pacientes que dividirlos en dos grupos impide sacar conclusiones. En esos casos se buscan alternativas que mantengan el rigor: comparar con datos externos, usar modelos que predigan la evolución esperada o diseños que asignen más pacientes al tratamiento.</p>
<h3>Profundización: qué piden las agencias</h3>
<p>En general, las agencias piden justificar por qué no es viable un ensayo aleatorizado convencional, garantizar que la población externa es comparable (mismos criterios, misma época, mismas definiciones), medir las variables de la misma manera, preespecificar los métodos estadísticos y los análisis de sensibilidad, y consultar pronto mediante asesoramiento científico. La EMA y la FDA tienen documentos de reflexión y guías sobre el uso de datos de vida real y controles externos.</p>
<h3>Profundización: cualificación de metodologías</h3>
<p>La EMA ofrece un procedimiento de cualificación de nuevas metodologías: un desarrollador presenta un método (por ejemplo, un modelo para predecir resultados de pacientes) y la agencia emite una opinión sobre su uso en un contexto concreto. Es una vía interesante para empresas de IA que quieren que su método sea aceptado en ensayos. La opinión se limita al contexto de uso evaluado.</p>
<h3>Caso de estudio: un gemelo digital en un ensayo de fase II</h3>
<p>Un promotor usa un modelo entrenado con datos históricos para predecir, para cada participante, su evolución esperada sin tratamiento. Esa predicción se incorpora como covariable en el análisis principal, preespecificado en el plan estadístico. El efecto es reducir la variabilidad y, con ello, el número de pacientes necesarios, especialmente en el grupo control. El modelo se congela antes del ensayo y su desempeño se documenta. El promotor consultó con la agencia antes de empezar.</p>
<h3>Errores frecuentes</h3>
<p>Presentar un control externo como sustituto barato y automático del grupo control. Ajustar el modelo después de ver los datos del ensayo. No consultar con la agencia antes.</p>
`
});
Q2.m3=[
{q:"¿Qué diferencia a un estudio observacional de un ensayo clínico?",o:["El observacional asigna el tratamiento","El observacional no decide el tratamiento; observa la práctica habitual","Son iguales","El ensayo no tiene protocolo"],a:1,e:"En el ensayo, el protocolo asigna el tratamiento."},
{q:"¿Qué reglamento armonizó la autorización de ensayos en la UE?",o:["536/2014","2017/745","2024/1689","2016/679"],a:0,e:"El Reglamento de ensayos clínicos, que se tramita en CTIS."},
{q:"¿Qué parte de la evaluación de un ensayo sigue siendo nacional en la UE?",o:["Ninguna","Los aspectos éticos y locales","La parte científica común","La estadística"],a:1,e:"Hay una parte común y una parte nacional."},
{q:"¿Qué derecho tiene siempre un participante en un ensayo?",o:["Elegir el grupo","Retirarse en cualquier momento","Conocer los datos de otros","Cobrar por resultados"],a:1,e:"Forma parte del consentimiento informado."},
{q:"¿Qué pasa si el reclutamiento se retrasa un trimestre?",o:["Nada","Se desplaza todo el calendario hasta el registro","Se cancela el ensayo","Se acelera el análisis"],a:1,e:"Por eso la previsión de reclutamiento interesa tanto."},
{q:"¿Qué son los factores críticos para la calidad?",o:["Todos los datos por igual","Los que afectan a la seguridad de los participantes y a la fiabilidad de los resultados","Los datos administrativos","Los costes"],a:1,e:"E6(R3) pide concentrar en ellos los controles."},
{q:"¿Cómo es el lenguaje de E6(R3) respecto a la tecnología?",o:["Prohíbe la IA","Es neutral, lo que facilita incorporar herramientas adecuadas","Exige un proveedor concreto","No habla de sistemas"],a:1,e:"Lo importante es que la herramienta sea adecuada para su finalidad."},
{q:"¿Qué es un indicador de riesgo clave en un ensayo?",o:["Una medida como la tasa de eventos adversos o el retraso en introducir datos por centro","El precio del fármaco","El número de comerciales","El logotipo"],a:0,e:"Permite señalar centros fuera de umbral."},
{q:"¿Qué efecto tienen muchos criterios de exclusión estrictos?",o:["Más pacientes elegibles","Menos pacientes elegibles y población menos representativa","Ninguno","Ensayos más baratos siempre"],a:1,e:"Hay un equilibrio entre seguridad, señal y reclutamiento."},
{q:"¿Por qué los cuestionarios de viabilidad a centros son limitados?",o:["Porque tienden a sobrestimar el número de pacientes","Porque son ilegales","Porque los rellena la agencia","No lo son"],a:0,e:"Las consultas sobre datos armonizados son más objetivas."},
{q:"¿Qué es el valor predictivo positivo de un sistema de preselección?",o:["De los elegibles reales, cuántos detecta","De los que señala, cuántos son realmente elegibles","El coste por paciente","La velocidad"],a:1,e:"La sensibilidad es la proporción de elegibles detectados."},
{q:"¿Qué se compara para detectar sesgos en la preselección?",o:["El color de la interfaz","La distribución por sexo y edad de los preseleccionados frente a la población elegible","El número de médicos","Los precios"],a:1,e:"Ayuda a ver si el sistema infrarrepresenta grupos."},
{q:"¿Qué hace Data Management al final del ensayo?",o:["Redacta la publicidad","Bloquea la base de datos para el análisis","Fabrica la medicación","Selecciona centros"],a:1,e:"Tras limpiar, codificar y conciliar los datos."},
{q:"¿Qué es la conciliación con la base de seguridad?",o:["Comparar los eventos adversos graves del ensayo con los registrados en farmacovigilancia","Pagar a los centros","Firmar contratos","Traducir documentos"],a:0,e:"Debe haber coherencia entre ambas fuentes."},
{q:"¿Qué riesgo tiene enviar consultas automáticas sin revisión humana?",o:["Ninguno","Saturar a los centros con consultas innecesarias","Mejorar siempre la calidad","Bloquear la base"],a:1,e:"Un gestor de datos debe revisar las propuestas."},
{q:"¿Qué puede hacer la IA en el eTMF?",o:["Firmar documentos","Clasificar, extraer metadatos y detectar documentos faltantes o caducados","Sustituir al inspector","Nada"],a:1,e:"El TMF incompleto es una observación frecuente."},
{q:"¿Por qué a veces no hay grupo placebo?",o:["Por ahorro","Porque en algunas enfermedades graves o raras no es ético o viable","Porque las agencias lo prohíben siempre","Por falta de centros"],a:1,e:"Se buscan alternativas rigurosas."},
{q:"¿Qué ofrece el procedimiento de cualificación de metodologías de la EMA?",o:["Una autorización de comercialización","Una opinión sobre el uso de un método en un contexto concreto","Financiación","Una patente"],a:1,e:"La opinión se limita al contexto evaluado."},
{q:"En el caso del gemelo digital, ¿cuándo se congeló el modelo?",o:["Después de ver los resultados","Antes del ensayo","Nunca","A mitad del ensayo"],a:1,e:"Congelar y preespecificar evita sesgos."},
{q:"¿Cómo se incorporó la predicción del gemelo digital al análisis?",o:["Sustituyendo al grupo control","Como covariable preespecificada en el análisis principal","Como variable principal","No se usó"],a:1,e:"Reduce la variabilidad y el número de pacientes necesarios."}
];
