/* CONTENIDO DE MISIÓN HORIZONTE
   Todo lo que lee el participante está aquí. Se puede cambiar el texto entre comillas sin tocar el juego.
   En los dilemas, tipo puede ser: "bien" (decisión responsable), "medio" (tibia) o "atajo" (rápida, pero se cobra después). */
window.CONTENIDO = {
  celulas: [
    { id: "comercial", n: "Comercial", c: "#a9ce42" },
    { id: "creatividad", n: "Creatividad", c: "#5ac3cf" },
    { id: "planeacion", n: "Planeación", c: "#4fa6af" },
    { id: "produccion", n: "Producción", c: "#cb95ad" },
    { id: "financiera", n: "Financiera", c: "#f58b4c" },
    { id: "gestion", n: "Gestión Humana", c: "#b4bcc1" }
  ],
  dias: ["Grupo 1", "Grupo 2", "Grupo 3", "Grupo 4", "Grupo 5"],

  piezas: {
    colaboracion: { n: "Espíritu de colaboración", g: "talento", lema: "De trabajar juntos a cocrear", def: "Trabajar con otras personas para lograr un objetivo común o un beneficio mutuo.", regla: "Colaborar empieza antes de la urgencia: pide ayuda cuando todavía hay tiempo.", reto: "Pide ayuda en una tarea antes de que se vuelva urgente." },
    logro: { n: "Inspiración al logro", g: "talento", lema: "Excelencia con propósito", def: "El impulso de alcanzar metas y sobresalir, generando valor para todos.", regla: "Estar ocupado no es lograr. Primero lo que genera valor.", reto: "Escribe la única entrega que haría valiosa tu semana." },
    sostenible: { n: "Visión sostenible", g: "talento", lema: "Decisiones hoy pensando en el mañana", def: "Atender las necesidades de hoy sin quitarles oportunidades a quienes vienen después.", regla: "Toda decisión tiene un segundo momento: pregúntate qué pasa después del evento.", reto: "Encuentra un material del último montaje que pueda tener una segunda vida." },
    adaptabilidad: { n: "Adaptabilidad", g: "talento", lema: "Responder sin paralizarse", def: "Ajustarse a los cambios e imprevistos y responder de manera efectiva.", regla: "Adaptarse no es aceptar todo: es cuidar lo esencial y mover lo demás.", reto: "Ante el próximo cambio, respira tres veces y propone dos salidas." },
    etica: { n: "Ética profesional", g: "talento", lema: "Integridad y confianza en la acción", def: "Los valores y normas que guían lo que hacemos y sostienen la confianza.", regla: "Un error contado a tiempo cuesta menos que un error descubierto.", reto: "Cuenta hoy un error pequeño que nadie ha visto." },
    servicio: { n: "Pasión por el servicio", g: "talento", lema: "Poner a las personas en el centro", def: "Servir con entusiasmo y dejar una huella positiva en el cliente interno y externo.", regla: "Detrás de cada queja hay una necesidad. Encuéntrala antes de responder.", reto: "Vuelve a quien atendiste ayer y pregúntale si quedó resuelto." },
    aprendizaje: { n: "Apertura al aprendizaje", g: "talento", lema: "Aprender en el flujo del trabajo", def: "El deseo de conocer, de reconocerse y de encontrar oportunidades para aprender en el entorno.", regla: "No hace falta un aula: hace falta una pregunta y alguien que la responda.", reto: "Pídele a alguien de otra célula que te enseñe algo en diez minutos." },
    fronteras: { n: "Mentalidad sin fronteras", g: "talento", lema: "Romper techos mentales", def: "Un enfoque que supera las restricciones que nos ponemos nosotros mismos.", regla: "Distingue el límite real del límite aprendido.", reto: "Cambia un «no se puede» por «¿qué tendría que pasar para lograrlo?»." },
    comunicacion: { n: "Comunicación asertiva", g: "capacidad", lema: "Decirlo claro, decirlo bien", def: "Expresar ideas y necesidades de forma directa, tranquila y honesta, sin herir a los demás.", regla: "Ni callar ni atacar: di qué pasa, qué necesitas y para cuándo.", reto: "Cierra tu próxima reunión diciendo quién hace qué y para cuándo." },
    detalle: { n: "Atención al detalle", g: "capacidad", lema: "Donde se nota la agencia", def: "Procesar la información de manera precisa, minuciosa y constante.", regla: "Cuatro ojos ven más que dos, sobre todo antes de imprimir.", reto: "Revisa tu próxima entrega de atrás hacia adelante." },
    tiempo: { n: "Organización y gestión del tiempo", g: "capacidad", lema: "Tiempo para crear y para descansar", def: "Planear y controlar el tiempo para priorizar, cumplir y también descansar.", regla: "Si todo es urgente, nadie eligió. Prioriza en voz alta.", reto: "Bloquea en tu agenda una hora sin mensajes." },
    planeacion: { n: "Planeación y proyección", g: "capacidad", lema: "Ver el evento antes de que exista", def: "Fijar metas, definir los pasos y su orden, y prevenir los problemas.", regla: "Un plan sin plan B es un deseo.", reto: "Elige un proyecto y escribe su mayor riesgo y su plan B." },
    delegar: { n: "Delegar y empoderar", g: "capacidad", lema: "Soltar el control, sostener al equipo", def: "Asignar tareas y transferir poder para que la otra persona decida por sí misma.", regla: "Delegar es entregar el resultado, el límite y la confianza.", reto: "Entrega una decisión, no solo una tarea." },
    autodesarrollo: { n: "Autodesarrollo", g: "capacidad", lema: "El motor individual", def: "Crecer de forma autónoma, con metas claras, responsabilidad y actitud proactiva.", regla: "Tu crecimiento necesita una fecha, no solo una intención.", reto: "Anota tres fortalezas tuyas y pídele a un colega que agregue una." }
  },

  /* Los ocho niveles del juego */
  semanas: [
    { juego: "laberinto", t: "Del brief al evento", p: ["etica", "sostenible"], q: ["¿En qué proyecto reciente tuvimos un atajo así de cerca?", "¿Qué nos habría ayudado a decirlo a tiempo?"] },
    { juego: "laberinto", t: "Cambio de planos", p: ["adaptabilidad", "fronteras"], q: ["¿Qué «no se puede» repetimos en nuestra célula?", "¿Qué cuidamos siempre, aunque todo cambie?"] },
    { juego: "colorear", t: "El escenario", p: ["logro", "aprendizaje"], q: ["¿Qué logro de otra célula no hemos reconocido?", "¿A quién le aprendiste algo este mes?"] },
    { juego: "colorear", t: "El stand", p: ["colaboracion", "servicio"], q: ["¿Qué célula nos salvó un proyecto y cómo lo hizo?", "¿Qué necesita de nosotros la célula que sigue en el proceso?"] },
    { juego: "rompecabezas", t: "La palabra justa", p: ["comunicacion", "delegar"], q: ["¿Qué frase de hoy usarías esta semana?", "¿Qué decisión podrías soltar?"] },
    { juego: "rompecabezas", t: "El evento antes del evento", p: ["planeacion", "tiempo"], q: ["¿Qué riesgo se nos repite en los montajes?", "¿Qué dejaríamos de hacer para tener una hora de foco?"] },
    { juego: "rompecabezas", t: "Donde se nota la agencia", p: ["detalle", "autodesarrollo"], q: ["¿Qué error pequeño nos ha costado grande?", "¿Qué quieres aprender primero?"] },
    { juego: "cierre", t: "La Gran Célula", p: [], q: ["Antes pensaba que mi célula…", "Ahora pienso que mi célula…"] }
  ],

  /* LABERINTO. Nivel 1: un caso distinto por grupo. Nivel 2: un caso por pieza, igual para los cinco grupos. */
  dilemas: {
    etica: [
      { t: "El logo cambiado", x: "Ya se imprimió el fondo del stand y notas que el logo del cliente es la versión anterior. Nadie más lo ha visto. El montaje es mañana.", op: [
        { tipo: "atajo", t: "Montarlo así. Con la iluminación casi no se nota.", c: "El montaje avanza y nadie pregunta nada. Por ahora." },
        { tipo: "bien", t: "Avisar hoy al cliente y a Producción, con una opción de reimpresión.", c: "Fue una llamada incómoda de cinco minutos. El cliente agradeció tener margen para decidir." },
        { tipo: "medio", t: "Comentarlo con un compañero y esperar a ver qué pasa.", c: "Ahora lo saben dos personas, y ninguna lo ha resuelto." } ], cobro: "En la inauguración, la directora de marca vio el logo viejo en la primera foto." },
      { t: "El regalo del proveedor", x: "Un proveedor de carpintería te ofrece un bono personal si lo recomiendas para el próximo congreso. Su precio es bueno y trabaja bien.", op: [
        { tipo: "medio", t: "Rechazar el bono sin comentarlo con nadie.", c: "Actuaste bien, pero el proveedor puede ofrecérselo a otra persona." },
        { tipo: "atajo", t: "Aceptarlo. Igual es la mejor opción para el proyecto.", c: "La orden sale rápido y todos quedan contentos." },
        { tipo: "bien", t: "Rechazarlo, informarlo y pedir que compita con su cotización.", c: "El proveedor compite en igualdad de condiciones y la decisión queda limpia." } ], cobro: "Otro proveedor preguntó cómo se había elegido al ganador. No hubo una respuesta clara." },
      { t: "La cuenta de más", x: "Al cerrar el proyecto ves que se le cobró al cliente un transporte que no se usó. El cliente ya pagó y no se ha dado cuenta.", op: [
        { tipo: "bien", t: "Avisar a Financiera para corregir y contarle al cliente.", c: "Se emitió la corrección. El cliente respondió con el brief de su próximo evento." },
        { tipo: "atajo", t: "Dejarlo como compensación por los cambios que pidió.", c: "El margen del proyecto mejora en el informe." },
        { tipo: "medio", t: "Anotarlo para tenerlo en cuenta en la próxima cotización.", c: "La nota quedó en un cuaderno. El cobro sigue ahí." } ], cobro: "La auditoría del cliente encontró el transporte y pidió revisar los últimos tres proyectos." },
      { t: "La idea prestada", x: "En la mesa creativa presentas un concepto y todos te felicitan. La idea original fue de una practicante que no está en la reunión.", op: [
        { tipo: "atajo", t: "Agradecer y seguir. Lo importante es que la idea ganó.", c: "La presentación fluye y el concepto se aprueba." },
        { tipo: "medio", t: "Decir que «fue del equipo», sin más detalle.", c: "Suena bien, pero ella nunca sabrá que su idea ganó." },
        { tipo: "bien", t: "Nombrarla ahí mismo y proponer que ella la desarrolle.", c: "Ella se suma al proyecto y llega con dos ideas más." } ], cobro: "La practicante vio la presentación publicada. Desde entonces no volvió a proponer." },
      { t: "La firma que falta", x: "Falta la firma de una revisión de seguridad para abrir la tarima. La persona responsable llega en una hora y el cliente presiona.", op: [
        { tipo: "medio", t: "Abrir solo la mitad mientras llega.", c: "Se calma el cliente, pero nadie ha revisado esa mitad." },
        { tipo: "bien", t: "Mantenerla cerrada, explicar por qué y ofrecer un plan para esa hora.", c: "El cliente adelanta su recorrido por el stand. La tarima abre segura." },
        { tipo: "atajo", t: "Firmar por ella. Siempre queda bien.", c: "La tarima abre a tiempo y el cliente sonríe." } ], cobro: "Una baranda estaba floja. No hubo heridos, pero la firma no era de quien decía ser." }
    ],
    sostenible: [
      { t: "¿Y después del congreso?", x: "El diseño usa 40 paneles que se desecharán al terminar. Hay un sistema modular que toma dos días más de preparación.", op: [
        { tipo: "bien", t: "Proponer el modular y mostrar cuánto se reutiliza en tres eventos.", c: "El cliente reserva el mismo sistema para sus dos eventos siguientes." },
        { tipo: "atajo", t: "Usar los desechables. El cliente no preguntó por eso.", c: "El montaje se adelanta dos días." },
        { tipo: "medio", t: "Usar los desechables y reciclar lo que se pueda.", c: "Algo se salva, pero la mayor parte del material ya no sirve." } ], cobro: "Dos años después, la bodega cobra por almacenar y desechar los paneles que nadie quiso." },
      { t: "La tercera noche", x: "El equipo lleva dos noches de montaje. Falta poco y alguien propone una tercera jornada para entregar antes.", op: [
        { tipo: "medio", t: "Preguntar quién se anima a quedarse.", c: "Se quedan los de siempre. Los de siempre también se cansan." },
        { tipo: "atajo", t: "Hacerla. Ya casi terminamos.", c: "La entrega queda lista medio día antes." },
        { tipo: "bien", t: "Dividir turnos y acordar con el cliente la entrega por zonas.", c: "Cada zona se entrega completa y el equipo llega entero al evento." } ], cobro: "Al mes siguiente, dos personas clave pidieron cambio. Con ellas se fue la experiencia." },
      { t: "Pintura de sobra", x: "Quedaron seis galones de pintura y retazos de madera. El camión ya está lleno y el sitio se entrega en una hora.", op: [
        { tipo: "atajo", t: "Dejarlos con la basura del recinto.", c: "El sitio se entrega a tiempo y limpio." },
        { tipo: "bien", t: "Coordinar un segundo viaje y llevarlos al centro de acopio.", c: "La pintura sirvió para el siguiente montaje y la madera para una donación." },
        { tipo: "medio", t: "Guardar la pintura y botar la madera.", c: "Se salva una parte. Nadie registró qué quedó ni dónde." } ], cobro: "El recinto envió el reporte de residuos mal dispuestos, con el nombre de la agencia." },
      { t: "El cliente grande", x: "Un cliente ofrece un contrato enorme si le dedicamos todo el equipo durante cuatro meses. Hay seis clientes pequeños en curso.", op: [
        { tipo: "medio", t: "Aceptar y atender a los pequeños cuando se pueda.", c: "Todos reciben algo. Ninguno recibe lo prometido." },
        { tipo: "bien", t: "Proponer un equipo dedicado y cuidar a los clientes actuales.", c: "El contrato arranca por fases y los seis clientes siguen con nosotros." },
        { tipo: "atajo", t: "Aceptar y pausar a los pequeños.", c: "El mes cierra con la mejor cifra del año." } ], cobro: "El contrato grande terminó. Cuatro de los seis clientes ya tenían otra agencia." },
      { t: "Lo barato", x: "Un material importado cuesta 20 % menos que el local, pero no se puede reparar ni reutilizar.", op: [
        { tipo: "bien", t: "Comparar el costo por uso, no solo el precio de compra.", c: "El material local resulta más económico desde el segundo evento." },
        { tipo: "medio", t: "Comprar la mitad de cada uno.", c: "Se ven distintos y toca explicar por qué." },
        { tipo: "atajo", t: "Comprar el importado y mejorar el margen.", c: "El presupuesto cierra con holgura." } ], cobro: "En el segundo uso se partieron las uniones. Hubo que comprar todo otra vez." }
    ],
    adaptabilidad: [
      { t: "El recinto cambió el plano", x: "A dos días del evento, el recinto reduce tu espacio un 30 %. El diseño ya está aprobado y en producción.", op: [
        { tipo: "atajo", t: "Montar lo que quepa y explicarlo en el sitio.", c: "Producción no se detiene ni un minuto." },
        { tipo: "bien", t: "Definir qué es intocable, rediseñar el resto y validar dos opciones hoy.", c: "El cliente elige en una hora. Lo esencial de la experiencia se mantiene." },
        { tipo: "medio", t: "Esperar por si el recinto se retracta.", c: "No se retracta. Ahora queda un día." } ], cobro: "La zona de demostración quedó por fuera. Era lo único que el cliente había pedido cuidar." }
    ],
    fronteras: [
      { t: "Presupuesto cero", x: "El cliente quiere una experiencia memorable en la entrada. No hay presupuesto, solo lo que ya tenemos en bodega.", op: [
        { tipo: "medio", t: "Ofrecerlo para el próximo año, con presupuesto.", c: "Es una respuesta honesta, pero nadie abrió la bodega." },
        { tipo: "atajo", t: "Prometer algo increíble y ver después cómo se hace.", c: "El cliente queda feliz y lo anuncia en sus redes." },
        { tipo: "bien", t: "Reunir a tres células frente al inventario y crear con lo que hay.", c: "Unas lámparas viejas y un plotter de sobra se vuelven la foto del evento." } ], cobro: "Llegó el día y la experiencia prometida no existía. El anuncio sí." }
    ]
  },

  /* COLOREAR. ok = conducta observable. no = elogio vago o conducta que no corresponde, con su explicación. */
  conductas: {
    logro: [
      { ok: "Entregó el informe un día antes para que Compras alcanzara a revisar.", no: [["Es muy trabajador.", "Es un buen elogio, pero no dice qué hizo."], ["Se quedó hasta tarde todos los días.", "Eso cuenta horas. ¿Qué logró con ellas?"]] },
      { ok: "Definió la meta de la semana con su equipo y el viernes mostró el resultado.", no: [["Siempre le pone toda la actitud.", "¿Cómo se vio esa actitud? Falta el hecho."], ["Hizo mil cosas a la vez.", "Estar ocupado no es lo mismo que generar valor."]] },
      { ok: "Reconoció en público el aporte de un compañero al cerrar el proyecto.", no: [["Es el mejor de la célula.", "Compara personas, no describe una conducta."], ["Le importa ganar.", "Es una suposición sobre lo que siente."]] }
    ],
    aprendizaje: [
      { ok: "Pidió a Producción que le explicara cómo se calcula el despiece.", no: [["Es muy inteligente.", "Habla de cómo es, no de lo que hizo."], ["Ya se las sabe todas.", "Es lo contrario de estar abierto a aprender."]] },
      { ok: "Contó qué le salió mal en el montaje y qué cambió para el siguiente.", no: [["Nunca se equivoca.", "Quien nunca se equivoca no puede contar qué aprendió."], ["Tiene muchos cursos.", "Suma certificados. ¿Qué aplicó de ellos?"]] },
      { ok: "Probó la herramienta nueva y enseñó dos trucos al equipo.", no: [["Le gusta la tecnología.", "Es un gusto, no una acción."], ["Es curioso.", "¿Qué hizo con esa curiosidad?"]] }
    ],
    colaboracion: [
      { ok: "Pidió ayuda con el plano tres días antes de la entrega.", no: [["Es muy buena gente.", "Cae bien, pero ¿qué hizo por el objetivo común?"], ["Resolvió todo sin molestar a nadie.", "Trabajar en silencio no es colaborar."]] },
      { ok: "Prestó a un auxiliar cuando otra célula estaba atrasada.", no: [["Siempre está disponible.", "Suena bien. ¿En qué momento se notó?"], ["Le dijo a la otra célula que debía organizarse mejor.", "Dio una opinión. La célula siguió atrasada."]] },
      { ok: "Preguntó «¿cómo te sirve recibir este archivo?» antes de enviarlo.", no: [["Trabaja muy bien en equipo.", "Es la conclusión. Falta el hecho que la demuestra."], ["Envió el archivo de primeras.", "Fue rápido, pero ¿le sirvió a quien lo recibió?"]] }
    ],
    servicio: [
      { ok: "Llamó al cliente al día siguiente para saber si todo quedó resuelto.", no: [["Es muy amable.", "La amabilidad se nota en algo concreto. ¿En qué?"], ["Le dijo que sí a todo.", "Decir sí a todo no siempre resuelve la necesidad."]] },
      { ok: "Escuchó la queja completa antes de ofrecer una solución.", no: [["Tiene paciencia.", "¿Cómo se vio esa paciencia?"], ["Explicó que no era culpa de su célula.", "Se defendió. La persona sigue con su problema."]] },
      { ok: "Notó que faltaba agua en el montaje y la llevó sin que se la pidieran.", no: [["Le nace servir.", "Es una idea sobre la persona. ¿Qué hizo?"], ["Avisó que alguien debía llevar agua.", "Vio la necesidad, pero la dejó en manos de otro."]] }
    ]
  },

  /* ROMPECABEZAS. Tres fragmentos por pieza y tres piezas con error. */
  fragmentos: {
    4: { casos: [
      { cel: 0, p: 0, n: "El cliente pide un cambio para hoy y el plano ya está aprobado. ¿Qué le dice Comercial?", ok: "«Puedo incluirlo el jueves o mantener la fecha sin el cambio. ¿Cuál prefieres?»" },
      { cel: 1, p: 0, n: "A Creatividad le llegó un brief sin medidas. ¿Cómo las pide?", ok: "«Necesito las medidas antes de las 3 para entregar mañana. ¿Me las envías?»" },
      { cel: 5, p: 0, n: "Alguien interrumpe en cada reunión. ¿Cómo lo conversa Gestión Humana?", ok: "«Cuando me interrumpes pierdo la idea. Te pido dejarme terminar.»" },
      { cel: 3, p: 1, n: "Una persona nueva asume el montaje de un módulo en Producción. ¿Cómo se lo entregas?", ok: "«El módulo queda en tus manos: firme y listo a las 5. Tú decides el orden.»" },
      { cel: 2, p: 1, n: "Una analista de Planeación ya hace bien los reportes, pero su líder los reescribe. ¿Qué cambia?", ok: "«Envíalos directo. Búscame solo si cambia la fecha o el costo.»" },
      { cel: 4, p: 1, n: "Financiera quiere que otra persona negocie con el proveedor. ¿Cómo delega?", ok: "«Negocia hasta este tope y cuéntame al final qué acordaste.»" } ],
      trampas: [["«Tranquilo, yo miro cómo lo resuelvo.»", "Suena amable, pero calla la necesidad. Mañana será un problema mayor."], ["«Hazlo tú, pero consúltame cada paso.»", "Entrega la tarea y se queda con el poder. Eso no es empoderar."], ["«Otra vez lo mismo con ustedes.»", "Descarga la molestia y no pide nada concreto."]] },
    5: { casos: [
      { cel: 2, p: 0, n: "Evento al aire libre en abril. ¿Qué deja listo Planeación?", ok: "Carpa reservada y una hora límite para decidir si se usa." },
      { cel: 3, p: 0, n: "El cargue sale el viernes a las 6 a. m. ¿Cómo lo prepara Producción?", ok: "Lista de chequeo firmada el jueves, con proveedor e interno." },
      { cel: 0, p: 0, n: "El cliente todavía no aprueba y la fecha no se mueve. ¿Qué acuerda Comercial?", ok: "Fecha límite de aprobación y qué se pierde si se pasa." },
      { cel: 1, p: 1, n: "Creatividad tiene tres propuestas para el mismo día. ¿Por dónde empieza?", ok: "Las ordena por fecha e impacto, y renegocia una." },
      { cel: 4, p: 1, n: "En Financiera entran mensajes todo el día y el postcosteo no avanza. ¿Qué hace?", ok: "Bloquea una hora sin mensajes y avisa cuándo responde." },
      { cel: 5, p: 1, n: "El equipo termina un montaje a la madrugada. ¿Qué organiza Gestión Humana?", ok: "Descanso programado antes de la siguiente jornada." } ],
      trampas: [["Confiar en que todo salga como la vez pasada.", "La vez pasada no llovió. Un plan sin plan B es un deseo."], ["Hacer todo al tiempo para que nadie espere.", "Todo avanza un poco y nada se termina."], ["Resolverlo el mismo día, según lo que pase.", "El mismo día todo cuesta más y hay menos opciones."]] },
    6: { casos: [
      { cel: 1, p: 0, n: "El arte está listo para impresión. ¿Qué hace Creatividad antes de enviarlo?", ok: "Otra persona revisa logo, medidas y textos contra el brief." },
      { cel: 4, p: 0, n: "La cotización tiene 60 líneas. ¿Cómo la revisa Financiera?", ok: "Compara cantidades y unidades con el plano, línea por línea." },
      { cel: 3, p: 0, n: "Por segunda vez llegó una pieza con el corte equivocado. ¿Qué hace Producción?", ok: "Registra la causa y ajusta la lista de chequeo." },
      { cel: 0, p: 1, n: "Un ejecutivo Comercial quiere presentar en inglés. ¿Cuál es su primer paso?", ok: "Fija una fecha para presentar y practica dos veces por semana." },
      { cel: 2, p: 1, n: "Una coordinadora de Planeación quiere liderar un proyecto. ¿Qué hace?", ok: "Pide retroalimentación concreta y acuerda una meta con su líder." },
      { cel: 5, p: 1, n: "Alguien no sabe en qué es fuerte. ¿Qué le propone Gestión Humana?", ok: "Escribir tres fortalezas y pedirle una más a un colega." } ],
      trampas: [["Darle una mirada rápida: ya lo hemos hecho muchas veces.", "La confianza es el lugar favorito de los errores pequeños."], ["Esperar a que la empresa abra un curso.", "El motor es individual. El curso puede ayudar, pero no arranca por ti."], ["Buscar quién tuvo la culpa y seguir.", "Encontraste a la persona, no la causa. Va a volver a pasar."]] }
  },

  mensajes: ["Hablen antes de decidir. Nos sirvió.", "Ojo con lo que parece más rápido.", "Escuchen a quien menos ha hablado.", "Cuiden los tres medidores, no uno solo.", "Pregunten qué pasa después."]
};

