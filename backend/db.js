/**
 * Almacenamiento simple en JSON.
 *
 * Para empezar a producir rápido y sin dependencias nativas. Migración a
 * Postgres / Supabase es trivial: cada función aquí se reemplaza por una
 * query y el resto del código no cambia.
 */

const fs = require("fs");
const path = require("path");

const STORE_DIR = path.join(__dirname, "store");
const FILE = path.join(STORE_DIR, "candles.json");

function ensureStore() {
  if (!fs.existsSync(STORE_DIR)) fs.mkdirSync(STORE_DIR, { recursive: true });
  if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, JSON.stringify({ candles: [] }, null, 2));
}

function readAll() {
  ensureStore();
  try {
    const raw = fs.readFileSync(FILE, "utf8");
    return JSON.parse(raw);
  } catch (e) {
    console.error("Error leyendo store:", e);
    return { candles: [] };
  }
}

function writeAll(data) {
  ensureStore();
  // Escritura atómica: escribir a temp y renombrar
  const tmp = FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, FILE);
}

function listCandles({ publicOnly = false } = {}) {
  const data = readAll();
  let arr = data.candles;
  if (publicOnly) arr = arr.filter((c) => c.isPublic);
  // Más reciente primero
  return arr.sort((a, b) => b.litAt - a.litAt);
}

function getCandle(id) {
  const data = readAll();
  return data.candles.find((c) => c.id === id) || null;
}

function insertCandle(candle) {
  const data = readAll();
  data.candles.push(candle);
  writeAll(data);
  return candle;
}

function updateCandle(id, patch) {
  const data = readAll();
  const idx = data.candles.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  data.candles[idx] = { ...data.candles[idx], ...patch };
  writeAll(data);
  return data.candles[idx];
}

module.exports = { listCandles, getCandle, insertCandle, updateCandle };
