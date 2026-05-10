document.getElementById("header").innerHTML = renderHeader("gallery");
document.getElementById("footer").innerHTML = renderFooter();

const root = document.getElementById("gallery");

let lastCandles = [];
let lastFetchAt = 0;
let initialLoad = true;

(async function init() {
  await refresh();
  // Polling al servidor cada 7 s para detectar nuevas velas y cambios de
  // estado (ardiendo → consumida) sin necesidad de recargar.
  setInterval(refresh, 7000);
  // Tick local cada 1 s para refrescar el countdown sin pegar al servidor.
  setInterval(localTick, 1000);
})();

async function refresh() {
  try {
    const data = await api("/api/candles?public=1");
    const newCandles = data.candles;
    lastFetchAt = Date.now();

    if (initialLoad) {
      render(newCandles);
      initialLoad = false;
    } else {
      diffUpdate(lastCandles, newCandles);
    }
    lastCandles = newCandles;
  } catch (err) {
    if (initialLoad) {
      root.innerHTML = `<div class="empty">Error al cargar: ${err.message}</div>`;
    }
  }
}

function render(candles) {
  if (!candles.length) {
    root.innerHTML = `
      <div class="empty" style="grid-column: 1 / -1;">
        <h3 style="margin-bottom: 8px;">Aún no hay peticiones públicas</h3>
        <p style="color: var(--ink-faint);">Sé el primero en encender una vela y compartirla.</p>
        <a class="btn" href="/index.html" style="margin-top: 16px;">Encender vela</a>
      </div>`;
    return;
  }
  root.innerHTML = candles.map(renderItem).join("");
}

function renderItem(c) {
  const status = c.finished
    ? `Forma: <strong>${c.shape ? c.shape.name : "—"}</strong>`
    : `Ardiendo · <span class="remaining">${formatRemaining(c.remainingMs)}</span> restante`;
  const statusClass = c.finished ? "finished" : "";
  const petition = c.petition ? escapeHTML(c.petition) : "(petición privada)";
  const name = c.name ? escapeHTML(c.name) : "Anónim@";
  const litAt = formatLitDateShort(c.litAt);

  return `
    <a class="gallery-item" data-candle-id="${c.id}" data-finished="${c.finished ? '1' : '0'}" data-total-ms="${c.totalMs}" data-finishes-at="${c.litAt + c.totalMs}" href="/view.html?id=${c.id}">
      ${candleHTML(c, { width: 60, height: 100 })}
      <div class="info">
        <h3>${c.type.name}</h3>
        <div class="by">por ${name}</div>
        <div class="lit-at">${litAt}</div>
        <div class="pet">${petition}</div>
        <div class="status ${statusClass}">${status}</div>
      </div>
    </a>`;
}

/**
 * Comparación incremental: re-renderizamos sólo los items que han cambiado
 * de estado o son nuevos, dejando intactos los que siguen ardiendo (para
 * que sus animaciones de llama y humo no se reinicien cada poll).
 */
function diffUpdate(oldList, newList) {
  const oldById = Object.fromEntries(oldList.map((c) => [c.id, c]));
  const newIds = new Set(newList.map((c) => c.id));

  // Vela eliminada del listado público: la quitamos del DOM.
  oldList.forEach((c) => {
    if (!newIds.has(c.id)) {
      const el = root.querySelector(`.gallery-item[data-candle-id="${c.id}"]`);
      if (el) el.remove();
    }
  });

  // Recorremos en orden inverso para que las nuevas más recientes queden arriba.
  newList
    .slice()
    .reverse()
    .forEach((c) => {
      const old = oldById[c.id];
      const el = root.querySelector(`.gallery-item[data-candle-id="${c.id}"]`);

      if (!el) {
        // Vela nueva: insertar al principio (más reciente primero).
        const tmp = document.createElement("div");
        tmp.innerHTML = renderItem(c);
        root.insertBefore(tmp.firstElementChild, root.firstChild);
        return;
      }

      // Existe ya — sólo re-renderizamos si su estado finished cambió.
      if (old && old.finished !== c.finished) {
        const tmp = document.createElement("div");
        tmp.innerHTML = renderItem(c);
        el.replaceWith(tmp.firstElementChild);
      }
      // Si sigue ardiendo, dejamos el DOM tranquilo: localTick refresca el
      // countdown sin reiniciar las animaciones de la vela.
    });

  // Si no había velas y ahora sí hay, o viceversa, re-render completo.
  if (oldList.length === 0 && newList.length > 0) render(newList);
  if (newList.length === 0 && oldList.length > 0) render(newList);
}

/**
 * Tick cada segundo: actualiza el texto de "restante" en las velas ardiendo
 * y, si alguna ha llegado a cero localmente, fuerza un refresh ya para que
 * el server confirme y se repinte como consumida.
 */
function localTick() {
  const now = Date.now();
  let needsForceRefresh = false;
  document.querySelectorAll('.gallery-item[data-finished="0"]').forEach((el) => {
    const finishesAt = parseInt(el.dataset.finishesAt, 10);
    const remainingMs = Math.max(0, finishesAt - now);
    const remEl = el.querySelector(".remaining");
    if (remEl) remEl.textContent = formatRemaining(remainingMs);
    if (remainingMs <= 0) needsForceRefresh = true;
  });
  if (needsForceRefresh && now - lastFetchAt > 1500) refresh();
}

/* ── Helpers ──────────────────────────────────────────────────────────── */

const MONTHS_ES_SHORT = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];

function formatLitDateShort(ts) {
  const d = new Date(ts);
  const day = d.getDate();
  const month = MONTHS_ES_SHORT[d.getMonth()];
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const sameYear = d.getFullYear() === new Date().getFullYear();
  return sameYear
    ? `${day} ${month} · ${hh}:${mm}`
    : `${day} ${month} ${d.getFullYear()} · ${hh}:${mm}`;
}

function escapeHTML(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
