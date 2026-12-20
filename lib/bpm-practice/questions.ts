// Generado a partir de Bateria_practica_online_BPM.md (68 preguntas).
export type Question = {
  id: string;
  group: string | null;
  prompt: string;
  options: string[];
  /** Índice de la opción correcta en `options`. */
  correct: number;
  explanation: string;
};

export const QUESTIONS: Question[] = [
  {
    "id": "P05-B",
    "group": "P05",
    "prompt": "Una cadena hotelera recibe cada día las reservas de tres portales de viajes. Su sistema de reservas las compara y envía automáticamente cada reserva confirmada al sistema de limpieza y al de facturación. Una persona solo interviene si un dato falta en los tres portales. Por su manejo principal, ¿cómo se clasifica este proceso?",
    "options": [
      "Centrado en humanos, porque existe una revisión manual.",
      "Centrado en documentos, porque cada reserva genera una confirmación.",
      "Centrado en sistemas, porque casi todo el flujo es información que viaja de un sistema a otro sin intervención humana.",
      "No se puede clasificar, porque combina los tres tipos."
    ],
    "correct": 2,
    "explanation": "El manejo principal depende de por dónde pasa la mayor parte del trabajo. Aquí la información viaja de un sistema a otro y la persona solo atiende una excepción. Que exista una confirmación no convierte el proceso en documental, porque no se tramita ningún documento."
  },
  {
    "id": "P05-C",
    "group": "P05",
    "prompt": "Cada noche, el sistema de pagos de un banco recibe las transferencias enviadas por tres entidades, las cuadra automáticamente con los movimientos de las cuentas y envía el resultado al sistema de contabilidad y al de informes. Un empleado solo interviene cuando una transferencia no aparece en ninguna de las tres entidades. Por su manejo principal, ¿cómo se clasifica este proceso?",
    "options": [
      "Centrado en humanos, porque existe una revisión manual.",
      "Centrado en documentos, porque cada transferencia tiene un justificante.",
      "Centrado en sistemas, porque casi todo el flujo es información que viaja de un sistema a otro sin intervención humana.",
      "No se puede clasificar, porque combina los tres tipos."
    ],
    "correct": 2,
    "explanation": "Casi todo el trabajo lo hacen los sistemas intercambiando información; el empleado solo atiende una excepción. El justificante existe, pero el proceso no consiste en capturar, revisar y archivar documentos."
  },
  {
    "id": "P05-D",
    "group": "P05",
    "prompt": "Una tienda online recibe pedidos desde tres plataformas de venta. Su sistema de pedidos los reúne, comprueba automáticamente el stock y envía cada pedido validado al sistema del almacén y al de facturación. Una persona solo interviene si un producto no aparece en ninguno de los tres catálogos. Por su manejo principal, ¿cómo se clasifica este proceso?",
    "options": [
      "Centrado en humanos, porque existe una revisión manual.",
      "Centrado en documentos, porque cada pedido genera un albarán.",
      "Centrado en sistemas, porque casi todo el flujo es información que viaja de un sistema a otro sin intervención humana.",
      "No se puede clasificar, porque combina los tres tipos."
    ],
    "correct": 2,
    "explanation": "La mayor parte del flujo es una integración entre sistemas; la intervención humana es una excepción. El albarán es un resultado del proceso, no el centro de su trabajo."
  },
  {
    "id": "P05-E",
    "group": "P05",
    "prompt": "El laboratorio de un hospital recibe los resultados de cada muestra desde tres equipos de análisis. Su sistema los compara y envía automáticamente el resultado validado al historial clínico del paciente y al sistema de facturación. Un técnico solo interviene si un valor falta en los tres equipos. Por su manejo principal, ¿cómo se clasifica este proceso?",
    "options": [
      "Centrado en humanos, porque existe una revisión manual.",
      "Centrado en documentos, porque cada análisis genera un informe.",
      "Centrado en sistemas, porque casi todo el flujo es información que viaja de un sistema a otro sin intervención humana.",
      "No se puede clasificar, porque combina los tres tipos."
    ],
    "correct": 2,
    "explanation": "Los datos pasan de los equipos al sistema del laboratorio y de ahí a otros sistemas sin que nadie intervenga, salvo en una excepción. Por eso el proceso está centrado en sistemas."
  },
  {
    "id": "P10-B",
    "group": "P10",
    "prompt": "En Innovare, las tiendas gestionan las devoluciones de productos comprados en tienda y el área online gestiona las devoluciones de pedidos por internet. Cada área usa sus propios formularios y datos. Un analista observa que, quitando esos datos, ambas siguen los mismos pasos (solicitud, comprobación del producto, aprobación y abono), y las define como un único proceso genérico de devolución. ¿Qué principio le ha permitido llegar a esa conclusión?",
    "options": [
      "Reutilización.",
      "Encapsulación.",
      "Abstracción.",
      "Modularidad."
    ],
    "correct": 2,
    "explanation": "La abstracción deja de lado los datos concretos de cada caso para ver el funcionamiento común. La reutilización vendría después, al usar ese proceso genérico en varios sitios."
  },
  {
    "id": "P10-C",
    "group": "P10",
    "prompt": "En AlfaTech, el equipo de Soporte atiende las incidencias de los clientes con el software y el equipo de Sistemas atiende las incidencias de los empleados con sus ordenadores. Cada equipo usa sus propios formularios y datos. Un analista observa que, quitando esos datos, ambos siguen los mismos pasos (registro, clasificación, resolución y cierre), y los define como un único proceso genérico de gestión de incidencias. ¿Qué principio le ha permitido llegar a esa conclusión?",
    "options": [
      "Reutilización.",
      "Encapsulación.",
      "Abstracción.",
      "Modularidad."
    ],
    "correct": 2,
    "explanation": "Identificar los elementos comunes de dos procesos que manejan datos distintos es abstracción. La encapsulación oculta el detalle interno de un subproceso; la modularidad lo divide en partes; la reutilización usa una parte ya definida en otros procesos."
  },
  {
    "id": "P10-D",
    "group": "P10",
    "prompt": "En European Airlines, un departamento tramita las reclamaciones por equipaje perdido y otro las reclamaciones por retrasos. Cada uno usa sus propios formularios y datos. Un analista observa que, quitando esos datos, ambos siguen los mismos pasos (recepción de la reclamación, comprobación, decisión y compensación), y los define como un único proceso genérico de reclamación. ¿Qué principio le ha permitido llegar a esa conclusión?",
    "options": [
      "Reutilización.",
      "Encapsulación.",
      "Abstracción.",
      "Modularidad."
    ],
    "correct": 2,
    "explanation": "El analista ha ignorado lo particular de cada caso (los datos) para quedarse con el funcionamiento intrínseco común. Eso es abstracción."
  },
  {
    "id": "P10-E",
    "group": "P10",
    "prompt": "En ElectroSupermart, Compras da de alta a los proveedores nacionales y Comercio Exterior da de alta a los proveedores extranjeros. Cada área usa sus propios formularios y datos. Un analista observa que, quitando esos datos, ambas siguen los mismos pasos (solicitud, comprobación de la documentación, aprobación y alta en el sistema), y las define como un único proceso genérico de alta de proveedores. ¿Qué principio le ha permitido llegar a esa conclusión?",
    "options": [
      "Reutilización.",
      "Encapsulación.",
      "Abstracción.",
      "Modularidad."
    ],
    "correct": 2,
    "explanation": "Ver que dos procesos con datos distintos hacen en el fondo lo mismo es abstracción. Una vez definido el proceso genérico, usarlo en las dos áreas sería reutilización."
  },
  {
    "id": "P20-B",
    "group": "P20",
    "prompt": "AlfaTech tiene que guardar tres tipos de datos: los contratos y los datos de sus clientes; millones de líneas de log que registran cada acción de los usuarios en su software; y las tarifas más consultadas, que su web muestra en cada visita y debe cargarse al instante. ¿Qué emparejamiento es el adecuado?",
    "options": [
      "Contratos y clientes: caché; logs: base de datos relacional; tarifas: NoSQL.",
      "Contratos y clientes: NoSQL; logs: caché; tarifas: base de datos relacional.",
      "Contratos y clientes: base de datos relacional; logs: caché; tarifas: NoSQL.",
      "Contratos y clientes: base de datos relacional; logs: NoSQL; tarifas: caché."
    ],
    "correct": 3,
    "explanation": "Los datos estructurados y relacionados entre sí van en una base relacional; los grandes volúmenes de logs, en NoSQL; y lo que se consulta constantemente y debe responder al instante, en caché."
  },
  {
    "id": "P20-C",
    "group": "P20",
    "prompt": "European Airlines tiene que guardar tres tipos de datos: las reservas y los datos de sus pasajeros; millones de líneas de log que registran cada acción en su web de reservas; y los precios de los vuelos más buscados, que la web muestra en cada visita y debe cargarse al instante. ¿Qué emparejamiento es el adecuado?",
    "options": [
      "Reservas y pasajeros: caché; logs: base de datos relacional; precios más buscados: NoSQL.",
      "Reservas y pasajeros: NoSQL; logs: caché; precios más buscados: base de datos relacional.",
      "Reservas y pasajeros: base de datos relacional; logs: caché; precios más buscados: NoSQL.",
      "Reservas y pasajeros: base de datos relacional; logs: NoSQL; precios más buscados: caché."
    ],
    "correct": 3,
    "explanation": "Las reservas y los pasajeros son datos estructurados y relacionados (relacional). Los logs son un volumen enorme y heterogéneo (NoSQL). Lo que debe cargarse al instante en cada visita va en caché."
  },
  {
    "id": "P20-D",
    "group": "P20",
    "prompt": "Innovare tiene que guardar tres tipos de datos: los pedidos y los datos de sus proveedores; millones de líneas de log que registran cada operación de las cajas de sus tiendas; y las promociones del día, que su web muestra en cada visita y deben cargarse al instante. ¿Qué emparejamiento es el adecuado?",
    "options": [
      "Pedidos y proveedores: caché; logs: base de datos relacional; promociones del día: NoSQL.",
      "Pedidos y proveedores: NoSQL; logs: caché; promociones del día: base de datos relacional.",
      "Pedidos y proveedores: base de datos relacional; logs: caché; promociones del día: NoSQL.",
      "Pedidos y proveedores: base de datos relacional; logs: NoSQL; promociones del día: caché."
    ],
    "correct": 3,
    "explanation": "Pedidos y proveedores son datos estructurados y relacionados entre sí (relacional). Los logs de las cajas son un gran volumen (NoSQL). Las promociones se consultan en cada visita y deben responder al instante (caché)."
  },
  {
    "id": "P20-E",
    "group": "P20",
    "prompt": "ElectroGlobal tiene que guardar tres tipos de datos: las nóminas y los datos de sus empleados; millones de líneas de log que registran cada acción en su portal del empleado; y los avisos más consultados del portal, que se muestran en cada visita y deben cargarse al instante. ¿Qué emparejamiento es el adecuado?",
    "options": [
      "Nóminas y empleados: caché; logs: base de datos relacional; avisos más consultados: NoSQL.",
      "Nóminas y empleados: NoSQL; logs: caché; avisos más consultados: base de datos relacional.",
      "Nóminas y empleados: base de datos relacional; logs: caché; avisos más consultados: NoSQL.",
      "Nóminas y empleados: base de datos relacional; logs: NoSQL; avisos más consultados: caché."
    ],
    "correct": 3,
    "explanation": "Nóminas y empleados son datos estructurados que se relacionan entre sí (relacional). Los logs son un volumen enorme (NoSQL). Lo que se consulta en cada visita y debe cargarse al instante va en caché."
  },
  {
    "id": "N-01",
    "group": null,
    "prompt": "En AlfaTech, cada solicitud de soporte pasa por cuatro aprobaciones que no cambian nada y espera días entre una y otra. ¿Qué metodología se ajusta mejor a este problema?",
    "options": [
      "Six Sigma, porque su foco es reducir la variabilidad de un resultado medible.",
      "Lean, porque su foco es eliminar las esperas y las actividades que no aportan valor.",
      "Reingeniería (BPR), porque el proceso debe rediseñarse desde cero.",
      "Ninguna: basta con contratar más personal de soporte."
    ],
    "correct": 1,
    "explanation": "El problema son las esperas y los pasos inútiles, que son desperdicio. El proceso no ha perdido su sentido (eso pediría BPR) ni el problema es la variabilidad (Six Sigma). Contratar más personal no elimina las aprobaciones inútiles."
  },
  {
    "id": "N-02",
    "group": null,
    "prompt": "En AlfaTech, Legal revisa cada contrato. Si encuentra errores, lo devuelve a Ventas, que lo corrige y lo reenvía, y así hasta que Legal lo da por bueno. ¿Qué característica describe este tramo del flujo?",
    "options": [
      "Ad-hoc, porque no se sabe de antemano cuántas veces volverá el contrato.",
      "Iterativo, porque un conjunto de tareas se repite hasta que se cumple una condición.",
      "Paralelo, porque intervienen dos departamentos.",
      "Secuencial, porque Ventas actúa siempre después de Legal."
    ],
    "correct": 1,
    "explanation": "El bucle revisión, corrección y reenvío se repite hasta que se cumple una condición. Ad-hoc sería no tener una secuencia predefinida, y aquí sí la hay."
  },
  {
    "id": "N-03",
    "group": null,
    "prompt": "En una fábrica, los propios operarios proponen cada semana pequeños cambios en su puesto: ordenar las herramientas, quitar un paso innecesario, mantener limpia la zona. Nunca se para la producción para rediseñar nada. ¿Qué enfoque están aplicando?",
    "options": [
      "Reingeniería (BPR), porque cuestionan cómo se trabaja en la fábrica.",
      "Taylorismo, porque buscan la forma más eficiente de hacer cada tarea.",
      "Kaizen, porque mejoran de forma continua con pequeños cambios de los propios empleados.",
      "Six Sigma, porque reducen los defectos de la producción."
    ],
    "correct": 2,
    "explanation": "Mejora continua, cambios pequeños y propuestos por todos (incluidas las 5S: ordenar, organizar, limpiar...) es Kaizen. BPR rediseña desde cero; el taylorismo lo define una dirección que mide tiempos; Six Sigma trabaja con datos sobre la variabilidad."
  },
  {
    "id": "N-04",
    "group": null,
    "prompt": "El director de Innovare afirma: «Ya hacemos BPM: el mes pasado compramos un BPMS». ¿Qué le respondería un consultor BPM?",
    "options": [
      "Que es correcto: BPM y BPMS son dos nombres para lo mismo.",
      "Que solo hará BPM cuando el BPMS incluya robots de RPA.",
      "Que el BPMS es la herramienta; el BPM es la disciplina de gestión que le da sentido.",
      "Que solo hará BPM cuando tenga todos sus procesos dibujados en BPMN."
    ],
    "correct": 2,
    "explanation": "El BPM es ante todo un método de gestión (modelar, analizar, optimizar, medir y mejorar). El BPMS es la tecnología que lo apoya. Comprar la herramienta sin el método no es hacer BPM."
  },
  {
    "id": "N-05",
    "group": null,
    "prompt": "En una consultora, cada propuesta comercial se prepara en reuniones con el cliente. El responsable decide en cada caso qué servicios incluir, negocia el precio y pide opinión a otros socios antes de enviarla. Por su manejo principal, ¿cómo se clasifica este proceso?",
    "options": [
      "Centrado en documentos, porque el resultado final es una propuesta escrita.",
      "Centrado en sistemas, porque la propuesta se guarda en el CRM.",
      "Centrado en humanos, porque su avance depende de las decisiones y el juicio de las personas.",
      "No se puede clasificar, porque cada propuesta es distinta."
    ],
    "correct": 2,
    "explanation": "El trabajo lo hacen personas que deciden y negocian. Que el resultado sea un documento o que se guarde en un sistema no cambia dónde está el peso del proceso."
  },
  {
    "id": "N-06",
    "group": null,
    "prompt": "En la auditoría interna de ElectroGlobal, el equipo reúne facturas, contratos y actas; los revisa, obtiene la aprobación del responsable de cada área y los archiva como evidencia. Por su manejo principal, ¿cómo se clasifica este proceso?",
    "options": [
      "Centrado en documentos, porque gira en torno a capturar, revisar, aprobar y archivar documentos.",
      "Centrado en humanos, porque hay aprobaciones de los responsables de cada área.",
      "Centrado en sistemas, porque los documentos se archivan en formato digital.",
      "De cumplimiento, porque una auditoría está sujeta a normas."
    ],
    "correct": 0,
    "explanation": "Captura, revisión, aprobación y archivo de documentos es el patrón típico de un proceso centrado en documentos (la auditoría es el ejemplo clásico). La respuesta «De cumplimiento» usa otra clasificación distinta, la de maximización y cumplimiento."
  },
  {
    "id": "N-07",
    "group": null,
    "prompt": "ElectroSupermart vende electrodomésticos en sus tiendas. Un equipo interno se encarga de mantener y reparar los ordenadores y las cajas registradoras de las tiendas. ¿Cómo se clasifica este proceso de mantenimiento?",
    "options": [
      "Principal, porque sin cajas registradoras no se puede vender.",
      "De apoyo, porque sostiene a los procesos principales sin ser lo que recibe el cliente.",
      "Principal, porque los empleados lo utilizan todos los días.",
      "De apoyo, porque su coste es menor que el de las ventas."
    ],
    "correct": 1,
    "explanation": "Un proceso de apoyo hace posible que funcionen los principales, pero no forma parte de la cadena de valor que llega al cliente. Que sea imprescindible o de uso diario no lo convierte en principal, y su coste no es el criterio."
  },
  {
    "id": "N-08",
    "group": null,
    "prompt": "Una empresa modeló su proceso de compras, lo optimizó y lo implantó hace un año. Desde entonces nadie ha medido cómo funciona. Según el ciclo BPM, ¿qué está fallando?",
    "options": [
      "Nada: el ciclo BPM termina cuando el proceso optimizado se implanta.",
      "Que debió empezar por optimizar el proceso antes de modelarlo.",
      "Que el ciclo no se ha cerrado: sin medir no se puede volver a mejorar.",
      "Que debió aplicar una reingeniería en lugar de una optimización."
    ],
    "correct": 2,
    "explanation": "El ciclo BPM (modelar, analizar, optimizar, medir y mejorar) es continuo. Sin la medición no se sabe si la mejora funcionó ni dónde actuar después."
  },
  {
    "id": "N-09",
    "group": null,
    "prompt": "En el FODA de ElectroSupermart, ¿dónde se sitúan estos dos elementos: «el equipo de atención al cliente conoce muy bien los productos» y «crece en su país la demanda de compra online de electrodomésticos»?",
    "options": [
      "Fortaleza y oportunidad.",
      "Oportunidad y fortaleza.",
      "Fortaleza y fortaleza.",
      "Oportunidad y oportunidad."
    ],
    "correct": 0,
    "explanation": "El conocimiento del equipo es interno y positivo: fortaleza. La demanda creciente del mercado es externa y positiva: oportunidad."
  },
  {
    "id": "N-10",
    "group": null,
    "prompt": "ElectroSupermart recibe cada día cientos de correos de clientes escritos con sus propias palabras (quejas, dudas, peticiones de devolución) y quiere enviarlos automáticamente al departamento adecuado. ¿Qué tecnología encaja mejor?",
    "options": [
      "RPA, porque es una tarea repetitiva y de alto volumen.",
      "Inteligencia artificial, porque debe interpretar textos libres que cada cliente escribe de forma distinta.",
      "Una memoria caché, porque los correos deben clasificarse al instante.",
      "Una base de datos relacional, porque los correos tienen una estructura fija."
    ],
    "correct": 1,
    "explanation": "RPA sigue reglas fijas sobre datos estructurados; no entiende textos que cambian en cada caso. Interpretar lenguaje libre es un trabajo propio de la IA. La caché y la base de datos guardan datos, no los interpretan."
  },
  {
    "id": "N-11",
    "group": null,
    "prompt": "Una empresa automatizó con RPA la copia de las facturas de sus proveedores al ERP. Cada vez que un proveedor cambia el diseño de su factura, el robot falla. ¿Qué lo explica y qué propondría?",
    "options": [
      "El robot está mal configurado; basta con reinstalarlo cada vez que falle.",
      "RPA sigue reglas fijas; combinarlo con IA que lea facturas variables es el enfoque de la hiperautomatización.",
      "RPA no sirve para facturas; hay que volver a copiarlas a mano.",
      "El problema es el ERP; hay que sustituirlo por un BPMS."
    ],
    "correct": 1,
    "explanation": "RPA repite pasos sobre estructuras conocidas, por eso falla cuando el formato cambia. La hiperautomatización combina tecnologías: la IA interpreta el documento y el robot ejecuta la parte repetitiva."
  },
  {
    "id": "N-12",
    "group": null,
    "prompt": "European Airlines quiere saber con días de antelación qué aviones tienen más probabilidad de sufrir una avería, a partir del historial de mantenimiento de toda su flota. ¿Qué tecnología encaja mejor?",
    "options": [
      "RPA, porque las revisiones de mantenimiento se repiten cada día.",
      "Un BPMS, porque permite modelar el proceso de mantenimiento.",
      "Una memoria caché, porque el dato debe estar disponible al instante.",
      "Machine Learning, porque aprende patrones del historial y permite anticipar averías."
    ],
    "correct": 3,
    "explanation": "Predecir a partir de datos históricos es la función del Machine Learning. RPA ejecuta tareas con reglas fijas, el BPMS gestiona el proceso y la caché acelera el acceso a datos, pero ninguno predice."
  },
  {
    "id": "N-13",
    "group": null,
    "prompt": "ElectroGlobal rediseñó hace un año su proceso de compras. Hoy nadie sabe si ha mejorado, porque no se definieron indicadores ni se recogen datos del proceso. Según las áreas del CBOK, ¿qué área se descuidó?",
    "options": [
      "Modelado de procesos.",
      "Diseño de procesos.",
      "Gestión del rendimiento de procesos.",
      "Transformación de procesos."
    ],
    "correct": 2,
    "explanation": "Definir indicadores, medir y comparar con los objetivos corresponde a la gestión del rendimiento. El proceso sí se diseñó e implantó; lo que falta es saber cómo funciona."
  },
  {
    "id": "N-14",
    "group": null,
    "prompt": "Innovare tiene diseñado y aprobado su nuevo proceso de reposición. Sin embargo, nadie ha planificado su puesta en marcha, ni la formación de las personas, ni cómo se gestionará la resistencia al cambio. ¿Qué área del CBOK falta por abordar?",
    "options": [
      "Análisis de procesos.",
      "Modelado de procesos.",
      "Gestión del rendimiento de procesos.",
      "Transformación de procesos."
    ],
    "correct": 3,
    "explanation": "La transformación lleva el proceso diseñado a la realidad: implantación, cambio en las personas y en la organización. El análisis, el modelado y el diseño ya están hechos."
  },
  {
    "id": "N-15",
    "group": null,
    "prompt": "En una empresa, cada comercial vende a su manera: no hay procesos definidos ni documentados, y los resultados dependen de quién atienda al cliente. ¿En qué nivel de madurez (BPMM) se encuentra?",
    "options": [
      "Nivel 1.",
      "Nivel 3.",
      "Nivel 4.",
      "Nivel 5."
    ],
    "correct": 0,
    "explanation": "El nivel 1 corresponde a la ausencia de procesos definidos: el resultado depende de las personas. El nivel 5 es el de la mejora continua y la optimización."
  },
  {
    "id": "N-16",
    "group": null,
    "prompt": "El CoE de AlfaTech tiene que decidir cómo se conectará el BPMS con el ERP y el CRM, y qué plataforma soportará los nuevos procesos. ¿Qué rol del CoE asume principalmente esta tarea?",
    "options": [
      "El analista de procesos.",
      "El arquitecto de soluciones BPM.",
      "El gerente de proyectos BPM.",
      "El especialista en formación."
    ],
    "correct": 1,
    "explanation": "El arquitecto de soluciones es el puente entre los procesos y la tecnología: diseña la arquitectura, integra sistemas y evalúa plataformas. El analista mapea y rediseña procesos; el gerente de proyectos planifica y controla el proyecto."
  },
  {
    "id": "N-17",
    "group": null,
    "prompt": "Un consultor quiere comprobar si el interés por «minería de procesos» en las búsquedas de internet ha crecido en España durante los últimos cinco años. ¿Qué fuente es la más adecuada?",
    "options": [
      "Google Trends.",
      "Google Scholar.",
      "Un informe de Gartner.",
      "Una IA generativa."
    ],
    "correct": 0,
    "explanation": "Google Trends muestra la evolución del interés de búsqueda de un término a lo largo del tiempo y por regiones. Google Scholar busca publicaciones académicas; Gartner analiza mercados y proveedores."
  },
  {
    "id": "N-18",
    "group": null,
    "prompt": "Para un informe, necesita estudios académicos publicados sobre el impacto del BPM en hospitales. ¿Qué fuente es la más adecuada para empezar?",
    "options": [
      "Google Trends.",
      "Google Scholar.",
      "La web comercial de un fabricante de BPMS.",
      "Una IA generativa, sin más comprobaciones."
    ],
    "correct": 1,
    "explanation": "Google Scholar indexa artículos y estudios académicos. La web de un fabricante puede tener intereses comerciales, y una IA debe usarse para localizar fuentes, no como fuente final."
  },
  {
    "id": "N-19",
    "group": null,
    "prompt": "La dirección de Innovare quiere comparar los principales fabricantes de BPMS según la valoración de analistas especializados del sector. ¿Qué fuente es la más adecuada?",
    "options": [
      "Google Trends, porque muestra qué fabricante se busca más.",
      "Google Scholar, porque reúne estudios académicos.",
      "Informes de analistas como Gartner o la Forrester Wave.",
      "Los casos de éxito publicados por cada fabricante."
    ],
    "correct": 2,
    "explanation": "Gartner y Forrester (con su Forrester Wave) evalúan y comparan proveedores tecnológicos con criterios definidos. Que un fabricante se busque más no mide su calidad, y los casos de éxito de cada fabricante no son imparciales."
  },
  {
    "id": "N-20",
    "group": null,
    "prompt": "Dos analistas hacen exactamente la misma pregunta a la misma IA y reciben respuestas con datos distintos. ¿Qué lo explica?",
    "options": [
      "Que uno de los dos escribió mal la pregunta.",
      "Que la IA no es determinista: genera el texto cada vez y puede variar o inventar datos.",
      "Que la IA consulta fuentes distintas según el país del usuario.",
      "Que la IA se ha actualizado entre una pregunta y otra."
    ],
    "correct": 1,
    "explanation": "La IA genera cada respuesta de nuevo; no recupera siempre el mismo texto, y puede alucinar. Por eso se usa para orientar la búsqueda, y la fuente verificada es la que decide."
  },
  {
    "id": "N-21",
    "group": null,
    "prompt": "ElectroSupermart va a rediseñar el proceso de alta de clientes de su tienda online, que recoge nombre, dirección y teléfono de compradores europeos. ¿Qué normativa condiciona directamente el diseño de este proceso?",
    "options": [
      "GDPR.",
      "SOX.",
      "ISO 14001.",
      "Basilea III."
    ],
    "correct": 0,
    "explanation": "El GDPR protege los datos personales de los ciudadanos de la UE y obliga a cualquier empresa que los trate. SOX se refiere a la información financiera de empresas que cotizan en EE. UU.; ISO 14001, a la gestión ambiental; Basilea III, a la banca."
  },
  {
    "id": "N-22",
    "group": null,
    "prompt": "La filial española de una empresa que cotiza en la bolsa de Estados Unidos quiere mejorar su proceso de cierre contable mensual para garantizar la exactitud de la información financiera. ¿Qué norma debe tener presente?",
    "options": [
      "GDPR.",
      "ISO 9001.",
      "SOX.",
      "HL7."
    ],
    "correct": 2,
    "explanation": "SOX obliga a las empresas que cotizan en EE. UU., y a sus filiales internacionales, a garantizar la exactitud y transparencia de la información financiera. HL7 es un estándar del sector salud."
  },
  {
    "id": "N-23",
    "group": null,
    "prompt": "En el mapa principal del proceso de reembolso de ElectroGlobal, el subproceso «Pago» aparece como una sola caja: se ve qué recibe (un reembolso aprobado) y qué entrega (el pago realizado), pero sus pasos internos solo se ven al abrirlo. ¿Qué principio se está aplicando?",
    "options": [
      "Abstracción.",
      "Encapsulación.",
      "Reutilización.",
      "Modularidad."
    ],
    "correct": 1,
    "explanation": "La encapsulación oculta el funcionamiento interno de un subproceso y solo muestra lo que recibe y lo que entrega. Así se puede cambiar su interior sin afectar al resto del mapa."
  },
  {
    "id": "N-24",
    "group": null,
    "prompt": "AlfaTech tiene definido un subproceso de aprobación de gastos. En lugar de volver a diseñarlo, lo incorpora tal cual en sus procesos de compras, de viajes y de anticipos de nómina. ¿Qué principio se está aplicando?",
    "options": [
      "Abstracción.",
      "Encapsulación.",
      "Reutilización.",
      "Modularidad."
    ],
    "correct": 2,
    "explanation": "Usar en varios procesos un componente ya definido es reutilización. Ahorra trabajo y garantiza que la aprobación funcione igual en todos ellos."
  },
  {
    "id": "N-25",
    "group": null,
    "prompt": "Innovare divide su proceso de incorporación de empleados en partes independientes (alta en los sistemas, entrega de equipo y formación inicial), de modo que cada equipo puede diseñar, mejorar y entregar su parte por separado. ¿Qué principio se está aplicando?",
    "options": [
      "Abstracción.",
      "Encapsulación.",
      "Reutilización.",
      "Modularidad."
    ],
    "correct": 3,
    "explanation": "La modularidad divide un proceso en partes independientes que pueden desarrollarse y entregarse por separado, lo que facilita el trabajo en paralelo y la entrega incremental."
  },
  {
    "id": "N-26",
    "group": null,
    "prompt": "En ElectroGlobal, si una solicitud de compra supera los 3.000 €, la aprueba el director; si no, la aprueba el jefe directo. ¿Qué característica describe este punto del flujo?",
    "options": [
      "Paralelo.",
      "Iterativo.",
      "Condicional.",
      "Ad-hoc."
    ],
    "correct": 2,
    "explanation": "El camino depende de una condición (el importe). En un flujo paralelo se harían ambas aprobaciones a la vez; en uno iterativo se repetirían tareas; en uno ad-hoc no habría una secuencia predefinida."
  },
  {
    "id": "N-27",
    "group": null,
    "prompt": "Cuando AlfaTech incorpora a un empleado, Sistemas prepara su portátil, Recursos Humanos su contrato y Servicios Generales su puesto de trabajo, los tres a la vez. El empleado empieza cuando los tres han terminado. ¿Qué patrón describe este tramo del flujo?",
    "options": [
      "Paralelo.",
      "Secuencial.",
      "Condicional.",
      "Iterativo."
    ],
    "correct": 0,
    "explanation": "Varias tareas se ejecutan a la vez y se sincronizan después, antes de continuar. En un flujo secuencial, cada departamento esperaría a que terminara el anterior."
  },
  {
    "id": "N-28",
    "group": null,
    "prompt": "Un gestor atiende la reclamación compleja de un cliente importante. No hay un orden fijo: según lo que va descubriendo, decide sobre la marcha si consulta a Legal, si pide un informe técnico o si ofrece una compensación. ¿Qué característica describe este flujo?",
    "options": [
      "Secuencial.",
      "Iterativo.",
      "Condicional.",
      "Ad-hoc."
    ],
    "correct": 3,
    "explanation": "En un flujo ad-hoc no hay secuencia predefinida y el orden se decide sobre la marcha. Es el terreno de la gestión de casos adaptativos (ACM), pensada para casos no estructurados que requieren decisiones humanas."
  },
  {
    "id": "N-29",
    "group": null,
    "prompt": "En AlfaTech, el tiempo que pasa desde que un cliente pide una oferta hasta que la acepta ha pasado de 5 a 12 días. El tiempo de instalación y cobro no ha cambiado. ¿Qué tramo se ha deteriorado y cuál es su consecuencia directa?",
    "options": [
      "El TTY; aumenta el riesgo de perder clientes que no quieren esperar la decisión.",
      "El TTC; se retrasa el cobro y se resiente el flujo de caja.",
      "El TTY; se retrasa el pago a los proveedores de AlfaTech.",
      "El TTC; aumentan los errores en la instalación."
    ],
    "correct": 0,
    "explanation": "El TTY (tiempo hasta el «sí») cubre la solicitud y la decisión. Si se alarga, el cliente puede irse a la competencia. El TTC (tiempo hasta el cobro) no ha cambiado."
  },
  {
    "id": "N-30",
    "group": null,
    "prompt": "En ElectroGlobal, todas las solicitudes de vacaciones esperan la firma del jefe, aunque sean de un solo día. Se propone que el sistema apruebe solo las de hasta dos días cuando el empleado tenga saldo disponible. ¿Qué efecto busca esta medida?",
    "options": [
      "Eliminar el control del jefe sobre las vacaciones de su equipo.",
      "Reducir esperas con una regla de negocio, y que el jefe se centre en los casos que piden su juicio.",
      "Pasar el proceso de centrado en humanos a centrado en documentos.",
      "Aumentar el número de solicitudes de vacaciones que se aprueban."
    ],
    "correct": 1,
    "explanation": "Las reglas de negocio automatizan las decisiones simples y repetibles. El jefe sigue decidiendo los casos que lo necesitan, y desaparecen las esperas en los triviales."
  },
  {
    "id": "N-31",
    "group": null,
    "prompt": "En un proceso de alta de clientes, la tarea de revisión recibe 40 solicitudes al día, pero el único revisor puede procesar 25. Las demás tareas del proceso tienen capacidad de sobra. ¿Qué ocurre?",
    "options": [
      "El proceso sigue entregando 40 altas al día, porque las demás tareas compensan.",
      "Se acumula una cola cada día y el proceso entrega como máximo 25 altas diarias.",
      "No afecta al proceso, porque la revisión es solo una de sus tareas.",
      "El revisor acabará procesando 40 al día, porque el sistema le asigna más trabajo."
    ],
    "correct": 1,
    "explanation": "La tarea más lenta limita el rendimiento de todo el proceso: es el cuello de botella. Mientras no se actúe sobre ella, el resto de mejoras no aumentan la salida."
  },
  {
    "id": "N-32",
    "group": null,
    "prompt": "Un equipo tramita 360 solicitudes en una semana de 5 días, con jornadas de 8 horas. ¿Cuál es su throughput por hora?",
    "options": [
      "9 solicitudes por hora.",
      "45 solicitudes por hora.",
      "72 solicitudes por hora.",
      "12 solicitudes por hora."
    ],
    "correct": 0,
    "explanation": "Throughput = unidades / tiempo. La semana tiene 5 × 8 = 40 horas, y 360 / 40 = 9. El valor 72 es el throughput por día y 45 sale de dividir solo entre 8 horas."
  },
  {
    "id": "N-33",
    "group": null,
    "prompt": "En el proceso de pago a proveedores, Finanzas comprueba que cada factura cumple los requisitos fiscales que exige la ley antes de pagarla. Desde el análisis de valor añadido, ¿cómo se clasifica esa actividad?",
    "options": [
      "Aporta valor al cliente, porque el proveedor cobra una factura correcta.",
      "Aporta valor al negocio: el cliente no la percibe, pero es un control necesario.",
      "No aporta valor y debe eliminarse, porque retrasa el pago.",
      "No aporta valor, porque la comprobación la hace una persona y no un sistema."
    ],
    "correct": 1,
    "explanation": "Hay actividades que el cliente no percibe pero que la empresa necesita, por ejemplo, para cumplir la ley. Esas aportan valor al negocio: se optimizan, pero no se eliminan."
  },
  {
    "id": "N-34",
    "group": null,
    "prompt": "ElectroSupermart quiere saber cuánto le cuesta realmente cada devolución, sumando lo que cuestan el tiempo y los recursos de cada actividad del proceso. ¿Qué herramienta encaja mejor?",
    "options": [
      "El análisis FODA.",
      "El análisis de costes por actividades (ABC).",
      "La matriz PSPM.",
      "El Balanced Scorecard (BSC)."
    ],
    "correct": 1,
    "explanation": "El ABC asigna los costes a cada actividad y muestra cómo se distribuyen en productos y servicios. El FODA evalúa la posición estratégica; la PSPM prioriza procesos; el BSC sigue la estrategia desde varias perspectivas."
  },
  {
    "id": "N-35",
    "group": null,
    "prompt": "AlfaTech desarrolla y vende software de gestión a otras empresas. ¿Cuál de estas actividades es mejor candidata a externalizar?",
    "options": [
      "El desarrollo del software que vende.",
      "La implementación del software en las oficinas de sus clientes.",
      "El cálculo de las nóminas de sus empleados.",
      "La relación con sus clientes más importantes."
    ],
    "correct": 2,
    "explanation": "Se externalizan las actividades que no forman parte del núcleo de la empresa. Desarrollar, implantar y cuidar a los clientes forma parte de la cadena de valor de AlfaTech; las nóminas, no."
  },
  {
    "id": "N-36",
    "group": null,
    "prompt": "Innovare tiene 12 procesos candidatos a mejorar y presupuesto solo para 3. Necesita ordenarlos según las prioridades que ha fijado el sponsor. ¿Qué herramienta encaja mejor?",
    "options": [
      "El análisis FODA.",
      "El análisis de costes por actividades (ABC).",
      "La matriz de selección y priorización de procesos (PSPM).",
      "El ciclo DMAIC."
    ],
    "correct": 2,
    "explanation": "La PSPM parte de las prioridades del sponsor y calcula un índice para ordenar procesos o proyectos. Es la herramienta para decidir por cuáles empezar."
  },
  {
    "id": "N-37",
    "group": null,
    "prompt": "Antes de lanzar su proyecto BPM, Innovare quiere reunir a la dirección y a los responsables de área para entender su estrategia, su nivel de madurez y sus procesos clave, y alinear la futura solución con su cadena de valor. ¿Qué actividad encaja mejor?",
    "options": [
      "Un Discovery Workshop (DWS).",
      "Un piloto de RPA en un departamento.",
      "Una auditoría de calidad ISO 9001.",
      "Un ciclo de mejoras Kaizen."
    ],
    "correct": 0,
    "explanation": "El Discovery Workshop es el taller de descubrimiento previo al proyecto. Sirve para alinear la solución BPM con la estrategia, la madurez y la cadena de valor de la empresa."
  },
  {
    "id": "N-38",
    "group": null,
    "prompt": "La dirección de ElectroGlobal duda en aprobar todo el presupuesto de un proyecto BPM de un año. ¿Qué planteamiento facilita la aprobación?",
    "options": [
      "Pedir el presupuesto completo por adelantado para no tener que volver a pedirlo.",
      "Repartir los fondos por hitos, liberando cada tramo al demostrar los resultados del anterior.",
      "Empezar el proyecto sin presupuesto y pedirlo cuando haya problemas.",
      "Reducir el presupuesto quitando la formación del equipo."
    ],
    "correct": 1,
    "explanation": "Vincular los fondos a hitos permite revisar el progreso, ajustar el proyecto y reducir el riesgo para la dirección. Cada resultado demostrado da confianza para liberar el siguiente tramo."
  },
  {
    "id": "N-39",
    "group": null,
    "prompt": "Un consultor recomienda a Innovare empezar con un proyecto BPM de 8 a 20 semanas en lugar de un programa de tres años. ¿Cuál es el principal motivo?",
    "options": [
      "Los proyectos cortos no necesitan el apoyo de la dirección.",
      "En pocas semanas se puede rediseñar toda la empresa.",
      "Ofrece resultados visibles pronto, con menos riesgo, y lo aprendido sirve para los siguientes.",
      "Los proyectos cortos no necesitan medir resultados."
    ],
    "correct": 2,
    "explanation": "Un proyecto corto demuestra valor rápido, limita el riesgo y genera aprendizaje. Sigue necesitando apoyo de la dirección y métricas."
  },
  {
    "id": "N-40",
    "group": null,
    "prompt": "En el Balanced Scorecard de un proyecto BPM, ¿en qué perspectiva se sitúa el indicador «horas de formación en modelado de procesos por empleado»?",
    "options": [
      "Financiera.",
      "Cliente.",
      "Procesos internos.",
      "Aprendizaje y crecimiento."
    ],
    "correct": 3,
    "explanation": "La perspectiva de aprendizaje y crecimiento mide las capacidades de las personas y de la organización, como la formación. Las otras tres miden resultados económicos, la visión del cliente y el funcionamiento de los procesos."
  },
  {
    "id": "N-41",
    "group": null,
    "prompt": "El proceso de venta online de ElectroSupermart busca cerrar tantas ventas como sea posible: cuantas más, mejor. ¿Cómo se clasifica este proceso?",
    "options": [
      "De maximización, porque su objetivo es aumentar todo lo posible el resultado.",
      "De cumplimiento, porque atiende los pedidos que hacen los clientes.",
      "De cumplimiento, porque está sujeto a las normas de consumo.",
      "De maximización, porque lo ejecuta el departamento de ventas."
    ],
    "correct": 0,
    "explanation": "Un proceso de maximización busca el mayor resultado posible (ventas). Uno de cumplimiento atiende una demanda concreta sin buscar maximizarla, como las contrataciones o las compras. Lo que decide es el objetivo, no el departamento."
  },
  {
    "id": "N-42",
    "group": null,
    "prompt": "En un equipo de tramitación, cada empleado puede procesar 10 solicitudes por hora. El sistema reparte el trabajo por orden alfabético de clientes, y una empleada recibe 15 solicitudes por hora mientras otro recibe 5. ¿Qué mejora es coherente con lo visto en clase?",
    "options": [
      "Contratar a una persona más para apoyar a la empleada sobrecargada.",
      "Configurar el BPMS para asignar las tareas según la capacidad y la disponibilidad de cada empleado.",
      "Mantener el reparto, porque el total del equipo es de 20 solicitudes por hora.",
      "Pedir a la empleada sobrecargada que trabaje más rápido."
    ],
    "correct": 1,
    "explanation": "El BPMS puede asignar tareas automáticamente según la capacidad y la disponibilidad de cada recurso. Así se aprovecha la capacidad que ya existe antes de añadir personal."
  },
  {
    "id": "N-43",
    "group": null,
    "prompt": "ElectroGlobal instala un panel que avisa al supervisor en el momento en que una solicitud lleva más de 24 horas esperando, para que pueda intervenir. ¿En qué momento del análisis de procesos se sitúa esta herramienta?",
    "options": [
      "Ex-ante, porque se definió al diseñar el proceso.",
      "Runtime, porque analiza el proceso mientras se ejecuta y permite intervenir.",
      "Ex-post, porque usa datos de solicitudes ya terminadas.",
      "Ninguno, porque es solo un aviso y no un análisis."
    ],
    "correct": 1,
    "explanation": "El análisis en runtime observa el proceso durante su ejecución, con posibilidad de intervenir. El ex-ante corresponde al diseño y el ex-post estudia lo ya ocurrido para mejorar."
  },
  {
    "id": "N-44",
    "group": null,
    "prompt": "A partir de los logs de su BPMS, ElectroGlobal reconstruye el recorrido real de miles de solicitudes y descubre que el 30 % vuelve a la revisión al menos una vez, algo que no aparece en el diagrama oficial. ¿Qué técnica ha utilizado?",
    "options": [
      "Un análisis FODA.",
      "Un robot de RPA.",
      "Minería de procesos.",
      "Una memoria caché."
    ],
    "correct": 2,
    "explanation": "La minería de procesos usa los registros de eventos (logs) para descubrir cómo funciona de verdad un proceso, incluidos los retrabajos y desvíos que el modelo oficial no muestra."
  },
  {
    "id": "N-45",
    "group": null,
    "prompt": "Un mismo pedido de Innovare pasa por el sistema de ventas, el del almacén y el de facturación, y cada uno guarda sus propios registros. ¿Qué permite seguir ese pedido de principio a fin?",
    "options": [
      "Que cada sistema use su propia numeración interna.",
      "Que todos los sistemas registren el pedido con el mismo identificador único.",
      "Que cada sistema guarde una copia completa de los datos de los demás.",
      "Que una persona apunte en una hoja de cálculo por dónde va cada pedido."
    ],
    "correct": 1,
    "explanation": "Un identificador único compartido por todos los sistemas permite unir los registros de cada uno y reconstruir el recorrido completo del caso."
  },
  {
    "id": "N-46",
    "group": null,
    "prompt": "Usted debe presentar a la dirección y a los responsables de área cómo fluye el proceso de compras: quién interviene, qué tareas hace cada uno y dónde se toman decisiones. ¿Qué notación es la más adecuada?",
    "options": [
      "BPMN, porque es el estándar para representar procesos de negocio de forma comprensible para negocio y tecnología.",
      "UML, porque es el estándar para modelar los sistemas de software que darán soporte al proceso.",
      "Ninguna notación: es mejor describir el proceso en un texto largo.",
      "Un diagrama FODA, porque muestra las fortalezas y debilidades del proceso."
    ],
    "correct": 0,
    "explanation": "BPMN está pensado para modelar procesos de negocio (actores, tareas, decisiones) y lo entienden tanto negocio como tecnología. UML se orienta más a modelar sistemas de software y sus interacciones."
  },
  {
    "id": "N-47",
    "group": null,
    "prompt": "¿Cuál de estas definiciones corresponde a un SLA?",
    "options": [
      "«Tiempo medio de resolución de incidencias, calculado cada mes.»",
      "«Toda incidencia crítica se resolverá en menos de 4 horas; si no, se escala al jefe de soporte.»",
      "«Número de incidencias abiertas cada semana, comparado con el mes anterior.»",
      "«Porcentaje de clientes satisfechos con el soporte, según la encuesta trimestral.»"
    ],
    "correct": 1,
    "explanation": "Un SLA es un compromiso de servicio: un umbral acordado y qué pasa si se incumple. Las otras tres opciones son indicadores (KPI) que miden el desempeño, sin compromiso ni consecuencia."
  },
  {
    "id": "N-48",
    "group": null,
    "prompt": "Tras la mejora del proceso de concesión de créditos, el tiempo de respuesta ha bajado mucho, pero han aumentado las aprobaciones erróneas. ¿Qué escenario de mejora continua describe esta situación?",
    "options": [
      "No se alcanzaron los objetivos iniciales.",
      "Un cambio de dimensión: mejorar el tiempo ha afectado a la calidad de las aprobaciones.",
      "Una reinvención completa del proceso.",
      "Una ampliación del alcance a otros procesos."
    ],
    "correct": 1,
    "explanation": "Al optimizar una dimensión (el tiempo) se puede perjudicar otra (la calidad). El siguiente ciclo de mejora debe centrarse en esa nueva dimensión, como las políticas de aprobación."
  },
  {
    "id": "N-49",
    "group": null,
    "prompt": "Durante tres años, ElectroSupermart ha hecho pequeñas mejoras en su proceso de venta por catálogo en papel. Los resultados ya no avanzan, porque sus clientes compran ahora desde el móvil. ¿Qué enfoque corresponde?",
    "options": [
      "Seguir con pequeñas mejoras, porque la mejora continua no debe abandonarse nunca.",
      "Volver a medir el proceso actual antes de decidir nada.",
      "Reinventar el proceso, porque el mercado ha cambiado más rápido de lo que pueden seguir las pequeñas mejoras.",
      "Externalizar el proceso a otra empresa."
    ],
    "correct": 2,
    "explanation": "Cuando la mejora continua deja de dar resultados porque el mercado ha cambiado, el proceso ya no tiene sentido en su forma actual: toca reinventarlo, no seguir ajustándolo."
  },
  {
    "id": "N-50",
    "group": null,
    "prompt": "Para convencer a la dirección, un compañero propone usar un caso de éxito publicado en la web de un fabricante de BPMS. ¿Qué precaución es la más importante?",
    "options": [
      "Ninguna: si está publicado, el caso es fiable.",
      "Valorar si la fuente es imparcial, porque el fabricante tiene interés en vender su producto.",
      "Usarlo solo si el caso es de una empresa del mismo país.",
      "Descartarlo, porque los casos de estudio no sirven para tomar decisiones."
    ],
    "correct": 1,
    "explanation": "Antes de usar un caso de estudio hay que investigar la fuente: un fabricante puede presentar solo lo positivo. Los casos son útiles, pero contrastados."
  },
  {
    "id": "N-51",
    "group": null,
    "prompt": "Un banco lanzó a la vez un programa BPM en todos sus departamentos, con grandes inversiones y sin resultados intermedios. Dos años después, el programa no había dado resultados y tuvo que volver a empezar. ¿Qué lección es la más adecuada?",
    "options": [
      "Que el BPM no funciona en el sector bancario.",
      "Que debió invertir todavía más para acelerar el programa.",
      "Que conviene empezar por proyectos acotados con resultados medibles y ampliar a partir de ellos.",
      "Que debió esperar a tener todos los procesos documentados antes de empezar."
    ],
    "correct": 2,
    "explanation": "Querer abarcarlo todo a la vez sin resultados intermedios es una práctica a evitar. Volver a lo básico significa empezar por lo acotado, demostrar valor y crecer desde ahí."
  },
  {
    "id": "N-52",
    "group": null,
    "prompt": "Usted lleva dos meses en el equipo de Compras. Ve fallos en el trabajo del equipo de Logística y quiere proponer a la dirección un rediseño completo de su proceso. ¿Qué es lo más adecuado?",
    "options": [
      "Presentar la propuesta cuanto antes, porque los fallos son evidentes.",
      "Entender antes el proceso de principio a fin y, mientras tanto, mejorar la operativa de su propio equipo.",
      "Proponer directamente al equipo de Logística cómo debe trabajar.",
      "No proponer nunca mejoras, porque usted no es el responsable del proceso."
    ],
    "correct": 1,
    "explanation": "Desde un puesto concreto no se ve el conjunto. Para proponer un cambio sustancial hay que conocer el proceso de extremo a extremo y cómo afecta al cliente final. Mientras tanto, sí puede mejorar lo que controla."
  },
  {
    "id": "N-53",
    "group": null,
    "prompt": "Su propuesta de mejora lleva tres meses de reuniones y revisiones. Nadie dice que no, pero nadie decide. ¿Qué respuesta es la más adecuada?",
    "options": [
      "Preparar un análisis todavía más detallado para la próxima reunión.",
      "Implantar la mejora sin aprobación, para demostrar que funciona.",
      "Estudiar el organigrama para saber quién decide y llevar la propuesta a esa persona.",
      "Retirar la propuesta y esperar a que cambie la dirección."
    ],
    "correct": 2,
    "explanation": "El bloqueo por análisis suele aparecer porque la propuesta no ha llegado a quien tiene que decidir. Entender la estructura, las responsabilidades y a quién presentar desbloquea la decisión."
  },
  {
    "id": "N-54",
    "group": null,
    "prompt": "Usted presentó al director general un diagrama BPMN de 40 tareas para justificar su mejora, y él no mostró ningún interés. ¿Qué debería cambiar en su próxima presentación?",
    "options": [
      "Añadir más detalle técnico para que el director vea el rigor del análisis.",
      "Adaptarla a lo que el director sabe y conectarla con lo que le importa, como el coste o el cliente.",
      "Enviar el diagrama por correo para que lo estudie con calma.",
      "Pedir a otro departamento que presente la mejora por usted."
    ],
    "correct": 1,
    "explanation": "A menudo la barrera es no entender qué quiere la dirección y cómo lo quiere. Hay que responder a dos preguntas: qué sabe el otro de lo que le voy a contar y por qué le interesa."
  },
  {
    "id": "N-55",
    "group": null,
    "prompt": "Su propuesta necesita presupuesto, pero la empresa no se lo da porque usted todavía no ha demostrado resultados. ¿Qué respuesta es la más adecuada?",
    "options": [
      "Insistir en la petición hasta que la dirección acepte.",
      "Mejorar primero lo que controla en su equipo, demostrar el ahorro y usarlo para financiar lo siguiente.",
      "Abandonar la propuesta, porque sin presupuesto no es posible ninguna mejora.",
      "Pedir el presupuesto a otro departamento que tenga fondos."
    ],
    "correct": 1,
    "explanation": "Pedir fondos sin haber demostrado nada es pedir un acto de fe. Con pequeñas mejoras propias se genera un ahorro visible, que da credibilidad y permite autofinanciar las siguientes."
  },
  {
    "id": "N-56",
    "group": null,
    "prompt": "En su empresa se felicita a quien resuelve una incidencia urgente, pero nadie valora a quien la evita. Usted ya ha demostrado ahorros con mejoras en su equipo y, aun así, nadie apoya sus propuestas. No tiene un cargo directivo. ¿Qué respuesta es la más adecuada?",
    "options": [
      "Seguir pidiendo presupuesto, porque el problema es solo la falta de dinero.",
      "Cambiar los indicadores de toda la empresa para premiar la prevención.",
      "Premiar la prevención dentro de su equipo y asumir el límite, o buscar una empresa del sector que la valore.",
      "Dejar de prevenir incidencias y dedicarse solo a resolverlas."
    ],
    "correct": 2,
    "explanation": "Si ya demostró ahorro y no hay apoyo, la barrera es cultural, no económica. Sin rango no puede cambiar los indicadores de la empresa, pero sí cuidar la cultura de su equipo, o llevar lo aprendido a otra empresa."
  }
];
