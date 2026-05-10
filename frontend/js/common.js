/* Utilidades compartidas por todas las páginas. */

const API_BASE = ""; // mismo origen

async function api(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

/**
 * Devuelve el HTML de una vela (vaso, cera, mecha, llama).
 * Si está terminada, dibuja la forma de cera dentro.
 *
 * Estructura:
 *   .candle-figure
 *     ├── .glass (overflow:hidden — solo recorta la cera)
 *     │     └── .wax  (con ::before pool fundido y ::after halo cálido)
 *     ├── .wick   (mecha — fuera del glass para no recortarse)
 *     └── .flame  (llama — fuera del glass; visible desde el inicio)
 *
 * @param {Object} c   Objeto candle hidratado (con type y shape)
 * @param {Object} opt { width, height }
 */
function candleHTML(c, opt = {}) {
  const w = opt.width || 120;
  const h = opt.height || 200;
  const type = c.type || c;
  const color = type.color;
  const glow = type.glow;
  const waxColorDeep = darken(color, 0.22);

  // Mínimo 2% de cera para que el menisco no desaparezca sobre el fondo
  const remaining = c.progress != null ? Math.max(0, 1 - c.progress) : 1;
  const waxFrac = c.finished ? 0 : Math.max(0.02, remaining);
  const finishedClass = c.finished ? "finished" : "";

  // Vela consumida → forma de cera dentro del vaso, sin mecha ni llama
  if (c.finished && c.shape) {
    return `
      <div class="candle-figure finished"
           style="--cw: ${w}px; --ch: ${h}px;
                  --wax-color: ${color};
                  --wax-color-deep: ${waxColorDeep};
                  --wax-frac: 0;
                  --candle-glow: ${rgba(glow, 0.35)};">
        <div class="glass">
          <div class="wax-shape">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">${c.shape.svg}</svg>
          </div>
        </div>
      </div>`;
  }

  // Vela ardiendo — si trae lectura asignada (flame/smoke), aplicamos data-*
  // para activar la variante visual correspondiente.
  const flameId = c.flame && c.flame.id ? c.flame.id : "";
  const smokeId = c.smoke && c.smoke.id ? c.smoke.id : "";
  const dataAttrs =
    (flameId ? ` data-flame="${flameId}"` : "") +
    (smokeId ? ` data-smoke="${smokeId}"` : "");

  return `
    <div class="candle-figure ${finishedClass}"${dataAttrs}
         style="--cw: ${w}px; --ch: ${h}px;
                --wax-color: ${color};
                --wax-color-deep: ${waxColorDeep};
                --wax-frac: ${waxFrac.toFixed(4)};
                --candle-glow: ${rgba(glow, 0.4)};">
      <div class="glass">
        <div class="wax"></div>
      </div>
      <div class="wick"></div>
      <div class="flame">
        <div class="flame-glow"></div>
        <div class="flame-outer"></div>
        <div class="flame-inner"></div>
      </div>
      <div class="smoke">
        <span class="puff"></span>
        <span class="puff"></span>
        <span class="puff"></span>
        <span class="puff"></span>
        <span class="puff"></span>
      </div>
    </div>`;
}

/**
 * Actualiza la altura de la cera y posición de la llama de una vela ya
 * renderizada, sin volver a crearla. Usar durante el polling.
 */
function updateCandleVisual(figureEl, c) {
  const remaining = Math.max(0, 1 - c.progress);
  const frac = c.finished ? 0 : Math.max(0.02, remaining);
  figureEl.style.setProperty("--wax-frac", frac.toFixed(4));
  if (c.finished) {
    figureEl.classList.add("finished");
    // si aún no se ha pintado la forma, repintar todo
    if (c.shape && !figureEl.querySelector(".wax-shape")) {
      const html = candleHTML(c, {
        width: parseInt(figureEl.style.getPropertyValue("--cw")) || 120,
        height: parseInt(figureEl.style.getPropertyValue("--ch")) || 200
      });
      figureEl.outerHTML = html;
    }
  }
}

/* ── Color helpers ───────────────────────────────────────────────────── */

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return [
    parseInt(v.slice(0, 2), 16),
    parseInt(v.slice(2, 4), 16),
    parseInt(v.slice(4, 6), 16)
  ];
}
function rgba(hex, a) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}
function darken(hex, amount) {
  const [r, g, b] = hexToRgb(hex);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v * (1 - amount))));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

/* ── Tiempo ──────────────────────────────────────────────────────────── */

function formatRemaining(ms) {
  if (ms <= 0) return "00:00";
  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;

  if (days > 0) return `${days}d ${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  if (hours > 0) return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatDuration(hours) {
  if (hours >= 24) {
    const d = Math.round(hours / 24);
    return d === 1 ? "1 día" : `${d} días`;
  }
  return hours === 1 ? "1 hora" : `${hours} horas`;
}

/* ── Header inyectado en todas las páginas ───────────────────────────── */

function renderHeader(active) {
  const links = [
    { href: "/index.html", label: "Encender vela", key: "home" },
    { href: "/gallery.html", label: "Peticiones públicas", key: "gallery" }
  ];
  return `
    <header class="site-header">
      <a class="brand" href="/index.html">
        <span class="flame-emoji">🕯️</span>
        <span>Velario</span>
      </a>
      <nav class="nav">
        ${links.map((l) => `<a href="${l.href}" class="${active === l.key ? "active" : ""}">${l.label}</a>`).join("")}
      </nav>
    </header>`;
}

function renderFooter() {
  return `<footer class="site-footer">Velario · Velas digitales con sentido espiritual</footer>`;
}