/* ¿QUIÉN ES QUIÉN? x, y y r ubican cada cajón sobre la ilustración (img/celula.webp). */
CONTENIDO.rostros = [
  { id: "alejandro", n: "Alejandro Guevara", rol: "CEO & Founder", sub: "Comercial y Creatividad", x: 415, y: 424, r: 132, ly: 218, pista: "Dirige las células que venden y las que imaginan.", para: "Dirige Comercial y Creatividad." },
  { id: "andres", n: "Andrés Jiménez", rol: "CEO & Founder", sub: "Planeación y Producción", x: 2161, y: 428, r: 132, ly: 218, pista: "Dirige las células que planean y las que construyen.", para: "Dirige Planeación y Producción." },
  { id: "giomar", n: "Giomar Uribe", rol: "Chief Operating Officer", x: 1287, y: 302, r: 98, lados: true, pista: "Conecta la operación con Financiera y Gestión Humana.", para: "Dirige Financiera y Gestión Humana + SST." },
  { id: "cristian", n: "Cristian Duarte", rol: "Líder de Gestión Humana", x: 513, y: 815, r: 99, ly: 944, pista: "Su célula cuida el ingreso, el bienestar y la seguridad de las personas.", para: "Su célula acompaña ingreso, bienestar, formación y seguridad." },
  { id: "maria", n: "María Gutiérrez", rol: "Líder Financiera", x: 792, y: 650, r: 71, ly: 746, pista: "Su célula sabe cuánto cuesta realmente cada proyecto.", para: "Su célula cuida costos, compras, tesorería y postcosteo." },
  { id: "sandra", n: "Sandra Parada", rol: "Contabilidad", x: 1000, y: 596, r: 76, ly: 702, pista: "Las facturas del proyecto pasan por aquí.", para: "Hace parte de Financiera." },
  { id: "veronica", n: "Verónica Peña", rol: "Líder de MICE", x: 1180, y: 498, r: 74, ly: 602, pista: "Reuniones, incentivos, congresos y ferias son su mundo, dentro de Financiera.", para: "Hace parte de Financiera." },
  { id: "giovanny", n: "Giovanny Blanco", rol: "Líder de Planeación y Eventos", x: 1690, y: 610, r: 92, ly: 732, pista: "Su célula ve el evento antes de que exista.", para: "Su célula convierte el brief en un plan de evento." },
  { id: "david", n: "David Higuera", rol: "Líder Comercial", x: 897, y: 991, r: 99, ly: 1119, pista: "Su célula abre la puerta y cuida la relación con el cliente.", para: "Su célula levanta el brief y cuida la relación con el cliente." },
  { id: "ronald", n: "Ronald Hernández", rol: "Líder de Producción", x: 1708, y: 991, r: 99, ly: 1119, pista: "Su célula construye lo que los demás imaginan.", para: "Su célula fabrica, transporta y monta." },
  { id: "mauricio", n: "Mauricio Castañeda", rol: "Líder de Creatividad", x: 1287, y: 1186, r: 100, ly: 1316, pista: "Su célula transforma el brief en un concepto.", para: "Su célula convierte el brief en concepto, arte y diseño." }
];

