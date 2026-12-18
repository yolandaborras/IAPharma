M.push({
id:"m1",
t:"El negocio farmacéutico",
d:"Cómo nace, se aprueba, se fabrica y se vende un medicamento, y quién decide qué dentro de una farmacéutica.",
l:[
{id:"m1-l1",t:"La cadena de valor del medicamento",b:`
<p>Un medicamento recorre seis grandes etapas antes de llegar al paciente y sigue vigilado mientras está en el mercado. Entender este recorrido es la base de cualquier propuesta de IA, porque cada etapa tiene sus datos, sus plazos, sus documentos y sus responsables.</p>
<h3>1. Descubrimiento</h3>
<p>Se identifica una diana biológica relacionada con una enfermedad y se buscan candidatos capaces de actuar sobre ella. Es la etapa más exploratoria: se prueban muchas ideas y casi todas se descartan. Para tu trabajo basta con saber que produce un candidato y un expediente de datos de laboratorio que alimenta las fases siguientes.</p>
<h3>2. Desarrollo preclínico</h3>
<p>El candidato se estudia en laboratorio para conocer su farmacología y su seguridad antes de administrarlo a personas. Estos estudios se hacen bajo buenas prácticas de laboratorio (GLP) y sus resultados son imprescindibles para pedir autorización de ensayo clínico.</p>
<h3>3. Desarrollo clínico</h3>
<p>Es la parte más larga y cara. La <strong>fase I</strong> se centra en la seguridad y la dosis, normalmente con pocos participantes. La <strong>fase II</strong> busca una primera evidencia de eficacia y afina la dosis; es donde fracasan más proyectos. La <strong>fase III</strong> confirma eficacia y seguridad en poblaciones grandes y genera la evidencia principal para el registro.</p>
<h3>4. Registro</h3>
<p>La empresa presenta un dosier con todos los datos de calidad, preclínicos y clínicos en formato CTD. En la Unión Europea, muchos medicamentos innovadores pasan obligatoriamente por el procedimiento centralizado de la EMA; otros pueden ir por procedimientos nacionales, descentralizados o de reconocimiento mutuo. En España la autoridad nacional es la AEMPS; en Estados Unidos, la FDA.</p>
<h3>5. Fabricación y distribución</h3>
<p>El medicamento se produce lote a lote bajo buenas prácticas de fabricación (GMP) y se distribuye bajo buenas prácticas de distribución (GDP). Cada lote necesita la certificación de una persona cualificada antes de salir al mercado.</p>
<h3>6. Comercialización y vigilancia</h3>
<p>Tras la autorización hay que conseguir precio y reembolso (acceso al mercado), informar a los profesionales (Medical Affairs y comercial) y vigilar la seguridad durante toda la vida del producto (farmacovigilancia). Los estudios posteriores a la autorización se llaman a veces fase IV.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Si un cliente te pide "IA para acelerar el desarrollo", pregunta en qué etapa. Acortar un mes el reclutamiento de una fase III, automatizar la redacción de un informe de seguridad o reducir desviaciones en planta son proyectos completamente distintos, con datos, usuarios y requisitos regulatorios diferentes.</div>
<h3>Ideas clave</h3>
<p>El desarrollo dura muchos años y la mayoría de candidatos no llegan al mercado. Por eso el sector valora mucho cualquier mejora que ahorre tiempo en el camino crítico o que permita descartar antes lo que va a fallar. Cada etapa está regulada por su propia familia de buenas prácticas, lo que condiciona cómo se puede usar la IA en ella.</p>
`},
{id:"m1-l2",t:"Quién es quién dentro de una farmacéutica",b:`
<p>Como consultora, tu primer trabajo es saber con quién hablas y qué le importa. Estos son los departamentos que más vas a tratar.</p>
<h3>I+D y Clinical Operations</h3>
<p>I+D diseña la estrategia científica. Clinical Operations ejecuta los ensayos: selecciona centros, gestiona proveedores, controla presupuestos y plazos. Sus indicadores típicos son tiempo de arranque de centros, ritmo de reclutamiento y calidad de los datos.</p>
<h3>Regulatory Affairs</h3>
<p>Es el puente con las agencias. Prepara los dosieres de registro, responde a sus preguntas, gestiona variaciones (cambios en un medicamento ya autorizado) y vigila la normativa. Trabaja con enormes volúmenes de documentación y plazos estrictos, por eso es uno de los departamentos con más interés en la IA generativa.</p>
<h3>Medical Affairs</h3>
<p>Aporta la voz científica tras la autorización: responde consultas médicas, forma a profesionales, genera evidencia adicional y revisa los materiales. Está separado del área comercial para garantizar independencia científica.</p>
<h3>Pharmacovigilance (seguridad)</h3>
<p>Recoge, evalúa y comunica los posibles efectos adversos. Tiene obligaciones legales con plazos de días, así que valora todo lo que reduzca carga manual sin perder trazabilidad.</p>
<h3>Quality Assurance</h3>
<p>Garantiza que todo se hace según las buenas prácticas. Aprueba procedimientos, gestiona desviaciones y auditorías, y valida sistemas informáticos. Es el departamento que tendrá que aprobar casi cualquier sistema de IA que toque procesos regulados. Conviene tenerlo de aliado desde el principio.</p>
<h3>Manufacturing y Supply Chain</h3>
<p>Producen y distribuyen. Les interesa el rendimiento de los lotes, la disponibilidad de los equipos, evitar roturas de stock y reducir desviaciones.</p>
<h3>Market Access y Comercial</h3>
<p>Market Access negocia precio y reembolso con las autoridades sanitarias y demuestra el valor del medicamento. Comercial lleva la relación con hospitales y profesionales dentro de un marco muy regulado de promoción.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un asistente que redacta respuestas a consultas médicas interesa a Medical Affairs. Pero Quality Assurance preguntará cómo se valida, Regulatory si el contenido respeta la ficha técnica aprobada y Pharmacovigilance cómo se detectan posibles efectos adversos mencionados en la consulta. Un buen proyecto identifica a todos desde el primer día.</div>
<h3>Ideas clave</h3>
<p>Cada departamento tiene sus propios indicadores y riesgos. Una propuesta convence cuando habla en el idioma del departamento dueño del proceso y anticipa las preguntas de calidad, regulatorio y seguridad.</p>
`},
{id:"m1-l3",t:"El ecosistema: biotech, genéricos, CRO, CDMO y acceso",b:`
<p>Una farmacéutica no trabaja sola. Saber cómo se reparte el trabajo en el sector te ayuda a encontrar clientes y a entender quién tiene los datos.</p>
<h3>Tipos de empresa</h3>
<p><strong>Big pharma</strong>: grandes empresas con toda la cadena de valor y equipos internos de datos. <strong>Biotech</strong>: empresas más pequeñas centradas en investigación, que a menudo externalizan casi todo. <strong>Genéricos</strong>: fabrican copias de medicamentos cuya patente ha expirado, con márgenes ajustados y foco en eficiencia de fabricación y registro. <strong>Biosimilares</strong>: equivalentes de medicamentos biológicos, con exigencias de desarrollo más altas que un genérico.</p>
<h3>Proveedores especializados</h3>
<p>Las <strong>CRO</strong> (Contract Research Organizations) ejecutan ensayos clínicos por encargo y gestionan enormes cantidades de datos de muchos clientes. Las <strong>CDMO</strong> fabrican por encargo. Ambas compiten en eficiencia y les interesa mucho la automatización. También hay proveedores de software clínico, de farmacovigilancia y de gestión documental que integran IA en sus productos.</p>
<h3>Autoridades</h3>
<p>En Europa, la EMA coordina la evaluación científica y la Comisión Europea concede las autorizaciones centralizadas. Cada país tiene su agencia (en España, la AEMPS). En Estados Unidos, la FDA. Los ensayos en la UE se tramitan a través del portal CTIS bajo el Reglamento de ensayos clínicos 536/2014.</p>
<h3>Acceso al mercado</h3>
<p>Tener la autorización no basta para vender. Los organismos de evaluación de tecnologías sanitarias (HTA) analizan si el medicamento aporta valor frente a las alternativas y a qué coste. En España, tras la evaluación, la Comisión Interministerial de Precios de los Medicamentos decide precio y financiación. La UE aplica desde 2025 un reglamento de evaluación clínica conjunta para algunos medicamentos.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Una CRO que gestiona cien ensayos a la vez es un cliente ideal para un sistema de monitorización centralizada con IA: tiene volumen, datos estandarizados y un incentivo directo para reducir visitas a centros. Una biotech pequeña, en cambio, quizá no tenga datos propios suficientes pero sí documentación regulatoria que redactar.</div>
<h3>Ideas clave</h3>
<p>Quien tiene los datos no siempre es quien toma la decisión. En muchos proyectos intervienen la farmacéutica, la CRO y un proveedor de software, y el contrato entre ellos determina qué datos se pueden usar para entrenar o evaluar un modelo.</p>
`},
{id:"m1-l4",t:"Las guías ICH y las buenas prácticas GxP",b:`
<p>GxP es el nombre genérico de las buenas prácticas reguladas. Son la razón por la que un proyecto de IA en pharma es distinto de uno en cualquier otro sector.</p>
<h3>Las familias GxP</h3>
<p><strong>GLP</strong> (laboratorio, estudios preclínicos), <strong>GCP</strong> (ensayos clínicos), <strong>GMP</strong> (fabricación), <strong>GDP</strong> (distribución) y <strong>GVP</strong> (farmacovigilancia). Un sistema informático que influye en la calidad del producto, la seguridad del paciente o la integridad de los datos dentro de estos ámbitos se considera un sistema GxP y debe estar validado.</p>
<h3>Qué es ICH</h3>
<p>El Consejo Internacional de Armonización reúne a autoridades y a la industria para acordar guías técnicas comunes. Sus guías se agrupan en cuatro familias:</p>
<p><strong>Q (calidad)</strong>: por ejemplo Q8 (desarrollo farmacéutico), Q9 (gestión de riesgos de calidad), Q10 (sistema de calidad farmacéutico). <strong>S (seguridad)</strong>: estudios preclínicos. <strong>E (eficacia)</strong>: por ejemplo E6 (buena práctica clínica) y E9 (estadística en ensayos). <strong>M (multidisciplinar)</strong>: por ejemplo M4, que define el formato CTD del dosier.</p>
<h3>Por qué importa para la IA</h3>
<p>Las guías ICH no hablan casi nunca de IA directamente, pero fijan los principios que cualquier sistema debe respetar: gestión de riesgos, control de cambios, documentación y trazabilidad. Cuando propones IA para un proceso regulado, tu argumento debe encajar con estos principios.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> ICH Q9 pide gestionar riesgos de calidad con un enfoque proporcional. Eso te da un argumento muy útil: un modelo que solo sugiere y siempre revisa una persona tiene menos riesgo que uno que decide solo, y por tanto puede validarse con menos carga. Usa el lenguaje de riesgo de Q9 en tus propuestas.</div>
<h3>Ideas clave</h3>
<p>GxP no prohíbe la IA: exige demostrar que el sistema hace lo que debe, que está controlado y que se puede auditar. Conocer las guías ICH te permite hablar el mismo idioma que Quality Assurance y Regulatory Affairs.</p>
`}
],
q:[
{q:"¿En qué fase clínica fracasan más proyectos de desarrollo?",o:["Fase I","Fase II","Fase III","Fase IV"],a:1,e:"La fase II es la primera prueba real de eficacia y es donde se descartan más candidatos."},
{q:"¿Cuál es el objetivo principal de la fase I?",o:["Confirmar eficacia en miles de pacientes","Estudiar seguridad y dosis","Negociar el precio","Vigilar efectos a largo plazo"],a:1,e:"La fase I se centra en seguridad, tolerancia y dosis."},
{q:"¿Qué genera la evidencia principal para el registro de un medicamento?",o:["Los estudios preclínicos","La fase I","La fase III","La farmacovigilancia"],a:2,e:"La fase III confirma eficacia y seguridad en poblaciones amplias."},
{q:"¿Qué buenas prácticas rigen la fabricación?",o:["GCP","GLP","GMP","GVP"],a:2,e:"GMP: Good Manufacturing Practice."},
{q:"¿Qué departamento es el puente principal con las agencias reguladoras?",o:["Medical Affairs","Regulatory Affairs","Comercial","Supply Chain"],a:1,e:"Regulatory Affairs prepara dosieres y gestiona la relación con las agencias."},
{q:"¿Quién suele tener que aprobar un sistema de IA que toca procesos GxP?",o:["Marketing","Quality Assurance","Recursos Humanos","Finanzas"],a:1,e:"Quality Assurance valida sistemas y aprueba procedimientos regulados."},
{q:"¿Qué es una CRO?",o:["Una agencia reguladora","Una empresa que ejecuta ensayos clínicos por encargo","Un fabricante de genéricos","Un comité de ética"],a:1,e:"Contract Research Organization."},
{q:"¿Qué es una CDMO?",o:["Un fabricante por encargo","Un organismo de evaluación","Un tipo de ensayo","Un estándar de datos"],a:0,e:"Contract Development and Manufacturing Organization."},
{q:"¿Qué autoridad nacional evalúa medicamentos en España?",o:["EMA","FDA","AEMPS","ICH"],a:2,e:"La Agencia Española de Medicamentos y Productos Sanitarios."},
{q:"¿Qué portal se usa para tramitar ensayos clínicos en la UE?",o:["eCTD","CTIS","EudraVigilance","ClinicalTrials.gov"],a:1,e:"CTIS es el portal del Reglamento 536/2014."},
{q:"¿Qué hace Market Access?",o:["Fabrica lotes","Negocia precio y reembolso demostrando valor","Codifica eventos adversos","Diseña moléculas"],a:1,e:"Market Access trabaja con las autoridades de precio y financiación."},
{q:"¿Qué familia de guías ICH trata la calidad?",o:["E","S","Q","M"],a:2,e:"Q de Quality: Q8, Q9, Q10..."},
{q:"¿Qué guía ICH trata la gestión de riesgos de calidad?",o:["Q9","E6","M4","S1"],a:0,e:"ICH Q9 (revisada como Q9(R1))."},
{q:"¿Qué guía ICH define la buena práctica clínica?",o:["Q10","E6","M4","E9"],a:1,e:"ICH E6, en su revisión R3."},
{q:"¿Qué define ICH M4?",o:["El formato CTD del dosier","La estadística de ensayos","La validación de software","La farmacovigilancia"],a:0,e:"M4 establece el Common Technical Document."},
{q:"¿Por qué Medical Affairs está separado de Comercial?",o:["Por costes","Para garantizar independencia científica","Porque lo exige la ICH M4","No están separados"],a:1,e:"La separación protege la independencia del intercambio científico."},
{q:"¿Qué necesita cada lote antes de salir al mercado?",o:["La firma del director comercial","La certificación de una persona cualificada","Un informe de HTA","Un ensayo de fase IV"],a:1,e:"La persona cualificada certifica cada lote."},
{q:"Un sistema informático que influye en la seguridad del paciente dentro de un ámbito GxP...",o:["Puede usarse sin más","Debe estar validado","Solo necesita una licencia","Debe ser de código abierto"],a:1,e:"Los sistemas GxP deben validarse."},
{q:"¿Qué argumento de ICH Q9 es útil al proponer IA?",o:["Que todo sistema debe validarse igual","El enfoque proporcional al riesgo","Que la IA está prohibida","Que no hace falta documentar"],a:1,e:"Un riesgo menor (humano en el circuito) permite una validación proporcional."},
{q:"¿Qué tipo de empresa suele externalizar casi todo su desarrollo?",o:["Big pharma","Biotech pequeña","CDMO","Agencia reguladora"],a:1,e:"Las biotech pequeñas dependen mucho de CRO y CDMO."}
]
});
