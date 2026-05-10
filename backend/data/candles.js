/**
 * Catálogo de velas con significados tradicionales reales.
 *
 * Significados basados en la tradición de la magia con velas (Hoodoo, Wicca,
 * espiritismo latinoamericano y catolicismo popular). La duración corresponde
 * al tiempo real que tarda cada formato de vela en consumirse.
 *
 * Formatos típicos:
 *   - Vela de té       ~ 4 h
 *   - Votiva           ~ 10 h
 *   - Cilíndrica chica ~ 24 h
 *   - Vela de novena   ~ 168 h (7 días) — vela larga en vaso de vidrio
 *
 * Precios en EUR.
 */

const CANDLES = [
  {
    id: "blanca",
    name: "Vela Blanca",
    color: "#fdfaf2",
    glow: "#fff5d6",
    format: "Vela votiva",
    durationHours: 6,
    price: 1.99,
    keywords: ["paz", "purificación", "espiritualidad", "verdad"],
    meaning:
      "La vela blanca contiene todos los colores y representa la pureza, la paz interior y la comunicación con lo divino. Se enciende para purificar espacios, calmar la mente, recibir guía espiritual o cuando no se sabe qué color usar — sirve como sustituto universal.",
    petitionFor:
      "Paz, claridad mental, sanación general, conexión espiritual, verdad."
  },
  {
    id: "roja",
    name: "Vela Roja",
    color: "#c0392b",
    glow: "#ff6b5a",
    format: "Vela de novena (7 días)",
    durationHours: 168,
    price: 6.99,
    keywords: ["amor", "pasión", "fuerza", "valor"],
    meaning:
      "La vela roja es la más poderosa para todo lo relacionado con el amor pasional, la fuerza vital y el coraje. También se usa para recuperar la energía después de tiempos difíciles y para vencer obstáculos que requieren determinación.",
    petitionFor:
      "Amor pasional, atraer a una persona, recuperar energía, valor para enfrentar algo, vitalidad."
  },
  {
    id: "rosa",
    name: "Vela Rosa",
    color: "#f5b8c8",
    glow: "#ffd1dd",
    format: "Vela votiva",
    durationHours: 6,
    price: 1.99,
    keywords: ["amor tierno", "amistad", "armonía", "autoestima"],
    meaning:
      "El rosa es el amor en su forma más suave: el cariño, la amistad sincera, la reconciliación familiar y el amor propio. Se enciende cuando se quiere sanar una relación, abrir el corazón sin pasión avasalladora o cultivar la autoestima.",
    petitionFor:
      "Reconciliación, amor tierno, amistades nuevas, autoestima, armonía en el hogar."
  },
  {
    id: "amarilla",
    name: "Vela Amarilla",
    color: "#f1c40f",
    glow: "#ffe066",
    format: "Vela votiva",
    durationHours: 6,
    price: 1.99,
    keywords: ["éxito", "intelecto", "comunicación", "claridad"],
    meaning:
      "La vela amarilla representa al sol, la mente clara y la palabra que persuade. Se usa antes de exámenes, entrevistas, juicios o cualquier situación donde la inteligencia, la confianza personal y la buena comunicación sean determinantes.",
    petitionFor:
      "Éxito profesional, exámenes, juicios, hablar con seguridad, atraer la suerte."
  },
  {
    id: "naranja",
    name: "Vela Naranja",
    color: "#e67e22",
    glow: "#ffb066",
    format: "Vela votiva",
    durationHours: 6,
    price: 1.99,
    keywords: ["atracción", "energía", "creatividad", "cambio"],
    meaning:
      "El naranja une la fuerza del rojo con la luz del amarillo: atrae nuevas oportunidades, despierta la creatividad y rompe estancamientos. Es la vela del cambio rápido y de los proyectos que necesitan tomar impulso.",
    petitionFor:
      "Atraer oportunidades, creatividad, vencer la pereza, cambios positivos."
  },
  {
    id: "verde",
    name: "Vela Verde",
    color: "#27ae60",
    glow: "#7be495",
    format: "Vela de novena (7 días)",
    durationHours: 168,
    price: 6.99,
    keywords: ["dinero", "prosperidad", "salud", "abundancia"],
    meaning:
      "El verde es el color de la naturaleza fértil, del dinero que circula y de la salud que se renueva. Se enciende para abrir caminos económicos, atraer trabajo, sanar enfermedades y bendecir negocios.",
    petitionFor:
      "Dinero, trabajo nuevo, sanación física, prosperidad para un negocio."
  },
  {
    id: "azul",
    name: "Vela Azul",
    color: "#2980b9",
    glow: "#7ec8ff",
    format: "Vela votiva",
    durationHours: 6,
    price: 1.99,
    keywords: ["paz", "sanación", "comunicación", "sabiduría"],
    meaning:
      "El azul calma las aguas turbulentas: alivia ansiedades, mejora la comunicación honesta y trae sueños reparadores. Asociada al arcángel Miguel y a la sanación a distancia.",
    petitionFor:
      "Paz emocional, sanación a distancia, comunicación clara, dormir bien."
  },
  {
    id: "morada",
    name: "Vela Morada",
    color: "#7d3c98",
    glow: "#c490e6",
    format: "Vela cilíndrica",
    durationHours: 24,
    price: 3.49,
    keywords: ["espiritualidad", "poder", "intuición", "transformación"],
    meaning:
      "El morado es la vela de los grandes cambios espirituales y del poder personal. Refuerza la intuición, abre el tercer ojo, transforma situaciones complicadas y aleja malas energías refinadas.",
    petitionFor:
      "Desarrollo espiritual, intuición, transformar una situación complicada, poder personal."
  },
  {
    id: "negra",
    name: "Vela Negra",
    color: "#1a1a1a",
    glow: "#5a5a5a",
    format: "Vela de novena (7 días)",
    durationHours: 168,
    price: 6.99,
    keywords: ["protección", "ruptura", "absorción", "destierro"],
    meaning:
      "Contrario a lo que se suele pensar, la vela negra no se usa para hacer mal: absorbe la negatividad, rompe hechizos, protege contra envidias y destierra lo que ya no sirve. Funciona como un escudo y un cubo de basura energético a la vez.",
    petitionFor:
      "Romper malas rachas, protección contra envidia, alejar a alguien tóxico, cortar lazos."
  },
  {
    id: "dorada",
    name: "Vela Dorada",
    color: "#d4af37",
    glow: "#ffe27a",
    format: "Vela cilíndrica",
    durationHours: 24,
    price: 3.99,
    keywords: ["riqueza", "éxito divino", "energía solar", "victoria"],
    meaning:
      "El oro es la vela de la riqueza grande y del favor divino. Atrae el éxito que perdura, no la suerte fugaz. Asociada al sol, a la masculinidad sagrada y a la victoria definitiva sobre los problemas.",
    petitionFor:
      "Riqueza duradera, éxito en algo importante, favor divino, ganar un caso o concurso."
  },
  {
    id: "plateada",
    name: "Vela Plateada",
    color: "#bdc3c7",
    glow: "#e8e8f0",
    format: "Vela votiva",
    durationHours: 6,
    price: 2.49,
    keywords: ["intuición", "sueños", "lo oculto", "energía lunar"],
    meaning:
      "La plata es la vela de la luna, los sueños proféticos y los misterios. Aumenta la intuición, ayuda a recordar sueños y se enciende cuando se busca recibir un mensaje del más allá o conectar con la femineidad sagrada.",
    petitionFor:
      "Intuición, sueños reveladores, fertilidad, conexión con lo oculto."
  },
  {
    id: "marron",
    name: "Vela Marrón",
    color: "#7b4f29",
    glow: "#c39362",
    format: "Vela votiva",
    durationHours: 6,
    price: 1.99,
    keywords: ["estabilidad", "hogar", "animales", "raíces"],
    meaning:
      "El marrón es la tierra firme: estabiliza lo que tambalea, protege la casa, ayuda a encontrar objetos perdidos y se enciende también para la salud de las mascotas y los animales del hogar.",
    petitionFor:
      "Estabilidad económica, encontrar algo perdido, salud de mascotas, asentar el hogar."
  }
];

const BY_ID = Object.fromEntries(CANDLES.map((c) => [c.id, c]));

module.exports = { CANDLES, BY_ID };
