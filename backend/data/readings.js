/**
 * Lecturas de la llama (pyromancia) y del humo (capnomancia / capromancia).
 *
 * En velomancia tradicional, además de la cera derretida (ceromancia) se
 * interpretan dos fenómenos más durante la combustión: la llama y el humo.
 * Cada uno aporta una capa de lectura propia que se combina con la forma
 * de la cera para dar un augurio final.
 *
 * Cada variante incluye:
 *   - id, name, omen ("muy_favorable" | "favorable" | "ambiguo" | "advertencia")
 *   - meaning: interpretación al modo de un experto en velomancia
 *
 * Los `id` se usan también como atributos `data-flame` / `data-smoke` en el
 * frontend para activar la animación CSS correspondiente.
 */

// ──────────────────────────────────────────────────────────────────────
// LLAMAS — Pyromancia
// ──────────────────────────────────────────────────────────────────────
const FLAMES = [
  {
    id: "constante",
    name: "Llama constante e intensa",
    omen: "muy_favorable",
    meaning:
      "La llama ardió alta, brillante y firme durante toda la combustión, sin titubear. En velomancia es una de las señales más esperanzadoras: hay mucha energía empujando la petición y las barreras caen rápido. Cuando el fuego mantiene este vigor, la respuesta del más allá es un sí limpio, sin condiciones."
  },
  {
    id: "titilante",
    name: "Llama titilante",
    omen: "ambiguo",
    meaning:
      "La llama titiló y bailó en exceso, sin posarse en ningún momento. Tradicionalmente se lee como interferencia: hay energías compitiendo en torno a la petición — pueden ser dudas internas, pueden ser presencias espirituales que reclaman atención. La velomancia recomienda repetir el ritual en unos días con la mente más despejada."
  },
  {
    id: "debil",
    name: "Llama débil y mortecina",
    omen: "advertencia",
    meaning:
      "La llama ardió pequeña y sin fuerza, como rogando no apagarse. Es una de las señales que más respeto exige al lector: indica que la energía detrás de la petición es escasa o que hay obstáculos serios bloqueando el cauce. No significa fracaso seguro, pero el camino está cuesta arriba y conviene esperar mejor momento."
  },
  {
    id: "derecha",
    name: "Llama inclinada a la derecha",
    omen: "favorable",
    meaning:
      "La llama se inclinó claramente hacia la derecha sin oscilar — el lado del 'sí' en velomancia clásica. Indica que tus objetivos avanzan en la dirección correcta y que las personas implicadas dirán que sí. Confirma que vas por buen camino aunque los resultados aún no se vean."
  },
  {
    id: "izquierda",
    name: "Llama inclinada a la izquierda",
    omen: "advertencia",
    meaning:
      "La llama se inclinó hacia la izquierda durante la mayor parte de la combustión — el lado del 'no' o de la duda en la tradición. Esta inclinación se lee como obstáculo o como invitación a reconsiderar. No es un cierre definitivo: pide reflexión antes de insistir."
  },
  {
    id: "color_vivo",
    name: "Llama de color especialmente vivo",
    omen: "favorable",
    meaning:
      "La llama ardió con una saturación cromática inusual — naranjas profundos y rojos intensos casi líquidos. Esta intensidad se asocia tradicionalmente con la protección activa y con energía que se mueve a tu favor. Hay un guardián cuidando del proceso aunque no lo veas."
  },
  {
    id: "azul",
    name: "Llama con tonos azulados",
    omen: "muy_favorable",
    meaning:
      "La llama tomó tonos azulados o blanquecinos durante parte de la combustión — un fenómeno raro que la tradición considera reservado a momentos sagrados. Es presencia espiritual fuerte: ángeles, guías o ancestros se manifiestan acompañando la petición. La respuesta llega no sólo cumplida sino bendecida."
  }
];

