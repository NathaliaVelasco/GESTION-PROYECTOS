/* El Árbol · Radiografía de una organización · Simoné
   Preguntas compartidas por el formulario (/arbol/) y el tablero (/arbol/resultados/).
   "neg": opciones que se leen como alerta en el tablero. */
window.ARBOL = {
  // URL de la aplicación web del programa de la hoja "el arbol radiografia de una organizacion" (cuenta experienciasimone@gmail.com).
  endpoint: "https://script.google.com/macros/s/AKfycbxABb10TcbRIrcOx2DB7ICqsSeh0dn6Ad9_P0V7V5zdtxB2jC5bj1UBH5DUETQ-IGcN0w/exec",
  clave: "simone-arbol-envio",
  meta: 85,
  minimoGrupo: 5,
  grupos: ["Líderes de área", "Administrativos", "Operativos", "Fuerza comercial"],
  // Rangos amplios a propósito: permiten leer generaciones y permanencia sin identificar a nadie.
  generaciones: [
    { v: "Antes de 1965", g: "Baby Boomers" }, { v: "1965 a 1980", g: "Generación X" },
    { v: "1981 a 1996", g: "Millennials" }, { v: "1997 o después", g: "Generación Z" }],
  antiguedades: ["Menos de 1 año", "1 a 3 años", "3 a 5 años", "5 a 10 años", "Más de 10 años"],
  // Índices: % de respuestas 4 o 5. Zonas: menos de 60 prioridad · 60 a 74 atención · 75 o más fortaleza.
  zonas: { atencion: 60, fortaleza: 75 },
  indices: [
    { id: "aguila", nombre: "Índice Águila", sub: "Liderazgo y cercanía" },
    { id: "savia", nombre: "Índice Savia", sub: "Carga laboral y bienestar" },
    { id: "frutos", nombre: "Índice Frutos", sub: "Pertenencia, sentido y futuro" }],
  mediciones: { "base": "Línea de base · vivencial", "6m": "Seguimiento a 6 meses", "13m": "Seguimiento a 13 meses" },
  partes: [
    { id: "tronco", nombre: "El tronco", sub: "La historia, lo que somos y lo que sentimos", preguntas: [
      { id: "hitos", titulo: "Hitos históricos", texto: "Selecciona los 3 hitos más relevantes para la empresa.", max: 3, opciones: [
        "Expansión y crecimiento", "Superación de una crisis", "Cambio de liderazgo", "Lanzamiento de un producto o servicio innovador",
        "Fusión o adquisición clave", "Implementación de una política ambiental", "Reconocimiento público o premio importante",
        "Fortalecimiento comercial", "Reestructuración del organigrama"] },
      { id: "valores", titulo: "Valores organizacionales", texto: "Elige los 4 valores que mejor definen el día a día en tu empresa.", max: 4, opciones: [
        "Honestidad", "Responsabilidad", "Responsabilidad social", "Calidad y excelencia", "Respeto y diversidad", "Trabajo en equipo",
        "Innovación", "Compromiso", "Transparencia e integridad", "Solidaridad", "Profesionalismo", "Adaptabilidad"] },
      { id: "emociones", titulo: "Emociones predominantes", texto: "¿Qué emociones predominan en el ambiente laboral? Elige 4.", max: 4, opciones: [
        "Alegría", "Agradecimiento", "Generosidad", "Esperanza", "Confianza", "Serenidad", "Satisfacción",
        "Frustración", "Ansiedad", "Miedo", "Tristeza", "Envidia", "Resentimiento"],
        neg: ["Frustración", "Ansiedad", "Miedo", "Tristeza", "Envidia", "Resentimiento"] },
      { id: "recursos", titulo: "Recursos clave", texto: "Selecciona los 3 recursos más valiosos de la empresa.", max: 3, opciones: [
        "Talento y relaciones humanas", "Tecnología avanzada", "Infraestructura física", "Procesos eficientes",
        "Presupuesto sólido", "Red de contactos y aliados", "Gestión empresarial y de liderazgo"] },
      { id: "amenazas", titulo: "Amenazas críticas", texto: "¿Cuáles son las 3 mayores amenazas?", max: 3, opciones: [
        "Inestabilidad económica", "Factores políticos y sociales", "Competencia agresiva", "Atraso tecnológico",
        "Factores regulatorios", "Factores ambientales", "Relación con proveedores"] }
    ]},
    { id: "hojas", nombre: "Las hojas", sub: "Lo que decimos y lo que nos fortalece", preguntas: [
      { id: "frases", titulo: "Frases recurrentes", texto: "Selecciona hasta 3 frases que escuchas con frecuencia.", max: 3, opciones: [
        "«Póngase la camiseta»", "«Todo es para ayer»", "«Siempre se ha hecho así»", "«Aquí se trabaja bajo presión»", "«Somos una familia»",
        "«Innovar o morir»", "«El que manda, manda, aunque mande mal»", "«Árbol que nace torcido nunca endereza»", "«Todo se puede lograr»",
        "«Solo basta con soñarlo para poder crearlo»", "«Nada es imposible»", "«Aquí trabajamos como un verdadero equipo»", "«El cliente siempre tiene la razón»"],
        neg: ["«Todo es para ayer»", "«Siempre se ha hecho así»", "«El que manda, manda, aunque mande mal»", "«Árbol que nace torcido nunca endereza»"] },
      { id: "rituales", titulo: "Rituales positivos", texto: "¿Qué prácticas crees que fortalecen a tu equipo? Elige 2.", max: 2, opciones: [
        "Reuniones semanales de coordinación", "Celebración de metas cumplidas", "Aprendizaje y capacitación continua",
        "Retroalimentación constructiva", "Actividades de integración", "Programas de bienestar perfilados"] }
    ]},
    { id: "parasitos", nombre: "Los parásitos", sub: "Las prácticas que debilitan al árbol", preguntas: [
      { id: "habitos", titulo: "Hábitos negativos", texto: "Elige las 3 prácticas más perjudiciales.", max: 3, opciones: [
        "Chismes o rumores", "Impuntualidad crónica", "Falta de empatía entre áreas", "Procesos obsoletos o desorganización",
        "Comunicación agresiva o pasivo-agresiva", "Resistencia al cambio", "Falta de comunicación interna", "Liderazgos autoritarios"], todasNeg: true },
      { id: "control", titulo: "Sistemas de control", texto: "¿Qué métodos se usan para gestionar al personal? Elige 2.", max: 2, opciones: [
        "Evaluación de desempeño formal", "Seguimiento diario de tareas", "Retroalimentación 360°",
        "Vigilancia estricta (cámaras, reportes)", "Sanciones disciplinarias", "Despidos continuos y poco justificados"],
        neg: ["Vigilancia estricta (cámaras, reportes)", "Despidos continuos y poco justificados"] }
    ]},
    { id: "aguila", nombre: "El águila", sub: "Liderazgo y cercanía. Piensa en tu jefe directo e indica qué tan de acuerdo estás con cada afirmación.", preguntas: [
      { id: "ag1", titulo: "Mi líder directo me brinda retroalimentación clara y oportuna sobre mi desempeño.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "ag2", titulo: "Puedo expresar mis ideas o desacuerdos a mi líder sin temor a represalias.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "ag3", titulo: "Mi líder se preocupa genuinamente por mi bienestar y mi desarrollo profesional.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "ag4", titulo: "Mi líder comunica con claridad las prioridades y lo que espera de mí.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "ag5", titulo: "Mi líder reconoce mi trabajo cuando lo hago bien.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "ag6", titulo: "Mi líder es coherente: lo que dice coincide con lo que hace.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "ag7", titulo: "Mi líder trata a todas las personas del equipo con justicia, sin favoritismos.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "vuelo", titulo: "¿Cómo vuela el águila de tu equipo?", texto: "Elige la imagen que mejor describe a tu líder la mayor parte del tiempo.", max: 1, opciones: [
        "Águila que guía · tiene visión, marca el rumbo y explica el porqué", "Oso que protege · cuida al equipo y da la cara por él",
        "Búho que acompaña · escucha, analiza y decide con calma", "Halcón que vigila · controla de cerca y se enfoca en los errores",
        "Avestruz que se esconde · evita los conflictos y las decisiones difíciles", "Pavo real que brilla solo · cuida su imagen y se queda con el crédito",
        "Pájaro de paso · casi no está presente en el día a día"],
        neg: ["Halcón que vigila · controla de cerca y se enfoca en los errores", "Avestruz que se esconde · evita los conflictos y las decisiones difíciles",
          "Pavo real que brilla solo · cuida su imagen y se queda con el crédito", "Pájaro de paso · casi no está presente en el día a día"] }
    ]},
    { id: "savia", nombre: "La savia", sub: "Carga laboral y bienestar. La savia recorre el árbol y lo mantiene vivo: ¿tu ritmo de trabajo te nutre o te desgasta?", preguntas: [
      { id: "sv1", titulo: "Mi carga de trabajo es manejable dentro de mi jornada laboral.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "sv2", titulo: "La empresa respeta mis espacios de descanso y mi equilibrio entre vida personal y laboral.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "sv3", titulo: "En mi día a día cuento con un ambiente seguro para hablar si me siento sobrepasado o agotado.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "sv4", titulo: "Cuento con las herramientas y los recursos necesarios para hacer bien mi trabajo.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "sv5", titulo: "Las metas que me asignan son realistas para el tiempo y los recursos disponibles.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "sv6", titulo: "Puedo cumplir con mi trabajo sin extender mi jornada ni usar mis días de descanso.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "sv7", titulo: "Al terminar la semana me queda energía para mi vida personal.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "agotamiento", titulo: "Agotamiento", texto: "En el último mes, ¿con qué frecuencia te has sentido agotado por el trabajo?", max: 1, orden: true,
        opciones: ["Nunca", "Rara vez", "Algunas veces", "Con frecuencia", "Siempre"], neg: ["Con frecuencia", "Siempre"] }
    ]},
    { id: "identidad", nombre: "Los habitantes", sub: "Cómo me veo yo dentro del árbol. No pienses en el equipo: piensa en ti, hoy.", preguntas: [
      { id: "animales", titulo: "Mi animal", texto: "¿Qué habitante del árbol eres tú en tu trabajo? Elige 1.", max: 1,
        imagenes: ["aguila", "buho", "colibri", "tucan", "guacamaya", "carpintero", "ardilla", "abeja", "hormiga", "mono", "perezoso", "camaleon", "oso", "mariposa", "arana", "zorro"], opciones: [
        "Águila · miro lejos y marco el rumbo", "Búho · observo, analizo y decido con calma", "Colibrí · llevo energía e ideas de un lado a otro",
        "Tucán · comunico, conecto y animo", "Guacamaya · soy expresivo y trabajo mejor en grupo", "Carpintero · persisto hasta que el trabajo queda hecho",
        "Ardilla · planifico y guardo recursos", "Abeja · trabajo con disciplina para el colectivo", "Hormiga · sostengo el día a día sin hacer ruido",
        "Mono · soy ágil y encuentro salidas creativas", "Perezoso · voy a mi ritmo y cuido mi energía", "Camaleón · me adapto rápido a los cambios",
        "Oso · protejo a los míos y doy la cara", "Mariposa · estoy en un momento de cambio", "Araña · tejo redes y sé cómo funciona todo",
        "Zorro · resuelvo con astucia e ingenio"] },
      { id: "color", titulo: "Mi color", texto: "¿Qué color te representa hoy en tu trabajo? Elige 1.", max: 1,
        colores: ["#D7263D", "#F26B21", "#F5C400", "#2E9E4F", "#1E88E5", "#283593", "#7B3FA0", "#F28CB1", "#B8892D"], opciones: [
        "Rojo · energía, acción e independencia", "Naranja · entusiasmo y contacto humano", "Amarillo · curiosidad y retos para la mente",
        "Verde · equilibrio, calma y espacio propio", "Azul · comunicación y ser escuchado", "Índigo · intuición y profundidad",
        "Violeta · creatividad e ideas nuevas", "Rosa · calidez y optimismo", "Dorado · guiar, lograr y ser reconocido"] }
    ]},
    { id: "frutos", nombre: "Los frutos", sub: "Pertenencia, sentido y futuro. Los frutos son lo que el árbol entrega cuando está sano.", preguntas: [
      { id: "fr1", titulo: "Sé cómo mi trabajo contribuye a los objetivos de la empresa.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "fr2", titulo: "Los valores que la empresa dice tener se viven en el día a día.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "fr3", titulo: "La comunicación entre áreas fluye y la información me llega a tiempo.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "fr4", titulo: "Mi trabajo es reconocido cuando aporto resultados.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "fr5", titulo: "Tengo oportunidades reales de aprender y crecer aquí.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "fr6", titulo: "Me veo trabajando en esta empresa dentro de un año.", escala: 5, likert: true, extremos: ["Totalmente en desacuerdo", "Totalmente de acuerdo"] },
      { id: "recomienda", titulo: "Recomendación", texto: "Del 0 al 10, ¿qué tan probable es que recomiendes esta empresa a un amigo o familiar como lugar para trabajar?", escala: 10, desde: 0, extremos: ["Nada probable", "Muy probable"] },
      { id: "cambio", titulo: "Una sola cosa", texto: "Si pudieras cambiar una sola cosa para que este árbol crezca más sano, ¿cuál sería? Es opcional; por favor no escribas nombres de personas.", texto_libre: true, opcional: true }
    ]}
  ]
};