/* DIAGNÓSTICO. En saber, la primera opción es la correcta (el juego las mezcla).
   En hacer, las opciones van en orden de nivel: 1, 2, 3 y 4. */
CONTENIDO.diagnostico = {
  temas: { empresa: "La empresa", btl: "BTL y agencia", venta: "Venta consultiva" },
  saber: [
    { t: "empresa", q: "¿En qué año nació Evoforma?", o: ["2005", "1998", "2012", "2018"] },
    { t: "empresa", q: "¿Qué hace Evoforma?", o: ["Crea congresos, eventos, stands y experiencias de marca.", "Alquila mobiliario y personal para eventos de terceros.", "Compra espacios en radio, prensa y televisión.", "Fabrica muebles para oficinas y almacenes."] },
    { t: "empresa", q: "¿Qué es la Gran Célula?", o: ["Una estructura circular donde las áreas se complementan.", "El grupo de directivos que aprueba cada proyecto.", "El equipo que atiende las emergencias en montaje.", "El nombre del programa de bienestar de la empresa."] },
    { t: "empresa", q: "¿Cuáles son los valores de la marca?", o: ["Responsabilidad, seguridad, equidad, trabajo en equipo y honestidad.", "Innovación, rapidez, liderazgo, pasión y rentabilidad.", "Creatividad, lealtad, excelencia, humildad y alegría.", "Calidad, puntualidad, economía, orden y disciplina."] },
    { t: "btl", q: "¿Qué distingue al BTL?", o: ["Contacto directo con un público definido, fuera de los medios masivos.", "Anuncios masivos para llegar a la mayor cantidad de gente.", "Publicidad gratuita que hacen los clientes en sus redes.", "Eventos sociales que no buscan un resultado de negocio."] },
    { t: "btl", q: "¿Cuál de estas acciones es BTL?", o: ["Una degustación con registro de datos en un supermercado.", "Un comercial en el horario estelar de televisión.", "Una cuña en una emisora nacional.", "Un aviso de página completa en un periódico."] },
    { t: "btl", q: "¿Qué hace una agencia por su cliente?", o: ["Convierte una necesidad de negocio en una estrategia y la ejecuta.", "Produce exactamente lo que el cliente pide, sin preguntar.", "Consigue el proveedor más barato para cada elemento.", "Diseña piezas gráficas y las entrega para que otro las use."] },
    { t: "venta", q: "¿En qué consiste la venta consultiva?", o: ["En entender el problema del cliente antes de proponer.", "En presentar el portafolio completo en la primera cita.", "En ofrecer un descuento para cerrar rápido.", "En insistir hasta que el cliente acepte la propuesta."] },
    { t: "venta", q: "Un prospecto pide cotizar «una activación bonita». ¿Qué va primero?", o: ["Preguntar qué quiere lograr, con quién y con qué presupuesto.", "Enviar tres opciones con precios distintos para que elija.", "Pedir a Creatividad un boceto que lo sorprenda.", "Enviar la cotización de una activación parecida."] },
    { t: "venta", q: "El cliente dice: «Otro proveedor me cobra menos». ¿Qué responde un consultor?", o: ["Compara qué incluye cada propuesta y qué riesgo cubre.", "Iguala el precio para no perder el negocio.", "Explica que el otro proveedor trabaja mal.", "Agradece y espera a que el cliente vuelva."] }
  ],
  hacer: [
    { id: "brief", n: "Lectura de brief y foco comercial", clave: "¿Qué KPI define si esta activación funcionó o fue un gasto?", q: "Terminó una degustación en un punto de venta. ¿Cómo sabes si funcionó?", o: ["El punto se veía muy bien y siempre hubo gente.", "Se entregaron todas las muestras que había en el plan.", "Las ventas y los contactos llegaron a la meta del brief.", "Se cumplió la meta y sé cuánto costó cada resultado."] },
    { id: "rigor", n: "Rigor operativo y de tiempos", clave: "¿Qué pasa primero y qué depende de qué antes de abrir puertas?", q: "Montas un stand mañana y abre a las 10 a. m. ¿Cómo te organizas?", o: ["Pregunto a alguien con experiencia qué debo hacer.", "Hago una lista de tareas y las voy marcando.", "Planeo hacia atrás desde la apertura, con permisos y transporte.", "Marco qué tarea frena a las demás y le dejo margen y plan B."] },
    { id: "presupuesto", n: "Control de presupuesto y proveedores", clave: "¿Dónde se suelen fugar costos en una activación de punto de venta?", q: "Te entregan el presupuesto de una activación. ¿Qué revisas?", o: ["Que el total no supere lo que aprobó el cliente.", "Que cada proveedor tenga su cotización.", "Que incluya fletes, viáticos, impuestos e imprevistos.", "Todo lo anterior, más el margen real contra lo cotizado."] },
    { id: "temple", n: "Temple bajo presión", clave: "¿Cuál es tu Plan B inmediato si no llega el mobiliario 1 hora antes?", q: "Falta una hora para abrir y no ha llegado el mobiliario. ¿Qué haces?", o: ["Aviso a mi líder y espero instrucciones.", "Llamo al proveedor hasta que me responda.", "Activo un proveedor alterno y reorganizo el espacio.", "Abro con un montaje mínimo ya previsto y ajusto con el cliente."] },
    { id: "reporte", n: "Comunicación y reporte", clave: "¿Qué debe llevar un reporte de cierre para que el cliente apruebe factura?", q: "¿Qué envías al cliente para cerrar la actividad?", o: ["Un mensaje de agradecimiento con algunas fotos.", "Las fotos y la lista de lo que se hizo.", "Resultados contra la meta, evidencias y acta firmada.", "Lo anterior, más hallazgos y una propuesta para la próxima."] },
    { id: "celulas", n: "Trabajo entre células", clave: "¿Qué necesitas pedirles a otros equipos antes de comprometer una fecha o un precio?", q: "El cliente pide fecha y precio en plena reunión. ¿Qué haces?", o: ["Le doy una fecha para no quedar mal.", "Le digo que no depende de mí.", "Acuerdo cuándo le respondo y consulto a las otras células.", "Le digo qué debo validar, con quién y qué cambia si mueve el alcance."] }
  ],
  niveles: ["Junior / Asistente", "Ejecutivo / Analista", "Senior / Coordinador", "Líder / Director"],
  escala: ["Requiere acompañamiento", "Ejecuta con supervisión", "Autónomo en operación estándar", "Resuelve crisis y optimiza"],
  areas: {
    "Creatividad": { ev: "Aterrizar conceptos a materiales producibles, tiempos reales y experiencia del usuario en el espacio.", f: "Tienes una gran idea de stand interactivo, pero el cliente recorta el presupuesto a la mitad y el montaje es en 3 días. ¿Qué sacrificas y qué conservas para no matar el concepto?", m: "Describe la mecánica y el look & feel de una activación en un centro comercial para lanzar un café frío. Indica materiales y cómo se ve en 3 segundos desde lejos." },
    "Financiera": { ev: "Flujo de caja, márgenes, retenciones, impuestos y legalización de anticipos.", f: "Un productor pide un anticipo urgente en efectivo para fletes y viáticos un viernes en la tarde, sin factura previa. ¿Cómo proteges el flujo y la contabilidad sin frenar el montaje?", m: "En un evento aparecen horas extra que no se cobraron, un flete duplicado y un impuesto omitido. Explica cómo los detectas al comparar lo cotizado con lo real y qué haces con cada uno." },
    "Producción": { ev: "Tiempos de montaje, proveedores técnicos, permisos, seguridad industrial y contingencias.", f: "Llegas al montaje a las 10:00 p. m., el centro comercial no deja entrar el camión por altura y la marca abre a las 8:00 a. m. ¿Cuál es tu secuencia exacta de decisiones?", m: "Arma la ruta crítica de montaje, operación y desmontaje para una gira de 2 días en puntos de venta, con proveedores clave y plan B por lluvia." },
    "Planeación": { ev: "Lectura del consumidor, insights accionables, selección de plazas y KPI reales.", f: "El cliente pide «hacer ruido en universidades». ¿Cómo transformas ese pedido en un objetivo medible y qué métricas definirías para probar el retorno?", m: "Define el insight, el público y la mecánica para que una app financiera logre descargas reales, no solo instalación y borrado, durante un concierto." },
    "Comercial": { ev: "Prospección B2B, levantamiento de brief, defensa del valor y cierre.", f: "Un prospecto te pide cotizar «una activación bonita» sin darte presupuesto ni objetivos. ¿Qué 5 preguntas le haces antes de poner a trabajar al equipo creativo?", m: "Prepara un pitch de 5 minutos: por qué la agencia es mejor opción que un proveedor barato que solo alquila mobiliario y promotores." },
    "Comercial, cuentas": { ev: "Articulación entre cliente y células, cronogramas, expectativas y manejo de crisis.", f: "El cliente aprueba artes con 24 horas de retraso, pero exige mantener la fecha de lanzamiento. ¿Cómo negocias el impacto en tiempos o costos extra?", m: "Redacta un correo a un cliente molesto porque un promotor llegó tarde a un punto. Explica la solución inmediata y cómo se compensará el tiempo perdido." },
    "Gestión Humana": { ev: "Ingreso, inducción, seguridad en el trabajo y acompañamiento a las personas.", f: "Un viernes a las 5:00 p. m. confirman un montaje en alturas para el sábado. Dos personas nuevas no tienen afiliación a la ARL ni certificado de alturas. ¿Qué haces?", m: "Arma la inducción de la primera semana para un auxiliar de producción: qué aprende, con quién y cómo compruebas que puede ir a un montaje." }
  },
  caso: {
    x: "Una marca de bebidas quiere activar 3 puntos de venta en Bogotá este sábado de 11:00 a. m. a 5:00 p. m., con degustación, un stand liviano y captura de datos para una rifa. Presupuesto tope: $4.500.000 COP. El viernes a las 6:00 p. m. avisan que uno de los centros comerciales exige póliza y carnet de manipulación de alimentos, y no estaban listos.",
    tope: 4500000,
    rubros: ["Personal", "Stand y materiales", "Transporte y fletes", "Permisos y pólizas", "Impuestos", "Imprevistos", "Margen de agencia"],
    p: [["check", "Checklist operativo previo al sábado", "Personal, materiales y permisos."], ["plata", "Distribución del presupuesto", "Reparte los rubros sin pasarte del tope."], ["decide", "Decisión del viernes a las 6:00 p. m.", "¿Cómo salvas el punto o reasignas los recursos?"], ["mide", "Tres indicadores para el final del día", "¿Qué medirías para saber si valió la pena?"]]
  },
  ruta: {
    ideas: ["Fuerte en ideas, débil en números y logística", "Capacitación inmediata en plantillas de cotización, órdenes de compra y tiempos de producción antes de atender un cliente sin apoyo."],
    ejecuta: ["Fuerte en ejecución, débil en visión comercial", "Acompañamiento en las primeras reuniones de brief para entender el «para qué» del cliente."],
    bloqueo: ["Se bloquea ante el imprevisto", "Empezar como apoyo de Producción o cuentas junior, con supervisión directa en montaje."],
    empresa: ["Conoce poco la empresa", "Recorrido por la página del ADN y el juego ¿Quién es quién?"],
    btl: ["Necesita bases de BTL", "Visita a un montaje y conversación con Planeación sobre un caso real."],
    venta: ["Necesita bases de venta consultiva", "Acompañar a Comercial en un levantamiento de brief."]
  }
};

