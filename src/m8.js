M.push({
id:"m8",
t:"Gestión de proyectos de IA en pharma",
d:"Llevar un proyecto de IA desde la idea hasta producción dentro de una organización regulada.",
l:[
{id:"m8-l1",t:"Descubrir y priorizar casos de uso",b:`
<p>El éxito de un programa de IA se decide en la selección de casos. Elegir mal el primero puede cerrar la puerta a los siguientes.</p>
<h3>Cómo descubrir casos</h3>
<p>Entrevista a cada departamento con preguntas sobre su trabajo, no sobre IA: qué tareas repiten, dónde pierden más tiempo, qué errores les preocupan, qué plazos sufren, qué información les cuesta encontrar. Revisa indicadores existentes (tiempos de ciclo, desviaciones, retrasos) para cuantificar el dolor. Recoge también ideas de abajo arriba: los técnicos suelen saber dónde está el trabajo inútil.</p>
<h3>Criterios de priorización</h3>
<p><strong>Valor</strong>: horas ahorradas, tiempo ganado en el camino crítico, errores evitados, riesgo de cumplimiento reducido. <strong>Viabilidad técnica</strong>: ¿la tecnología actual lo resuelve con fiabilidad? <strong>Datos</strong>: ¿existen, son accesibles, tienen calidad y permiso de uso? <strong>Carga regulatoria</strong>: ¿es GxP?, ¿crítico?, ¿producto sanitario? <strong>Patrocinio</strong>: ¿hay un responsable de negocio comprometido?</p>
<h3>La matriz</h3>
<p>Coloca cada caso en una matriz de valor frente a facilidad, donde la facilidad combina datos, tecnología y carga regulatoria. Los primeros proyectos deben estar en el cuadrante de valor alto y facilidad alta. Los de valor alto pero difíciles se preparan en paralelo (datos, gobernanza) para abordarlos después.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Una búsqueda semántica en SOP para técnicos de planta: valor medio, datos disponibles, no crítico GMP con revisión humana. Fácil y rápido. Un modelo que decida la liberación de lotes: valor alto, pero crítico GMP y excluido para ciertos modelos en el borrador del Anexo 22. Mejor dejarlo para más adelante y empezar por el primero para generar confianza.</div>
<h3>Ideas clave</h3>
<p>Empieza por victorias rápidas y visibles que no comprometan la calidad, y usa su éxito para financiar los proyectos más ambiciosos.</p>
`},
{id:"m8-l2",t:"El caso de negocio",b:`
<p>La dirección aprueba proyectos con números. En pharma, el valor se mide de formas propias del sector.</p>
<h3>Fuentes de valor</h3>
<p><strong>Tiempo en el camino crítico</strong>: cada mes que se adelanta la llegada al mercado tiene un valor enorme, porque alarga el periodo de ventas con patente. <strong>Productividad</strong>: horas de perfiles cualificados liberadas (redactores, especialistas regulatorios, técnicos de farmacovigilancia). <strong>Calidad</strong>: menos desviaciones, menos lotes perdidos, menos observaciones en inspecciones. <strong>Cumplimiento</strong>: menos riesgo de incumplir plazos legales. <strong>Capacidad</strong>: absorber más volumen sin contratar en proporción.</p>
<h3>Cómo construirlo</h3>
<p>Mide la situación actual (horas por unidad, volumen anual, tasa de error, tiempos de ciclo). Estima la mejora con supuestos explícitos, mejor apoyados en un piloto. Calcula costes completos: desarrollo, licencias, infraestructura, validación, formación, mantenimiento y monitorización. Presenta tres escenarios (conservador, medio y optimista) y el plazo de recuperación.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Un equipo de farmacovigilancia procesa 12.000 casos al año a 1,5 horas por caso. Un piloto muestra que la extracción asistida reduce el tiempo un 30 %. Son 5.400 horas al año. A un coste interno de 60 euros por hora, unos 324.000 euros de capacidad liberada. Si el sistema cuesta 150.000 euros el primer año y 60.000 los siguientes, se recupera en menos de un año. Todos los números de este ejemplo son ilustrativos: con un cliente, usa los suyos.</div>
<h3>Errores frecuentes</h3>
<p>Olvidar el coste de validación y mantenimiento, suponer que las horas ahorradas se convierten automáticamente en ahorro de dinero (a menudo se convierten en capacidad) y prometer cifras sin piloto.</p>
<h3>Ideas clave</h3>
<p>Un caso de negocio creíble es conservador, explícito en sus supuestos y respaldado por datos de un piloto.</p>
`},
{id:"m8-l3",t:"Ágil y validación: cómo combinarlos",b:`
<p>Los proyectos de IA necesitan iterar; la validación GxP necesita documentación y aprobaciones formales. Se pueden combinar.</p>
<h3>El problema</h3>
<p>El modelo en V clásico de validación (requisitos, diseño, construcción, pruebas que verifican cada nivel) supone que los requisitos se conocen al principio. En IA, el comportamiento se descubre experimentando: no sabes qué precisión alcanzarás hasta que pruebas con datos reales.</p>
<h3>El patrón que funciona</h3>
<p><strong>Fase de exploración</strong> sin datos GxP reales o en entorno aislado: se itera rápido para comprobar viabilidad y fijar requisitos realistas. <strong>Fase de construcción</strong> en sprints, con requisitos gestionados en un backlog trazable y pruebas automatizadas desde el principio. <strong>Hitos formales de validación</strong>: aprobación de requisitos y análisis de riesgos, ejecución de pruebas formales con criterios de aceptación fijados de antemano e informe de validación antes del uso productivo. <strong>Operación</strong> con monitorización y control de cambios.</p>
<h3>Herramientas</h3>
<p>Gestionar requisitos y pruebas en una herramienta que genere la trazabilidad automáticamente, integrar las pruebas del modelo en el flujo de despliegue y producir la evidencia de validación como subproducto del trabajo, no como un documento escrito al final. GAMP 5 segunda edición y las guías de ISPE sobre validación ágil apoyan este enfoque.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Para un extractor de casos de seguridad: tres semanas de exploración con narrativas sintéticas, que muestran una precisión por campo realista; requisitos y criterios de aceptación aprobados por QA; seis sprints de construcción con pruebas automáticas; prueba formal con 500 casos reales seudonimizados; informe de validación; puesta en producción con muestreo mensual.</div>
<h3>Ideas clave</h3>
<p>Explora sin compromiso, fija requisitos cuando sabes lo que es posible y deja que la validación se construya con el producto.</p>
`},
{id:"m8-l4",t:"Personas, proveedores y escalado",b:`
<p>La mayoría de proyectos de IA que fracasan lo hacen por adopción, no por tecnología. Y muchas farmacéuticas compran en lugar de construir.</p>
<h3>Roles en el proyecto</h3>
<p><strong>Dueño del proceso</strong>: responde del resultado de negocio y decide. <strong>Usuarios clave</strong>: definen requisitos y prueban. <strong>Quality Assurance</strong>: valida y aprueba. <strong>IT y seguridad</strong>: infraestructura, accesos, integración. <strong>Datos e IA</strong>: construyen y evalúan. <strong>Legal y privacidad</strong>: contratos y protección de datos. Tu papel como project manager es que todos estén desde el principio.</p>
<h3>Gestión del cambio</h3>
<p>Explica qué cambia en el trabajo diario y qué no. Implica a los usuarios en el diseño y las pruebas. Forma en el uso correcto, incluidos los límites del sistema y la obligación de revisar. Mide la adopción real (uso, tiempo de edición, satisfacción) y actúa si es baja.</p>
<h3>Evaluar proveedores</h3>
<p>Pregunta dónde se procesan y guardan los datos y si se usan para entrenar, qué paquete de validación aporta, cómo gestiona y comunica los cambios de modelo, qué auditorías acepta, qué certificaciones tiene, cómo se integra con los sistemas existentes y qué pasa con los datos si el contrato termina.</p>
<h3>Escalar</h3>
<p>Tras los primeros proyectos, crea componentes reutilizables (plataforma de RAG validada, conjuntos de pruebas, plantillas de validación, catálogo de prompts aprobados) y un equipo o centro de excelencia que acompañe a los departamentos. El coste de cada nuevo caso baja mucho.</p>
<div class="ej"><strong>Ejemplo práctico.</strong> Después del asistente de SOP y del extractor de seguridad, la empresa tiene una plataforma documental validada. El tercer caso, un asistente para preguntas de agencias, reutiliza la plataforma y la plantilla de validación, y llega a producción en la mitad de tiempo. Así se construye un programa, no una colección de pilotos.</div>
<h3>Ideas clave</h3>
<p>Las personas y la reutilización determinan el éxito a escala. Planifica la adopción con el mismo cuidado que el modelo.</p>
`}
],
q:[
{q:"¿Qué preguntas son mejores al descubrir casos de uso?",o:["¿Qué modelo queréis?","¿Qué tareas repetís y dónde perdéis tiempo?","¿Cuánto presupuesto de IA tenéis?","¿Qué proveedor os gusta?"],a:1,e:"Pregunta por el trabajo, no por la tecnología."},
{q:"¿Qué criterio NO es habitual para priorizar?",o:["Valor","Disponibilidad de datos","Carga regulatoria","Color corporativo"],a:3,e:"Valor, viabilidad, datos, carga regulatoria y patrocinio."},
{q:"¿Dónde deben estar los primeros proyectos en la matriz?",o:["Valor bajo, facilidad baja","Valor alto, facilidad alta","Valor bajo, facilidad alta","Valor alto, facilidad baja"],a:1,e:"Victorias rápidas y visibles."},
{q:"¿Por qué no empezar por un modelo que decida liberaciones de lote?",o:["Porque no tiene valor","Por su carga regulatoria crítica","Porque es demasiado fácil","Porque no hay datos nunca"],a:1,e:"Es crítico GMP."},
{q:"¿Por qué vale tanto adelantar la llegada al mercado?",o:["Porque alarga el periodo de ventas con patente","Porque reduce impuestos","Porque lo exige la EMA","No vale nada"],a:0,e:"Cada mes en el camino crítico es muy valioso."},
{q:"¿Qué coste se olvida con frecuencia en el caso de negocio?",o:["Las licencias","La validación y el mantenimiento","El café","El hardware"],a:1,e:"Validar y mantener tiene coste real."},
{q:"Las horas ahorradas a menudo se convierten en...",o:["Ahorro de dinero automático","Capacidad para absorber más trabajo","Pérdidas","Nada"],a:1,e:"No siempre en ahorro directo."},
{q:"¿Cuántos escenarios conviene presentar?",o:["Uno, el optimista","Tres: conservador, medio y optimista","Ninguno","Diez"],a:1,e:"Con supuestos explícitos."},
{q:"¿En qué se apoya un caso de negocio creíble?",o:["En la intuición","En datos de un piloto","En la demo del proveedor","En un artículo de prensa"],a:1,e:"Supuestos medidos en un piloto."},
{q:"¿Por qué choca el modelo en V con la IA?",o:["Porque supone requisitos conocidos al principio","Porque es muy rápido","Porque no tiene pruebas","No choca"],a:0,e:"En IA el comportamiento se descubre experimentando."},
{q:"¿Dónde se hace la fase de exploración?",o:["Con datos GxP reales en producción","Sin datos GxP reales o en entorno aislado","En la planta","En la agencia"],a:1,e:"Para iterar sin riesgo."},
{q:"¿Cuándo se fijan los criterios de aceptación de las pruebas formales?",o:["Después de ver los resultados","De antemano","Nunca","Lo decide el proveedor"],a:1,e:"Fijarlos antes evita sesgos."},
{q:"¿Qué idea resume el enfoque ágil con validación?",o:["Validar al final con un gran documento","Que la evidencia de validación se genere como subproducto del trabajo","No validar","Validar solo el hardware"],a:1,e:"Trazabilidad y pruebas automatizadas desde el principio."},
{q:"¿Quién responde del resultado de negocio?",o:["El dueño del proceso","El proveedor","IT","El auditor"],a:0,e:"El dueño del proceso decide."},
{q:"¿Por qué fracasan muchos proyectos de IA?",o:["Por la tecnología","Por la adopción","Por el idioma","Por el clima"],a:1,e:"Las personas son la clave."},
{q:"¿Qué debe incluir la formación de usuarios?",o:["Solo los botones","Los límites del sistema y la obligación de revisar","Nada","Programación"],a:1,e:"El uso correcto incluye saber cuándo desconfiar."},
{q:"¿Qué preguntarías siempre a un proveedor?",o:["Su color favorito","Si usa los datos para entrenar y cómo gestiona los cambios de modelo","Cuántos empleados tiene en marketing","Nada"],a:1,e:"Además de validación, auditorías y salida de datos."},
{q:"¿Qué permite escalar un programa de IA?",o:["Pilotos aislados","Componentes reutilizables y un centro de excelencia","Cambiar de proveedor cada año","Evitar la documentación"],a:1,e:"Reduce mucho el coste de cada nuevo caso."},
{q:"¿Qué mide la adopción real?",o:["El número de diapositivas","Uso, tiempo de edición y satisfacción","El tamaño del modelo","El presupuesto"],a:1,e:"Indicadores de uso efectivo."},
{q:"Tras dos proyectos con una plataforma validada, el tercero suele...",o:["Costar lo mismo","Llegar a producción mucho más rápido","Ser imposible","Necesitar otro proveedor"],a:1,e:"Gracias a la reutilización."}
]
});