/* Bosque de arquetipos · cada opción suma a un árbol nativo.
   Las emociones no suman a ningún árbol: miden el clima. Los animales tampoco: tienen su propia lectura. */
window.ARBOL.arquetipos = {
  arboles: [
    { id: "palma", nombre: "Palma de cera", sub: "Resiliencia y altura",
      fuerza: "Una organización que se mantiene en pie ante las crisis, con metas claras y un tronco firme.",
      riesgo: "Puede volverse vertical y distante: las decisiones se quedan en la cima y la gente de la base deja de sentirse parte." },
    { id: "ceiba", nombre: "Ceiba", sub: "Comunidad y refugio",
      fuerza: "Un tejido humano cálido y leal, donde la colaboración y el cuidado mutuo son el centro.",
      riesgo: "El exceso de familiaridad puede evitar las conversaciones difíciles y convertir el «somos una familia» en presión informal." },
    { id: "guayacan", nombre: "Guayacán", sub: "Transformación e innovación",
      fuerza: "Un entorno vibrante y creativo que se adapta rápido al mercado y florece en los momentos de alta intensidad.",
      riesgo: "Sin pausas ni procesos claros, los ciclos de alta exigencia se vuelven desgaste: presión constante, ansiedad y agotamiento." },
    { id: "roble", nombre: "Roble andino", sub: "Estructura y raíz profunda",
      fuerza: "Orden, procesos estables y una trayectoria que da seguridad y previsibilidad.",
      riesgo: "El control y la costumbre pueden frenar la agilidad, la empatía entre áreas y la voz de los equipos operativos." }
  ],
  mapa: {
    hitos: { "Expansión y crecimiento": "guayacan", "Superación de una crisis": "palma", "Cambio de liderazgo": "palma",
      "Lanzamiento de un producto o servicio innovador": "guayacan", "Fusión o adquisición clave": "palma",
      "Implementación de una política ambiental": "roble", "Reconocimiento público o premio importante": "roble",
      "Fortalecimiento comercial": "guayacan", "Reestructuración del organigrama": "palma" },
    valores: { "Honestidad": "roble", "Responsabilidad": "roble", "Responsabilidad social": "ceiba", "Calidad y excelencia": "roble",
      "Respeto y diversidad": "ceiba", "Trabajo en equipo": "ceiba", "Innovación": "guayacan", "Compromiso": "palma",
      "Transparencia e integridad": "roble", "Solidaridad": "ceiba", "Profesionalismo": "palma", "Adaptabilidad": "guayacan" },
    recursos: { "Talento y relaciones humanas": "ceiba", "Tecnología avanzada": "guayacan", "Infraestructura física": "roble",
      "Procesos eficientes": "roble", "Presupuesto sólido": "palma", "Red de contactos y aliados": "ceiba", "Gestión empresarial y de liderazgo": "palma" },
    frases: { "«Póngase la camiseta»": "ceiba", "«Todo es para ayer»": "guayacan", "«Siempre se ha hecho así»": "roble",
      "«Aquí se trabaja bajo presión»": "guayacan", "«Somos una familia»": "ceiba", "«Innovar o morir»": "guayacan",
      "«El que manda, manda, aunque mande mal»": "palma", "«Árbol que nace torcido nunca endereza»": "roble",
      "«Todo se puede lograr»": "palma", "«Solo basta con soñarlo para poder crearlo»": "guayacan", "«Nada es imposible»": "palma",
      "«Aquí trabajamos como un verdadero equipo»": "ceiba", "«El cliente siempre tiene la razón»": "roble" },
    rituales: { "Reuniones semanales de coordinación": "roble", "Celebración de metas cumplidas": "palma",
      "Aprendizaje y capacitación continua": "guayacan", "Retroalimentación constructiva": "roble",
      "Actividades de integración": "ceiba", "Programas de bienestar perfilados": "ceiba" },
    habitos: { "Chismes o rumores": "ceiba", "Impuntualidad crónica": "guayacan", "Falta de empatía entre áreas": "roble",
      "Procesos obsoletos o desorganización": "guayacan", "Comunicación agresiva o pasivo-agresiva": "palma",
      "Resistencia al cambio": "roble", "Falta de comunicación interna": "palma", "Liderazgos autoritarios": "palma" },
    control: { "Evaluación de desempeño formal": "roble", "Seguimiento diario de tareas": "guayacan", "Retroalimentación 360°": "ceiba",
      "Vigilancia estricta (cámaras, reportes)": "roble", "Sanciones disciplinarias": "palma", "Despidos continuos y poco justificados": "palma" }
  },
  // Lectura del animal más elegido. La pregunta es de autopercepción: así se ve cada persona dentro del árbol.
  animales: {
    "Águila · miro lejos y marco el rumbo": "Muchas personas se ven mirando lejos y marcando el rumbo. Hay visión; vale la pena preguntar si esa visión baja hasta el día a día.",
    "Búho · observo, analizo y decido con calma": "El grupo se ve observando y analizando antes de actuar. Aporta criterio, aunque puede costarle moverse rápido.",
    "Colibrí · llevo energía e ideas de un lado a otro": "El grupo se ve en movimiento constante, llevando ideas entre áreas. Hay energía; el riesgo es el desgaste de no detenerse nunca.",
    "Tucán · comunico, conecto y animo": "El grupo se ve como quien conecta y anima. Hay una fuerza comunicativa que puede aprovecharse para cerrar brechas entre áreas.",
    "Guacamaya · soy expresivo y trabajo mejor en grupo": "El grupo se reconoce expresivo y colectivo. Necesita espacios donde su voz se escuche; sin ellos, la energía se dispersa.",
    "Carpintero · persisto hasta que el trabajo queda hecho": "El grupo se ve persistente y metódico. Sostiene la calidad; conviene mirar si esa insistencia se reconoce o se da por sentada.",
    "Ardilla · planifico y guardo recursos": "El grupo se ve administrando con prudencia el tiempo y los recursos. Hay orden, aunque puede aparecer la sensación de escasez.",
    "Abeja · trabajo con disciplina para el colectivo": "El grupo se ve disciplinado y al servicio del colectivo. La estructura da seguridad; el reto es que no apague la iniciativa propia.",
    "Hormiga · sostengo el día a día sin hacer ruido": "El grupo se ve sosteniendo la operación en silencio. Es el soporte del árbol, y puede sentir que su esfuerzo no se ve.",
    "Mono · soy ágil y encuentro salidas creativas": "El grupo se ve ágil y recursivo. Hay creatividad para resolver; vale la pena mirar si nace del juego o de tener que improvisar siempre.",
    "Perezoso · voy a mi ritmo y cuido mi energía": "El grupo se ve cuidando su energía y su ritmo. Puede ser una sana defensa frente a la presión, o una señal de cansancio acumulado.",
    "Camaleón · me adapto rápido a los cambios": "El grupo se ve adaptándose a todo. Es una fortaleza, y también una señal de que el entorno cambia más de lo que el equipo puede asimilar.",
    "Oso · protejo a los míos y doy la cara": "El grupo se ve protegiendo a los suyos. Hay lealtad y cuidado; el riesgo es cerrarse en subgrupos que se defienden entre sí.",
    "Mariposa · estoy en un momento de cambio": "Muchas personas se sienten en transformación. Es un momento fértil para acompañar procesos de desarrollo, o una señal de incertidumbre.",
    "Araña · tejo redes y sé cómo funciona todo": "El grupo se ve como quien conecta y conoce los hilos de la organización. Ese conocimiento informal es valioso y conviene hacerlo visible.",
    "Zorro · resuelvo con astucia e ingenio": "El grupo se ve resolviendo con ingenio y lectura rápida. Vale la pena mirar si esa astucia nace de la confianza o de la necesidad de protegerse."
  },
  // Lectura del color más elegido (psicología del color aplicada al trabajo).
  colores: {
    "Rojo": "Predomina la energía y la necesidad de autonomía. El equipo quiere acción y margen para decidir; la rutina rígida lo apaga.",
    "Naranja": "Predomina el entusiasmo y el contacto humano. El equipo se nutre de lo emocional y lo sensorial; los espacios fríos lo desconectan.",
    "Amarillo": "Predomina la curiosidad y lo racional. El equipo pide retos que le estimulen la mente y explicaciones claras del porqué.",
    "Verde": "Predomina la búsqueda de equilibrio y calma. El equipo necesita estabilidad y espacio propio; el ruido constante lo desgasta.",
    "Azul": "Predomina la necesidad de comunicar. El equipo quiere expresarse y sentirse escuchado; el silencio institucional lo frustra.",
    "Índigo": "Predomina la intuición y la observación. El equipo percibe más de lo que dice; conviene abrir espacios seguros para que hable.",
    "Violeta": "Predomina la creatividad. El equipo se mueve por ideas nuevas y puede dispersarse sin estructura que las aterrice.",
    "Rosa": "Predomina la calidez y el optimismo. El equipo ve lo mejor de las personas; cuidarlo es evitar que la amabilidad tape las conversaciones difíciles.",
    "Dorado": "Predomina el deseo de guiar y lograr. El equipo valora enseñar y alcanzar metas, y necesita que ese logro se reconozca."
  }
};
