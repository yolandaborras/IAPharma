Object.assign(X,{
"m5-l1":`
<h3>Para entenderlo desde cero: un día en una planta farmacéutica</h3>
<p>El personal entra a las zonas de producción por vestuarios y esclusas, con ropa especial según la clasificación de limpieza de cada sala. Los equipos se limpian y verifican antes de cada lote. Cada operación se registra en el registro de lote (cada vez más electrónico), con la firma de quien la hace y, en pasos críticos, de quien la verifica. Si algo no sale como estaba previsto, se registra una desviación. El laboratorio de control de calidad analiza muestras de materias primas, producto intermedio y terminado. Al final, la persona cualificada revisa toda la documentación antes de certificar.</p>
<h3>Profundización: cualificación de equipos e instalaciones</h3>
<p>No solo se validan procesos y sistemas informáticos: también se cualifican equipos e instalaciones. La cualificación demuestra que el equipo está bien diseñado, instalado según especificaciones, funciona en todo su rango y rinde de forma consistente en condiciones reales. Cuando un modelo de IA usa datos de un equipo, cualquier cambio en ese equipo debe evaluarse por su posible impacto en el modelo.</p>
<h3>Profundización: la revisión de calidad de producto</h3>
<p>Cada año se revisan, para cada producto, todos los lotes fabricados, las desviaciones, los resultados fuera de especificación, las reclamaciones, las devoluciones y los cambios, para identificar tendencias y mejoras. Es un trabajo de análisis de datos y redacción muy adecuado para asistencia con IA: reunir datos de varios sistemas, detectar tendencias y preparar el borrador del informe.</p>
<h3>Caso de estudio: desviaciones recurrentes</h3>
<p>Una planta tiene muchas desviaciones menores en una línea de envasado, cada una investigada por separado. Un análisis de texto de todas las desviaciones de los últimos años, agrupadas por similitud, revela que la mayoría comparte una causa: ajustes manuales de un equipo tras los cambios de formato. Una única CAPA de mayor alcance resuelve el problema. Es un ejemplo de cómo la IA aporta visión de conjunto donde el proceso tradicional ve casos aislados.</p>
<h3>Errores frecuentes</h3>
<p>Investigar cada desviación aislada sin buscar patrones. Olvidar que cambiar un equipo puede afectar a un modelo. Subestimar el volumen de documentación de una planta.</p>
`,
"m5-l2":`
<h3>Para entenderlo desde cero: datos de proceso</h3>
<p>Una línea de fabricación genera señales continuas: temperaturas, presiones, velocidades, humedad, pesos, consumos eléctricos, espectros de sensores ópticos. Se almacenan en historiadores de datos, a menudo cada segundo. Combinadas con los datos de cada lote (materias primas, resultados de laboratorio, desviaciones), permiten entender qué parámetros influyen en la calidad y el rendimiento.</p>
<h3>Profundización: monitorización estadística de procesos</h3>
<p>Mucho antes de la IA moderna, la industria usaba gráficos de control y análisis multivariante para detectar cuándo un proceso se sale de su comportamiento normal. Hoy se combinan con modelos de aprendizaje automático. Una buena práctica es empezar por los métodos estadísticos establecidos, que son más fáciles de validar y explicar, y añadir modelos más complejos solo donde aportan valor claro.</p>
<h3>Profundización: liberación en tiempo real</h3>
<p>Si el proceso se controla con suficientes medidas en línea y modelos validados, es posible liberar lotes basándose en esos datos en lugar de esperar a todos los análisis finales de laboratorio. Requiere aprobación regulatoria y un nivel de validación muy alto, pero reduce mucho los tiempos. Es uno de los objetivos más ambiciosos de Pharma 4.0.</p>
<h3>Caso de estudio: inspección visual con IA</h3>
<p>Una planta de inyectables usa máquinas de inspección automática para detectar partículas en viales. Las reglas tradicionales rechazan muchos viales buenos (falsos rechazos) por burbujas o reflejos. Se entrena un modelo de visión con imágenes etiquetadas por inspectores expertos. La validación compara el modelo con el método tradicional y con inspección manual en conjuntos de prueba con defectos conocidos, exigiendo que la detección de defectos reales no empeore y midiendo la reducción de falsos rechazos. El modelo queda congelado y cualquier reentrenamiento pasa por control de cambios.</p>
<h3>Errores frecuentes</h3>
<p>Empezar por el modelo más complejo. No implicar a los expertos de proceso en el etiquetado. Ignorar el impacto regulatorio de cambiar un método de control.</p>
`,
"m5-l3":`
<h3>Para entenderlo desde cero: qué significa validar</h3>
<p>Validar no es probar el software una vez. Es un proceso que empieza definiendo para qué se usará el sistema, sigue evaluando qué puede salir mal y cómo de grave sería, y continúa verificando que el sistema cumple los requisitos en proporción al riesgo. Termina con un informe que concluye si el sistema es apto para su uso. Después, durante toda su vida, el sistema se mantiene en estado validado mediante control de cambios, revisiones periódicas y gestión de incidencias.</p>
<h3>Profundización: el papel del proveedor</h3>
<p>Cuando el sistema lo desarrolla un proveedor, la empresa regulada sigue siendo responsable, pero puede apoyarse en la documentación y las pruebas del proveedor si lo ha evaluado (por ejemplo, mediante una auditoría o un cuestionario) y confía en su sistema de calidad. GAMP 5 promueve aprovechar al máximo el trabajo del proveedor para no repetirlo. En IA, esto incluye pedir información sobre cómo se entrenó y probó el modelo y cómo se gestionan sus cambios.</p>
<h3>Profundización: pruebas guionizadas y no guionizadas</h3>
<p>Las pruebas guionizadas siguen pasos y resultados esperados escritos de antemano, con registro detallado. Las no guionizadas (exploratorias) las realiza una persona experta probando libremente, documentando lo que hace y lo que encuentra. CSA propone usar pruebas no guionizadas para funciones de riesgo bajo o medio, lo que reduce mucho la carga documental sin perder control.</p>
<h3>Caso de estudio: validar un asistente RAG</h3>
<p>Para un asistente sobre procedimientos: uso previsto (apoyo a técnicos de planta, no crítico, con verificación en el SOP original), riesgos (respuesta incorrecta, cita a versión obsoleta, fuga de información), controles (citas obligatorias, actualización del índice mediante control de cambios, acceso por perfiles), pruebas (conjunto de 150 preguntas con respuesta acordada por expertos, criterios de aceptación definidos antes) y plan de monitorización (muestra mensual revisada por calidad). El informe de validación resume los resultados y la decisión de uso.</p>
<h3>Errores frecuentes</h3>
<p>Validar al final del proyecto. No aprovechar la documentación del proveedor. Validar el sistema y luego cambiar el modelo sin control de cambios.</p>
`,
"m5-l4":`
<h3>Para entenderlo desde cero: modelos estáticos, dinámicos y generativos</h3>
<p>Un <strong>modelo estático</strong> se entrena, se congela y siempre responde igual ante la misma entrada. Un <strong>modelo dinámico o adaptativo</strong> sigue aprendiendo mientras se usa, así que su comportamiento cambia con el tiempo. Un <strong>modelo probabilístico o generativo</strong>, como un LLM, puede dar respuestas distintas ante la misma entrada. Para un regulador, el primer tipo es el más fácil de validar porque se puede probar y la prueba sigue siendo válida mientras no cambie.</p>
<h3>Profundización: el uso previsto según el borrador</h3>
<p>El borrador pide describir con detalle la tarea del modelo, los datos de entrada esperados (incluidas sus variaciones y casos límite), las limitaciones y los posibles sesgos, con la participación de expertos del proceso. También pide definir el papel de las personas: si el modelo decide o apoya una decisión humana, y qué formación necesitan los usuarios. Esta descripción es la base de todas las pruebas.</p>
<h3>Profundización: datos de prueba independientes</h3>
<p>El borrador insiste en que los datos con los que se prueba el modelo deben ser representativos del uso real y estar separados de los de entrenamiento, para que la prueba no sea engañosa. También pide controlar quién tiene acceso a los datos de prueba, para evitar que se usen indirectamente en el desarrollo.</p>
<h3>Caso de estudio: clasificar casos de uso según el borrador</h3>
<p>Un modelo que predice cuándo fallará una bomba: estático, apoyo a la planificación de mantenimiento, impacto indirecto en calidad; validación proporcionada. Un LLM que redacta borradores de investigaciones de desviación revisados por técnicos: generativo, no crítico, con persona responsable; admisible con controles. Un modelo de visión que rechaza comprimidos defectuosos: estático y crítico; validación completa según el anexo. Un modelo que se reentrena solo cada semana con los nuevos datos de planta para decidir parámetros de proceso: dinámico y crítico; excluido en el borrador.</p>
<h3>Errores frecuentes</h3>
<p>Tratar todos los modelos igual. Olvidar que el texto final puede diferir del borrador. Presentar un LLM como apto para decisiones críticas de GMP.</p>
`
});
Q2.m5=[
{q:"¿Qué se registra en el registro de lote?",o:["Solo el resultado final","Cada operación con la firma de quien la hace y, en pasos críticos, de quien la verifica","Las ventas","Las reclamaciones"],a:1,e:"Cada vez más en formato electrónico."},
{q:"¿Qué demuestra la cualificación de un equipo?",o:["Su precio","Que está bien diseñado, instalado y funciona de forma consistente","Su marca","Su antigüedad"],a:1,e:"Se cualifican equipos e instalaciones, se validan procesos y sistemas."},
{q:"¿Qué se revisa en la revisión anual de calidad de producto?",o:["Solo las ventas","Lotes, desviaciones, resultados fuera de especificación, reclamaciones y cambios","Los salarios","La publicidad"],a:1,e:"Para identificar tendencias y mejoras."},
{q:"En el caso de las desviaciones de envasado, ¿qué aportó la IA?",o:["Nada","Visión de conjunto que reveló una causa común","Más desviaciones","Una sanción"],a:1,e:"Una única CAPA de mayor alcance resolvió el problema."},
{q:"¿Dónde se almacenan las señales continuas de proceso?",o:["En el EDC","En historiadores de datos","En el CTMS","En el eTMF"],a:1,e:"A menudo con registros cada segundo."},
{q:"¿Por qué empezar por métodos estadísticos establecidos?",o:["Porque son más fáciles de validar y explicar","Porque son más modernos","Porque son obligatorios","No conviene"],a:0,e:"Se añaden modelos complejos donde aportan valor claro."},
{q:"¿Qué es la liberación en tiempo real?",o:["Liberar lotes sin control","Liberar basándose en medidas en línea y modelos validados en lugar de esperar todos los análisis finales","Vender antes de fabricar","Liberar sin persona cualificada"],a:1,e:"Requiere aprobación regulatoria y validación muy alta."},
{q:"En la inspección visual con IA, ¿qué no debía empeorar?",o:["La velocidad","La detección de defectos reales","El precio","El color"],a:1,e:"Además se midió la reducción de falsos rechazos."},
{q:"¿Qué es validar un sistema?",o:["Probarlo una vez","Un proceso que demuestra su aptitud para el uso y se mantiene durante toda su vida","Comprar una licencia","Instalarlo"],a:1,e:"Incluye control de cambios y revisiones periódicas."},
{q:"¿Puede la empresa apoyarse en la documentación del proveedor?",o:["Nunca","Sí, si ha evaluado al proveedor y confía en su sistema de calidad","Siempre, sin evaluar","Solo en EE. UU."],a:1,e:"GAMP 5 promueve aprovechar el trabajo del proveedor."},
{q:"¿Qué son las pruebas no guionizadas?",o:["Pruebas sin documentación","Pruebas exploratorias de un experto, documentando lo que hace y encuentra","Pruebas automáticas","Pruebas del proveedor"],a:1,e:"CSA las propone para riesgo bajo o medio."},
{q:"En la validación del asistente RAG, ¿cuándo se definen los criterios de aceptación?",o:["Después de las pruebas","Antes de las pruebas","Nunca","Los decide el modelo"],a:1,e:"Fijarlos antes evita ajustarlos al resultado."},
{q:"¿Qué es un modelo estático?",o:["Uno que aprende en uso","Uno que se entrena, se congela y responde igual ante la misma entrada","Un LLM","Un modelo sin datos"],a:1,e:"Es el más fácil de validar."},
{q:"¿Qué es un modelo adaptativo?",o:["Uno que sigue aprendiendo mientras se usa","Uno congelado","Uno sin parámetros","Un gráfico de control"],a:0,e:"Su comportamiento cambia con el tiempo."},
{q:"¿Qué pide el borrador del Anexo 22 sobre el uso previsto?",o:["Una frase genérica","Describir la tarea, datos de entrada esperados, limitaciones, sesgos y papel de las personas","Solo el nombre del modelo","Nada"],a:1,e:"Es la base de todas las pruebas."},
{q:"¿Qué exige el borrador sobre los datos de prueba?",o:["Que sean los de entrenamiento","Que sean representativos e independientes de los de entrenamiento","Que sean sintéticos siempre","Que sean pocos"],a:1,e:"Y controlar quién accede a ellos."},
{q:"Un modelo que predice fallos de una bomba es, según el caso de estudio...",o:["Crítico y excluido","Estático, de impacto indirecto; validación proporcionada","Prohibido","Generativo"],a:1,e:"Apoya la planificación de mantenimiento."},
{q:"Un modelo que se reentrena solo cada semana para decidir parámetros críticos de proceso...",o:["Es el más fácil de validar","Quedaba excluido en el borrador","No necesita validación","Es obligatorio"],a:1,e:"Es dinámico y crítico."},
{q:"¿Qué error es frecuente con el Anexo 22?",o:["Leer el borrador","Olvidar que el texto final puede diferir del borrador","Clasificar los casos","Documentar el uso previsto"],a:1,e:"Hay que comprobar el estado del texto."},
{q:"¿Por qué un LLM no es apto, según el borrador, para decisiones críticas de GMP?",o:["Por su precio","Porque es probabilístico y puede responder distinto ante la misma entrada","Porque es lento","Porque es europeo"],a:1,e:"Se admitía en usos no críticos con persona responsable."}
];
