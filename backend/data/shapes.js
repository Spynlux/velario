/**
 * Formas de cera derretida (ceromancia / velomancia).
 *
 * Al consumirse una vela real, la cera fundida se solidifica formando figuras
 * que tradicionalmente se interpretan como mensajes. Cada forma incluye un
 * SVG estilizado y su significado escrito al modo de un experto en velomancia:
 * con tono interpretativo, referencias a la tradición y matices condicionales.
 *
 * Total: 40 formas, repartidas entre cuatro augurios manteniendo el sesgo
 * favorable propio de la tradición:
 *   - muy_favorable: 10
 *   - favorable:     14
 *   - ambiguo:        9
 *   - advertencia:    7
 *
 * Cada SVG está pensado para un viewBox 200x200 y se dibuja con
 * `fill: currentColor` para heredar el color de la vela que lo generó.
 */

const SHAPES = [
  // ─────────────── MUY FAVORABLE (10) ───────────────
  {
    id: "estrella",
    name: "Estrella",
    omen: "muy_favorable",
    meaning:
      "Una de las formas más auspiciosas que la cera puede dejar. La velomancia clásica enseña que la estrella anuncia que la petición ha sido escuchada en planos superiores y se cumplirá con visibilidad y reconocimiento. Si las puntas son cinco, hay protección espiritual añadida; cuantas más puntas, mayor el alcance del favor.",
    svg: `<path d="M100 25 L118 80 L175 80 L128 113 L146 170 L100 135 L54 170 L72 113 L25 80 L82 80 Z"/>`
  },
  {
    id: "llave",
    name: "Llave",
    omen: "muy_favorable",
    meaning:
      "Una de las imágenes más esperanzadoras del arte de la cera. Anuncia que se abre exactamente la puerta que se creía cerrada: una solución llega a un asunto que parecía sin salida. La oportunidad está al alcance — basta con girar la mano. Si la llave aparece junto a un círculo, el cierre y la apertura ocurren al mismo tiempo.",
    svg: `<g><circle cx="60" cy="100" r="32" fill="none" stroke="currentColor" stroke-width="12"/><rect x="92" y="92" width="80" height="16"/><rect x="155" y="108" width="10" height="20"/><rect x="140" y="108" width="10" height="14"/></g>`
  },
  {
    id: "angel",
    name: "Ángel",
    omen: "muy_favorable",
    meaning:
      "Pocas formas ofrecen tanta certeza protectora como esta. Confirma que un guía espiritual o un ser querido ya partido vela activamente por ti, y que la petición ha sido elevada y escuchada. El siguiente paso vendrá acompañado de protección invisible — los lectores expertos suelen recomendar un gesto sencillo de gratitud cuando aparece un ángel en la cera.",
    svg: `<g><circle cx="100" cy="50" r="18"/><path d="M70 75 L130 75 L150 150 L50 150 Z"/><path d="M50 90 Q15 85 15 115 Q40 110 60 105 Z"/><path d="M150 90 Q185 85 185 115 Q160 110 140 105 Z"/><circle cx="100" cy="35" r="22" fill="none" stroke="currentColor" stroke-width="3"/></g>`
  },
  {
    id: "moneda",
    name: "Moneda",
    omen: "muy_favorable",
    meaning:
      "Anuncia movimiento de dinero a tu favor: un ingreso inesperado, un pago retrasado que finalmente entra, una oportunidad económica que estaba ahí pero no habías visto. Si la moneda aparece gruesa o acompañada de otras, la cantidad será considerable. La velomancia recomienda no contarlo a nadie hasta que esté en mano.",
    svg: `<g><circle cx="100" cy="100" r="65" fill="none" stroke="currentColor" stroke-width="10"/><text x="100" y="125" font-family="serif" font-size="80" font-weight="bold" text-anchor="middle">€</text></g>`
  },
  {
    id: "sol",
    name: "Sol",
    omen: "muy_favorable",
    meaning:
      "En la ceromancia mediterránea es la forma más luminosa de todas. Anuncia plenitud, claridad y un éxito visible para los demás, no sólo subjetivo. Si la petición era difusa, el sol indica que pronto se aclarará por sí sola; si era concreta, llega con fuerza y reconocimiento público.",
    svg: `<g><circle cx="100" cy="100" r="32"/><g stroke="currentColor" stroke-width="9" stroke-linecap="round" fill="none"><line x1="100" y1="22" x2="100" y2="50"/><line x1="100" y1="150" x2="100" y2="178"/><line x1="22" y1="100" x2="50" y2="100"/><line x1="150" y1="100" x2="178" y2="100"/><line x1="45" y1="45" x2="65" y2="65"/><line x1="135" y1="135" x2="155" y2="155"/><line x1="155" y1="45" x2="135" y2="65"/><line x1="45" y1="155" x2="65" y2="135"/></g></g>`
  },
  {
    id: "corona",
    name: "Corona",
    omen: "muy_favorable",
    meaning:
      "Forma reservada a las victorias mayores. Indica que el consultante saldrá triunfante de una situación competitiva o de una prueba donde se juega su lugar — un cargo, un juicio, una rivalidad amorosa. Conlleva responsabilidad: la corona no se regala, se asume tras vencer.",
    svg: `<g><path d="M30 145 L45 75 L75 105 L100 55 L125 105 L155 75 L170 145 Z"/><circle cx="45" cy="75" r="6"/><circle cx="100" cy="55" r="6"/><circle cx="155" cy="75" r="6"/><rect x="30" y="148" width="140" height="22"/></g>`
  },
  {
    id: "anillo",
    name: "Anillo",
    omen: "muy_favorable",
    meaning:
      "Tradicionalmente leído como compromiso o pacto sagrado. Si la consulta era amorosa, anuncia unión formal o renovación profunda del vínculo; si era laboral o de negocios, un acuerdo serio se cierra. El anillo nunca aparece para asuntos pasajeros: marca compromisos que dejarán huella en la biografía del consultante.",
    svg: `<g><circle cx="100" cy="115" r="42" fill="none" stroke="currentColor" stroke-width="14"/><path d="M85 60 L100 30 L115 60 L100 75 Z"/></g>`
  },
  {
    id: "mariposa",
    name: "Mariposa",
    omen: "muy_favorable",
    meaning:
      "Símbolo del renacer completo. Aparece tras periodos de oscuridad o encierro y anuncia que el consultante emerge transformado, con una identidad más libre que la anterior. Los lectores expertos celebran especialmente esta forma porque significa que el dolor pasado tuvo sentido y deja huella visible de su utilidad.",
    svg: `<g><ellipse cx="100" cy="105" rx="6" ry="40"/><circle cx="100" cy="62" r="5"/><path d="M100 80 Q40 35 30 75 Q25 130 100 115 Z"/><path d="M100 80 Q160 35 170 75 Q175 130 100 115 Z"/><path d="M100 115 Q55 130 45 175 Q90 165 100 135 Z"/><path d="M100 115 Q145 130 155 175 Q110 165 100 135 Z"/></g>`
  },
  {
    id: "trebol",
    name: "Trébol",
    omen: "muy_favorable",
    meaning:
      "Forma rara de cuatro lóbulos que las tradiciones celta y latina celebran por igual. Anuncia suerte inesperada, generalmente en algo que ya se daba por perdido: una segunda oportunidad, un encuentro fortuito, un golpe de fortuna que nadie veía venir. La regla del trébol: no se fuerza, se acoge.",
    svg: `<g><circle cx="100" cy="60" r="26"/><circle cx="60" cy="100" r="26"/><circle cx="140" cy="100" r="26"/><circle cx="100" cy="140" r="26"/><rect x="96" y="125" width="8" height="55"/></g>`
  },
  {
    id: "casa",
    name: "Casa",
    omen: "muy_favorable",
    meaning:
      "En la velomancia popular, la casa simboliza el hogar bendecido y la raíz firme. Si la petición tocaba familia, vivienda o estabilidad, la respuesta es plena. También aparece cuando alguien está por encontrar un nuevo lugar — físico o emocional — donde se sentirá protegido durante años.",
    svg: `<path fill-rule="evenodd" d="M30 100 L100 45 L170 100 L170 175 L30 175 Z M85 130 L115 130 L115 175 L85 175 Z"/>`
  },

  // ─────────────── FAVORABLE (14) ───────────────
  {
    id: "corazon",
    name: "Corazón",
    omen: "favorable",
    meaning:
      "En la tradición ceromántica, el corazón es el símbolo regente del afecto sincero. Su aparición confirma que hay amor verdadero implicado en lo pedido — propio o ajeno, recibido u ofrecido. Cuanto más nítido el contorno, más limpio el sentimiento; si presenta hendidura, hay un perdón por dar antes de avanzar.",
    svg: `<path d="M100 170 C40 130, 20 90, 50 60 C70 40, 100 50, 100 80 C100 50, 130 40, 150 60 C180 90, 160 130, 100 170 Z"/>`
  },
  {
    id: "circulo",
    name: "Círculo",
    omen: "favorable",
    meaning:
      "En ceromancia todo lo que cierra completa. El círculo indica que un ciclo se está sellando para que otro pueda abrirse, y que aquello pedido forma parte ya de un destino tejido. Si el contorno es perfecto, la compleción es total; si está abierto por algún lado, falta un último gesto consciente del consultante.",
    svg: `<circle cx="100" cy="100" r="65" fill="none" stroke="currentColor" stroke-width="14"/>`
  },
  {
    id: "flor",
    name: "Flor",
    omen: "favorable",
    meaning:
      "Manifestación inequívoca de florecimiento. La flor en la cera comunica que las semillas plantadas hace tiempo empiezan a dar fruto en lo emocional, lo material o lo espiritual. La tradición aconseja gozar y agradecer lo que aparece sin guardarlo, porque la flor que se admira atrae más flor.",
    svg: `<g><circle cx="100" cy="100" r="18"/><ellipse cx="100" cy="55" rx="20" ry="32"/><ellipse cx="100" cy="145" rx="20" ry="32"/><ellipse cx="55" cy="100" rx="32" ry="20"/><ellipse cx="145" cy="100" rx="32" ry="20"/><ellipse cx="68" cy="68" rx="22" ry="28" transform="rotate(-45 68 68)"/><ellipse cx="132" cy="68" rx="22" ry="28" transform="rotate(45 132 68)"/><ellipse cx="68" cy="132" rx="22" ry="28" transform="rotate(45 68 132)"/><ellipse cx="132" cy="132" rx="22" ry="28" transform="rotate(-45 132 132)"/></g>`
  },
  {
    id: "ave",
    name: "Ave",
    omen: "favorable",
    meaning:
      "Mensajera por excelencia en todas las escuelas del oráculo de cera. Anuncia que una noticia importante está a punto de llegar, generalmente de buen tono. Si el ave aparece en vuelo, viene a ti sin esfuerzo; si está posada, la respuesta existe pero debes ir tú a buscarla.",
    svg: `<path d="M30 110 Q60 70 95 95 Q110 75 130 90 Q160 75 180 95 Q160 105 145 100 Q140 130 110 130 Q80 130 60 120 Q45 125 30 110 Z M150 95 L155 88"/>`
  },
  {
    id: "arbol",
    name: "Árbol",
    omen: "favorable",
    meaning:
      "Símbolo de raíz, longevidad y sustento sostenido. Cuando aparece, la petición echará raíces firmes y dará fruto durante mucho tiempo, no de forma inmediata sino duradera. Es la forma característica de los proyectos que se vuelven legado y de los vínculos que sobreviven a las estaciones.",
    svg: `<g><rect x="92" y="120" width="16" height="55"/><path d="M100 30 Q60 50 55 90 Q35 95 45 120 Q55 140 80 130 Q90 145 110 140 Q130 145 145 130 Q165 135 165 115 Q175 95 155 85 Q150 50 100 30 Z"/></g>`
  },
  {
    id: "ancla",
    name: "Ancla",
    omen: "favorable",
    meaning:
      "En velomancia, el ancla representa el regreso de la estabilidad después de un periodo de deriva — económica, emocional o espiritual. Anuncia tierra firme cercana y, también, fidelidad: alguien permanece sostenido por ti aunque no lo veas todavía. La firmeza vuelve si el consultante deja de mover el barco.",
    svg: `<g><circle cx="100" cy="40" r="12" fill="none" stroke="currentColor" stroke-width="8"/><rect x="96" y="50" width="8" height="100"/><rect x="65" y="75" width="70" height="8"/><path d="M40 130 Q40 165 100 170 Q160 165 160 130 L150 130 Q150 155 100 158 Q50 155 50 130 Z"/></g>`
  },
  {
    id: "ala",
    name: "Ala",
    omen: "favorable",
    meaning:
      "Forma de la liberación inminente. Cuando se forma un ala suelta — sin ave entera — significa que algo que te tenía atado se afloja: una deuda, una relación dependiente, una promesa pesada. También puede aparecer cuando un mensajero del más allá trae una respuesta pendiente al consultante.",
    svg: `<path d="M30 130 Q40 100 70 95 Q100 75 140 65 Q175 60 180 90 Q150 95 125 110 Q100 125 75 130 Q55 135 30 130 Z M70 110 L90 105 M95 115 L115 108 M120 118 L140 110"/>`
  },
  {
    id: "luna",
    name: "Luna",
    omen: "favorable",
    meaning:
      "La luna en la cera abre el plano de lo intuitivo y de los ciclos femeninos. Anuncia que la respuesta no llegará por la lógica sino por la corazonada, y que conviene prestar atención a sueños y sincronicidades los próximos días. Si la luna aparece llena, el ciclo se completa; si menguante, hay algo que soltar antes.",
    svg: `<path d="M130 30 A75 75 0 1 0 130 175 A55 65 0 1 1 130 30 Z"/>`
  },
  {
    id: "pez",
    name: "Pez",
    omen: "favorable",
    meaning:
      "Símbolo antiguo de abundancia y de pequeños milagros cotidianos. La aparición del pez indica que la fertilidad — de proyectos, de ideas, de vientre — está activa, y que la prosperidad llegará por vías inesperadas. La tradición considera muy buena señal si la cera deja dos peces.",
    svg: `<path d="M30 100 Q60 50 110 75 Q150 95 175 65 L175 135 Q150 105 110 125 Q60 150 30 100 Z"/>`
  },
  {
    id: "mano",
    name: "Mano",
    omen: "favorable",
    meaning:
      "Forma de la ayuda inminente. Cuando la cera dibuja una mano, la velomancia tradicional la lee como signo de que alguien — visible o invisible — está a punto de tenderse hacia ti para sostenerte. Si la mano aparece abierta, recibes; si está cerrada, debes ser tú quien la extienda primero.",
    svg: `<path d="M70 110 L70 80 Q70 70 80 70 L80 110 L92 110 L92 60 Q92 50 102 50 L102 110 L114 110 L114 55 Q114 45 124 45 L124 110 L136 110 L136 75 Q136 65 146 65 L146 130 Q146 175 110 175 L96 175 Q70 175 70 145 Z"/>`
  },
  {
    id: "copa",
    name: "Copa",
    omen: "favorable",
    meaning:
      "Imagen del brindis y de la reconciliación. Indica que un asunto estancado entre dos partes se desbloquea con un gesto de generosidad, y que viene un momento de celebración sincera. La copa también señala que el consultante ya está listo para acoger lo bueno: ha hecho espacio dentro de sí.",
    svg: `<g><path d="M55 50 L145 50 Q145 95 100 105 Q55 95 55 50 Z"/><rect x="93" y="105" width="14" height="50"/><path d="M65 155 L135 155 L135 170 L65 170 Z"/></g>`
  },
  {
    id: "espiga",
    name: "Espiga",
    omen: "favorable",
    meaning:
      "Forma del sustento asegurado y del trabajo que da fruto. La espiga aparece cuando los esfuerzos de muchos meses están a punto de cosecharse: nada llega de regalo, pero todo lo merecido llega completo. Es una de las señales más reconfortantes para asuntos de trabajo y dinero ganado con esfuerzo.",
    svg: `<g><rect x="96" y="100" width="8" height="80"/><ellipse cx="100" cy="50" rx="14" ry="22"/><ellipse cx="78" cy="65" rx="11" ry="17"/><ellipse cx="122" cy="65" rx="11" ry="17"/><ellipse cx="78" cy="90" rx="11" ry="17"/><ellipse cx="122" cy="90" rx="11" ry="17"/></g>`
  },
  {
    id: "caballo",
    name: "Caballo",
    omen: "favorable",
    meaning:
      "Símbolo del viaje fructífero y de la energía vital recuperada. Anuncia un movimiento — físico, profesional o vital — que será productivo y aportará vitalidad. Si el caballo aparece en posición de carrera, la oportunidad es inmediata y conviene partir; si está en reposo, hay que prepararse bien antes de moverse.",
    svg: `<path d="M30 145 L50 132 L72 132 L78 110 L98 95 L108 70 Q113 55 130 55 Q147 55 152 70 L156 90 Q170 100 172 120 L172 152 L155 152 L150 137 L130 137 L130 152 L113 152 L108 130 L82 130 L77 152 L60 152 L48 148 Z"/>`
  },
  {
    id: "hoja",
    name: "Hoja",
    omen: "favorable",
    meaning:
      "Pequeña pero significativa. La hoja indica crecimiento natural, sin forzar nada, y avisa de que la paciencia será recompensada. No anuncia grandes acontecimientos sino el avance silencioso de algo bueno que ya está en marcha. Lo verde aún tiene que dorarse — recomienda no precipitarse.",
    svg: `<g><path d="M100 25 Q40 80 50 145 Q70 175 100 170 Q130 175 150 145 Q160 80 100 25 Z"/><path d="M100 35 L100 165" stroke="currentColor" stroke-width="3" fill="none"/></g>`
  },

  // ─────────────── AMBIGUO (9) ───────────────
  {
    id: "cruz",
    name: "Cruz",
    omen: "ambiguo",
    meaning:
      "Forma de doble lectura que ha desconcertado a los lectores desde la antigüedad. Significa a la vez protección recibida y prueba que atravesar: la respuesta es afirmativa, pero exige sacrificio previo. Conviene preguntarse qué se está dispuesto a entregar antes de cobrar lo pedido.",
    svg: `<path d="M85 25 L115 25 L115 80 L170 80 L170 110 L115 110 L115 175 L85 175 L85 110 L30 110 L30 80 L85 80 Z"/>`
  },
  {
    id: "espiral",
    name: "Espiral",
    omen: "ambiguo",
    meaning:
      "Forma del viaje espiritual, no de la respuesta directa. Indica que el camino que vives es de evolución y que volverás al mismo punto varias veces, pero con conciencia distinta cada vuelta. La cera no resuelve el sí o el no: invita a confiar en el proceso aunque parezca repetirse.",
    svg: `<path d="M100 100 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M100 100 m-15 0 a15 15 0 1 0 30 -5 M100 100 m-30 -5 a30 35 0 1 0 60 -10 M100 100 m-50 -15 a50 60 0 1 0 100 -15 M100 100 m-75 -30 a75 90 0 1 0 100 -50" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>`
  },
  {
    id: "ola",
    name: "Ola",
    omen: "ambiguo",
    meaning:
      "Símbolo de cambio emocional intenso. Las olas no se controlan, se navegan: lo que viene moverá el suelo afectivo, pero no necesariamente para mal. La tradición aconseja no oponerse al movimiento, dejarse llevar por la corriente — porque la corriente coloca al consultante donde debe estar, no donde quiere estar.",
    svg: `<g><path d="M20 110 Q50 80 80 110 Q110 140 140 110 Q170 80 200 110 L200 130 Q170 100 140 130 Q110 160 80 130 Q50 100 20 130 Z"/><path d="M20 70 Q50 40 80 70 Q110 100 140 70 Q170 40 200 70 L200 80 Q170 50 140 80 Q110 110 80 80 Q50 50 20 80 Z" opacity="0.5"/></g>`
  },
  {
    id: "ojo",
    name: "Ojo",
    omen: "ambiguo",
    meaning:
      "Una de las formas más inquietantes y a la vez más útiles del repertorio. Significa que alguien te observa, sin precisar si es protección espiritual o vigilancia interesada. Los expertos lo interpretan según el sentir del consultante: si la imagen trae paz, hay un guardián; si genera inquietud, conviene revisar a quién se le ha contado lo importante últimamente.",
    svg: `<g><path d="M25 100 Q100 45 175 100 Q100 155 25 100 Z" fill="none" stroke="currentColor" stroke-width="9"/><circle cx="100" cy="100" r="20"/></g>`
  },
  {
    id: "camino",
    name: "Camino",
    omen: "ambiguo",
    meaning:
      "Forma alargada y serpenteante que indica encrucijada. La velomancia clásica la lee como decisión inminente: hay dos rutas posibles y la cera no las resuelve, sólo las revela. Recomienda al consultante tomar consciencia de que está en un punto de elección y que ninguna de las opciones es neutra.",
    svg: `<path d="M40 175 Q60 140 80 120 Q100 100 95 70 Q90 40 130 30 Q170 25 175 60" fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round"/>`
  },
  {
    id: "puente",
    name: "Puente",
    omen: "ambiguo",
    meaning:
      "Tránsito necesario entre dos etapas. El puente nunca aparece para dejar las cosas como están: indica que para acceder a lo deseado hay que atravesar primero un paso intermedio — una conversación difícil, un trámite, un duelo. Una vez cruzado, el otro lado se mantiene estable.",
    svg: `<g><path d="M30 130 Q100 50 170 130 L170 145 Q100 70 30 145 Z"/><rect x="20" y="143" width="160" height="14"/><rect x="35" y="155" width="6" height="20"/><rect x="98" y="120" width="6" height="35"/><rect x="160" y="155" width="6" height="20"/></g>`
  },
  {
    id: "escalera",
    name: "Escalera",
    omen: "ambiguo",
    meaning:
      "Símbolo del esfuerzo gradual cuyo sentido depende de cómo se mire. Si los peldaños suben, hay ascenso lento y sostenido; si bajan, conviene una retirada estratégica antes de avanzar de nuevo. La velomancia recomienda no saltarse pasos: lo prometido por la escalera se gana peldaño a peldaño.",
    svg: `<path d="M25 175 L25 145 L65 145 L65 115 L100 115 L100 85 L135 85 L135 55 L175 55 L175 175 Z"/>`
  },
  {
    id: "nube",
    name: "Nube",
    omen: "ambiguo",
    meaning:
      "Aparece cuando hay confusión interior o información incompleta sobre lo consultado. No es mal presagio sino aviso: las decisiones tomadas con la mente nublada saldrán torcidas. La tradición recomienda esperar — no más de un ciclo lunar — y consultar de nuevo cuando la cabeza esté clara.",
    svg: `<path d="M50 130 Q30 130 30 110 Q30 90 50 90 Q55 70 80 70 Q90 50 115 55 Q140 55 145 80 Q170 80 170 105 Q170 130 145 130 Z"/>`
  },
  {
    id: "espejo",
    name: "Espejo",
    omen: "ambiguo",
    meaning:
      "Forma reflexiva en sentido literal. Indica que la respuesta a la petición está dentro del consultante, no fuera, y que lo que se ve en otros es proyección de algo propio aún no asumido. Es invitación a mirarse antes de mover ficha: el cambio empieza siempre del lado del que sostiene el espejo.",
    svg: `<g><circle cx="100" cy="80" r="50"/><rect x="93" y="125" width="14" height="50"/><ellipse cx="100" cy="172" rx="22" ry="6"/></g>`
  },

  // ─────────────── ADVERTENCIA (7) ───────────────
  {
    id: "serpiente",
    name: "Serpiente",
    omen: "advertencia",
    meaning:
      "Una de las formas más serias del repertorio ceromántico. No es maléfica por sí misma, pero advierte de una persona próxima cuya apariencia no coincide con sus intenciones — un falso amigo, un afecto interesado, un socio desleal. Recomienda observar más de lo que se habla y posponer firmas y confidencias estos días.",
    svg: `<path d="M40 60 Q70 60 70 90 Q70 120 100 120 Q130 120 130 150 Q130 170 160 170 L170 165 L160 160 Q145 160 145 150 Q145 130 115 130 Q85 130 85 100 Q85 75 60 75 Q45 75 40 60 Z"/>`
  },
  {
    id: "lagrima",
    name: "Lágrima",
    omen: "advertencia",
    meaning:
      "Forma de transición emocional, no de mal augurio definitivo. Señala un dolor o luto pendiente de ser liberado antes de poder avanzar — algo que pesa hace tiempo y que el alma necesita soltar. Una vez ese dolor se honra y se llora limpio, la respuesta esperada se desbloquea.",
    svg: `<path d="M100 20 C60 80 50 130 100 175 C150 130 140 80 100 20 Z"/>`
  },
  {
    id: "cadena",
    name: "Cadena",
    omen: "advertencia",
    meaning:
      "Una de las formas más serias del repertorio. Señala una atadura activa — emocional, kármica o económica — que impide avanzar. No es definitiva: las cadenas en la cera siempre indican que el lazo es desatable, pero requiere voluntad consciente. Mientras no se nombre la dependencia, el ritual no termina su trabajo.",
    svg: `<g fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round"><ellipse cx="60" cy="100" rx="22" ry="14" transform="rotate(-30 60 100)"/><ellipse cx="100" cy="100" rx="22" ry="14" transform="rotate(30 100 100)"/><ellipse cx="140" cy="100" rx="22" ry="14" transform="rotate(-30 140 100)"/></g>`
  },
  {
    id: "daga",
    name: "Daga",
    omen: "advertencia",
    meaning:
      "Forma alargada y puntiaguda que la tradición lee como traición o palabra hiriente. Avisa de que alguien hablará mal del consultante en breve — o ya lo está haciendo —, y que conviene no compartir asuntos delicados los próximos días. Si la daga aparece partida, el ataque llegará desviado.",
    svg: `<g><path d="M100 25 L92 110 L108 110 Z"/><rect x="73" y="110" width="54" height="14"/><rect x="93" y="124" width="14" height="50"/><rect x="80" y="170" width="40" height="8"/></g>`
  },
  {
    id: "tijera",
    name: "Tijera",
    omen: "advertencia",
    meaning:
      "Símbolo del corte definitivo. Aunque inquietante, en velomancia la tijera muchas veces resulta liberadora: anuncia que algo va a romperse, y que ese fin, aunque doloroso, era necesario. Recomienda no aferrarse a lo que la cera ya ha cortado en el plano sutil — el desgaste de resistirse es mayor que el de aceptar.",
    svg: `<g fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"><circle cx="65" cy="50" r="20"/><circle cx="135" cy="50" r="20"/><line x1="80" y1="65" x2="160" y2="170"/><line x1="120" y1="65" x2="40" y2="170"/></g>`
  },
  {
    id: "calavera",
    name: "Calavera",
    omen: "advertencia",
    meaning:
      "Lejos de la lectura literal, la calavera marca el final de un ciclo que se resiste a morir — una relación, un trabajo, una creencia sobre uno mismo. La advertencia no es de muerte física sino del coste de no soltar a tiempo. Quien acoge la calavera con valentía renace; quien se aferra, sufre dos veces.",
    svg: `<path fill-rule="evenodd" d="M65 50 Q50 60 50 90 L50 120 L62 130 L62 150 L78 150 L78 165 L92 165 L92 150 L108 150 L108 165 L122 165 L122 150 L138 150 L138 130 L150 120 L150 90 Q150 60 135 50 Q120 35 100 35 Q80 35 65 50 Z M75 90 Q75 78 86 78 Q98 78 98 90 Q98 102 86 102 Q75 102 75 90 Z M102 90 Q102 78 114 78 Q125 78 125 90 Q125 102 114 102 Q102 102 102 90 Z M93 112 L100 128 L107 112 Z"/>`
  },
  {
    id: "buho",
    name: "Búho",
    omen: "advertencia",
    meaning:
      "Animal nocturno de doble lectura. Por un lado, sabiduría reservada y guía espiritual; por otro, presagio de noticia incómoda que llegará pronto. Los expertos lo interpretan según el contexto de la consulta: en preguntas serias es voz que avisa, en preguntas livianas es eco de demasiada cavilación nocturna.",
    svg: `<path fill-rule="evenodd" d="M50 90 Q50 35 100 35 Q150 35 150 90 L150 130 Q150 175 100 175 Q50 175 50 130 Z M68 75 Q68 60 84 60 Q100 60 100 75 Q100 90 84 90 Q68 90 68 75 Z M100 75 Q100 60 116 60 Q132 60 132 75 Q132 90 116 90 Q100 90 100 75 Z M93 100 L100 113 L107 100 Z"/>`
  }
];

const BY_ID = Object.fromEntries(SHAPES.map((s) => [s.id, s]));

const OMEN_LABEL = {
  muy_favorable: "Augurio muy favorable",
  favorable: "Augurio favorable",
  ambiguo: "Augurio ambiguo",
  advertencia: "Advertencia"
};

/**
 * Selecciona una forma aleatoria. Si se pasa una semilla, el resultado es
 * determinista (misma semilla → misma forma). Esto garantiza que la forma
 * de una vela ya consumida no cambie entre lecturas.
 */
function pickShapeForSeed(seed) {
  let h = 0;
  const str = String(seed);
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return SHAPES[h % SHAPES.length];
}

module.exports = { SHAPES, BY_ID, OMEN_LABEL, pickShapeForSeed };
