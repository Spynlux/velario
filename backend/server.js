/**
 * Velario — Backend Express.
 *
 * Sirve la API REST y los archivos estáticos del frontend en el mismo
 * proceso para simplificar el despliegue (un solo `npm start`).
 *
 * Variables de entorno opcionales:
 *   PORT         puerto (por defecto 3000)
 *   TIME_SCALE   acelerador de tiempo (1 = tiempo real; 60 = 1 min real
 *                equivale a 1 hora de vela). Útil para demos.
 */

const express = require("express");
const path = require("path");
const { nanoid } = require("nanoid");

const { CANDLES, BY_ID: CANDLE_BY_ID } = require("./data/candles");
const { SHAPES, OMEN_LABEL, pickShapeForSeed } = require("./data/shapes");
const {
  FLAMES,
  SMOKES,
  combineOmens,
  pickFlameForSeed,
  pickSmokeForSeed
} = require("./data/readings");
const db = require("./db");

const PORT = process.env.PORT || 3000;
const TIME_SCALE = Number(process.env.TIME_SCALE) || 1;

const app = express();
app.use(express.json({ limit: "100kb" }));

// CORS abierto para desarrollo (mismo origen en producción)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

// ────────────────────────────────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────────────────────────────────

/**
 * Calcula el estado en vivo de una vela: progreso, tiempo restante y, si
 * ya se consumió, le asigna su forma de cera (determinista por id).
 */
function hydrate(candle) {
  if (!candle) return null;
  const type = CANDLE_BY_ID[candle.typeId];
  const totalMs = (candle.durationHours * 3600 * 1000) / TIME_SCALE;
  const elapsed = Date.now() - candle.litAt;
  const progress = Math.max(0, Math.min(1, elapsed / totalMs));
  const finished = progress >= 1;
  const remainingMs = Math.max(0, totalMs - elapsed);

  // Llama y humo se asignan SIEMPRE (incluso mientras arde): el frontend los
  // necesita para animar la vela durante la combustión.
  const flameRaw = pickFlameForSeed(candle.id);
  const smokeRaw = pickSmokeForSeed(candle.id);

  // Forma de cera sólo se "revela" al terminar (durante la combustión, la
  // cera todavía no ha solidificado).
  const shapeRaw = finished ? pickShapeForSeed(candle.id) : null;

  // Augurio combinado: sólo si la vela ya terminó.
  let combined = null;
  if (shapeRaw) {
    const c = combineOmens(shapeRaw.omen, flameRaw.omen, smokeRaw.omen);
    combined = { omen: c, omenLabel: OMEN_LABEL[c] };
  }

  return {
    ...candle,
    type,
    totalMs,
    progress,
    finished,
    remainingMs,
    flame: {
      id: flameRaw.id,
      name: flameRaw.name,
      omen: flameRaw.omen,
      omenLabel: OMEN_LABEL[flameRaw.omen],
      meaning: flameRaw.meaning
    },
    smoke: {
      id: smokeRaw.id,
      name: smokeRaw.name,
      omen: smokeRaw.omen,
      omenLabel: OMEN_LABEL[smokeRaw.omen],
      meaning: smokeRaw.meaning
    },
    shape: shapeRaw
      ? {
          id: shapeRaw.id,
          name: shapeRaw.name,
          omen: shapeRaw.omen,
          omenLabel: OMEN_LABEL[shapeRaw.omen],
          meaning: shapeRaw.meaning,
          svg: shapeRaw.svg
        }
      : null,
    combinedOmen: combined
  };
}

function publicView(candle) {
  // Si la petición es privada, no exponemos el texto en listados públicos
  const c = { ...candle };
  if (!c.isPublic) {
    delete c.petition;
    delete c.name;
  }
  return c;
}

// ────────────────────────────────────────────────────────────────────────────
// API
// ────────────────────────────────────────────────────────────────────────────

app.get("/api/candle-types", (req, res) => {
  res.json({
    timeScale: TIME_SCALE,
    candles: CANDLES
  });
});

app.get("/api/shapes", (req, res) => {
  res.json({ shapes: SHAPES });
});

/**
 * POST /api/candles
 * body: { typeId, petition, name?, isPublic, paymentToken? }
 *
 * Crea una vela y la enciende. El "pago" aquí es simulado: cualquier
 * paymentToken se acepta. En producción se sustituye por Stripe Checkout
 * o similar — sólo se inserta la vela tras webhook de pago confirmado.
 */
app.post("/api/candles", (req, res) => {
  const { typeId, petition, name, isPublic, paymentToken } = req.body || {};

  const type = CANDLE_BY_ID[typeId];
  if (!type) return res.status(400).json({ error: "Tipo de vela no válido" });

  const cleanPetition = String(petition || "").trim().slice(0, 500);
  if (!cleanPetition) {
    return res.status(400).json({ error: "La petición no puede estar vacía" });
  }

  // Mock de pago
  const paid = !!paymentToken; // en demo, basta con que venga algo
  if (!paid) {
    return res.status(402).json({ error: "Falta el pago" });
  }

  const id = nanoid(10);
  const candle = {
    id,
    typeId: type.id,
    durationHours: type.durationHours,
    petition: cleanPetition,
    name: String(name || "").trim().slice(0, 60) || "Anónim@",
    isPublic: !!isPublic,
    litAt: Date.now(),
    pricePaid: type.price
  };

  db.insertCandle(candle);

  res.status(201).json({
    candle: hydrate(candle),
    shareUrl: `${req.protocol}://${req.get("host")}/view.html?id=${id}`
  });
});

app.get("/api/candles/:id", (req, res) => {
  const c = db.getCandle(req.params.id);
  if (!c) return res.status(404).json({ error: "Vela no encontrada" });
  res.json({ candle: hydrate(c) });
});

app.get("/api/candles", (req, res) => {
  const publicOnly = req.query.public === "1" || req.query.public === "true";
  const list = db.listCandles({ publicOnly }).map(hydrate).map(publicView);
  res.json({ candles: list });
});

// ────────────────────────────────────────────────────────────────────────────
// Frontend estático
// ────────────────────────────────────────────────────────────────────────────

const FRONTEND_DIR = path.join(__dirname, "..", "frontend");
app.use(express.static(FRONTEND_DIR));

// Fallback amigable: si alguien va a "/", servir index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, "index.html"));
});

// ────────────────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`🕯️  Velario corriendo en http://localhost:${PORT}`);
  if (TIME_SCALE !== 1) {
    console.log(`⏩  TIME_SCALE = ${TIME_SCALE} (modo demo: tiempos acelerados)`);
  }
});