/* CÓMO ESTÁ CONFORMADA. z ubica el foco sobre la ilustración: centro x, centro y, ancho y alto. */
CONTENIDO.recorrido = [
  { n: "El núcleo: el cliente", z: [1289, 835, 200, 180], x: "Todo gira alrededor del cliente. Cada célula hace algo distinto, pero todas trabajan para que su experiencia de marca funcione.", l: "" },
  { n: "Comercial", z: [900, 1010, 270, 260], x: "Abre la puerta. Encuentra oportunidades, levanta el brief, propone y cuida la relación con el cliente.", l: "Le entrega a las demás un brief claro." },
  { n: "Creatividad", z: [1287, 1170, 345, 200], x: "Convierte el brief en un concepto: dirección de arte, diseño gráfico e industrial y arte final.", l: "Le entrega a las demás una idea que se puede construir." },
  { n: "Planeación", z: [1610, 590, 335, 225], x: "Ve el evento antes de que exista. Define el cómo, prevé alertas, coordina la técnica y acompaña el montaje.", l: "Le entrega a las demás una ruta y un plan B." },
  { n: "Producción", z: [1700, 1010, 275, 260], x: "Hace realidad la idea: carpintería, pintura, impresión, transporte y montaje.", l: "Le entrega a las demás lo que el cliente va a ver y tocar." },
  { n: "Financiera", z: [985, 585, 325, 225], x: "Cuida que el proyecto sea viable: costos, compras, almacén, tesorería, contabilidad, MICE y postcosteo.", l: "Le entrega a las demás los recursos y las cuentas claras." },
  { n: "Gestión Humana + SST", z: [545, 800, 185, 430], x: "Cuida a las personas en todo el recorrido: selección, formación, bienestar, convivencia y trabajo seguro.", l: "Le entrega a las demás equipos preparados y protegidos." }
];