// ──────────────────────────────────────────────────────────────────────
// HUMOS — Capnomancia / Capromancia
// ──────────────────────────────────────────────────────────────────────
const SMOKES = [
  {
    id: "recto",
    name: "Humo recto y limpio",
    omen: "favorable",
    meaning:
      "El humo subió recto y limpio hacia lo alto, sin desviarse. La velomancia tradicional lee este ascenso como cargas que se liberan y oraciones que llegan directas a su destino. La petición ha encontrado un canal abierto y no hay nada que la frene en el plano sutil."
  },
  {
    id: "blanco_disperso",
    name: "Humo blanco que se dispersa rápido",
    omen: "muy_favorable",
    meaning:
      "El humo fue abundante, blanco y se dispersó con rapidez por el aire. Es una de las señales más alentadoras de la capromancia: indica que las intenciones han sido escuchadas por completo y que la respuesta llega ya en marcha. La rapidez del esparcido marca también la velocidad del cumplimiento."
  },
  {
    id: "denso",
    name: "Humo denso elevándose",
    omen: "favorable",
    meaning:
      "El humo fue espeso pero ascendió con dignidad, sin desordenarse. Los lectores experimentados lo interpretan como atención divina activa: el plano sutil ha tomado nota de la petición y dispone los medios para responder. Pide algo de paciencia — lo denso tarda más en moverse, pero pesa más."
  },
  {
    id: "derecha",
    name: "Humo derivando a la derecha",
    omen: "favorable",
    meaning:
      "El humo se inclinó claramente hacia la derecha durante la mayor parte de la combustión. La tradición lo interpreta como éxito que llegará pero ordenado: requiere paciencia y cierto trabajo de organización por parte del consultante. La dirección es la correcta, sólo falta el ritmo justo."
  },
  {
    id: "izquierda",
    name: "Humo derivando a la izquierda",
    omen: "advertencia",
    meaning:
      "El humo derivó hacia la izquierda durante casi toda la combustión. La velomancia clásica advierte aquí: hay emociones del consultante — viejas heridas, dudas, miedos — que están obstaculizando el resultado. No es bloqueo externo sino interno, y por eso es desbloqueable trabajándolo en uno mismo."
  },
  {
    id: "negro_espeso",
    name: "Humo oscuro y espeso",
    omen: "advertencia",
    meaning:
      "El humo salió oscuro y pesado, dejando hollín visible en el vidrio. La tradición lee este humo como resistencia: hay energías negativas alrededor de la petición que están siendo removidas por la propia vela. Aunque inquietante de ver, este humo hace bien — limpia. La respuesta llegará una vez la cera termine de absorber lo turbio."
  },
  {
    id: "tenue",
    name: "Humo tenue, casi imperceptible",
    omen: "ambiguo",
    meaning:
      "El humo fue tan tenue que apenas se vio. No es buena ni mala señal por sí sola: indica que la energía implicada es sutil y que la respuesta llegará por canales discretos — una intuición, un sueño, una conversación aparentemente trivial. Conviene afinar la atención los próximos días."
  }
];

// ──────────────────────────────────────────────────────────────────────
// Combinación de augurios
// ──────────────────────────────────────────────────────────────────────

const OMEN_VALUE = {
  advertencia: 0,
  ambiguo: 1,
  favorable: 2,
  muy_favorable: 3
};
const VALUE_TO_OMEN = ["advertencia", "ambiguo", "favorable", "muy_favorable"];

/**
 * Combina los tres augurios (cera, llama, humo) en uno solo.
 * La cera (forma física que persiste) pesa el doble que llama y humo
 * (fenómenos efímeros): shape*2 + flame + smoke, normalizado.
 */
function combineOmens(shapeOmen, flameOmen, smokeOmen) {
  const sum =
    OMEN_VALUE[shapeOmen] * 2 +
    OMEN_VALUE[flameOmen] +
    OMEN_VALUE[smokeOmen];
  const avg = sum / 4;
  const idx = Math.max(0, Math.min(3, Math.round(avg)));
  return VALUE_TO_OMEN[idx];
}

// ──────────────────────────────────────────────────────────────────────
// Selección determinista
// ──────────────────────────────────────────────────────────────────────

function _hash(str) {
  let h = 0;
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0;
  }
  return h;
}

/**
 * Misma semilla → misma llama. Se prefija "flame:" para descorrelacionar
 * de la elección de cera y de humo (que usan otros prefijos).
 */
function pickFlameForSeed(seed) {
  return FLAMES[_hash("flame:" + seed) % FLAMES.length];
}

function pickSmokeForSeed(seed) {
  return SMOKES[_hash("smoke:" + seed) % SMOKES.length];
}

module.exports = {
  FLAMES,
  SMOKES,
  combineOmens,
  pickFlameForSeed,
  pickSmokeForSeed,
  OMEN_VALUE
};
