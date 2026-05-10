document.getElementById("header").innerHTML = renderHeader("home");
document.getElementById("footer").innerHTML = renderFooter();

const params = new URLSearchParams(location.search);
const candleId = params.get("id");
const isNewlyLit = params.get("new") === "1";

let pollTimer = null;
let countdownTimer = null;
let lastFetched = null; // candle hidratado más reciente

if (!candleId) {
  document.getElementById("content").innerHTML = `
    <div class="empty">
      <h2>Falta el id de la vela</h2>
      <a class="btn" href="/index.html">Encender una</a>
    </div>`;
} else {
  start();
}

async function start() {
  await refresh(true);
  // Polling cada 10s para sincronizar progreso (el server es la fuente de verdad)
  pollTimer = setInterval(refresh, 10000);
  // Tick local cada segundo para countdown fluido
  countdownTimer = setInterval(localTick, 1000);
}

async function refresh(initial = false) {
  try {
    const data = await api(`/api/candles/${candleId}`);
    lastFetched = { ...data.candle, _fetchedAt: Date.now() };
    if (initial) renderShell();
    syncFromServer();
  } catch (err) {
    if (initial) {
      document.getElementById("content").innerHTML = `
        <div class="empty">
          <h2>Vela no encontrada</h2>
          <p>${err.message}</p>
          <a class="btn" href="/index.html">Encender otra</a>
        </div>`;
    }
  }
}

function renderShell() {
  const c = lastFetched;
  const url = location.origin + "/view.html?id=" + c.id;
  const shareText = `He encendido una ${c.type.name.toLowerCase()} con una petición. Acompáñame: `;

  const fsButton = c.finished
    ? ""
    : `<button type="button" class="btn btn-ghost fullscreen-toggle" id="btn-fullscreen">Pantalla completa</button>`;

  document.getElementById("content").innerHTML = `
    <button type="button" class="fullscreen-exit" id="btn-fullscreen-exit" aria-label="Salir de pantalla completa">Salir</button>
    <div class="view-wrap">
      <div class="view-candle" id="view-candle">
        <div id="candle-figure-host">${candleHTML(c, { width: 200, height: 340 })}</div>
        <div class="countdown" id="countdown">${formatRemaining(c.remainingMs)}</div>
        <div><small id="countdown-label">${c.finished ? "Vela consumida" : "Tiempo restante"}</small></div>
        <div class="progress-bar"><div class="progress-fill" id="progress-fill" style="width: ${(c.progress * 100).toFixed(2)}%"></div></div>
        ${fsButton}
      </div>

      <div class="view-info">
        <h1>${c.type.name}</h1>
        <div class="lit-by">Encendida por <strong>${escapeHTML(c.name)}</strong> · ${formatLitDate(c.litAt)}</div>
        <blockquote class="petition">${escapeHTML(c.petition)}</blockquote>
        <div class="meta">
          <span>🕯️ ${c.type.format}</span>
          <span>⏱️ ${formatDuration(c.durationHours)}</span>
          <span>${c.isPublic ? "🌐 Pública" : "🔒 Privada"}</span>
        </div>

        <h3 style="font-size: 14px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-faint); margin: 0 0 12px;">Comparte la vela</h3>
        <div class="share">
          <a class="btn btn-ghost" target="_blank" rel="noopener"
             href="https://wa.me/?text=${encodeURIComponent(shareText + url)}">WhatsApp</a>
          <a class="btn btn-ghost" target="_blank" rel="noopener"
             href="https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(shareText)}">Telegram</a>
          <a class="btn btn-ghost" target="_blank" rel="noopener"
             href="https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}">X / Twitter</a>
          <button class="btn btn-ghost" id="btn-copy">Copiar enlace</button>
        </div>
      </div>
    </div>

    <div id="result-host"></div>
  `;

  document.getElementById("btn-copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(url);
      const btn = document.getElementById("btn-copy");
      const original = btn.textContent;
      btn.textContent = "¡Copiado!";
      setTimeout(() => (btn.textContent = original), 1500);
    } catch (e) {
      alert("No se pudo copiar. Copia manualmente: " + url);
    }
  });

  // Pantalla completa
  const fsBtn = document.getElementById("btn-fullscreen");
  if (fsBtn) fsBtn.addEventListener("click", () => setFullscreen(true));
  document
    .getElementById("btn-fullscreen-exit")
    .addEventListener("click", () => setFullscreen(false));

  if (isNewlyLit) {
    // pequeña animación de confeti opcional — basta con un toast
    showToast("🕯️ Vela encendida. Tu petición ha sido elevada.");
  }
}

function syncFromServer() {
  if (!lastFetched) return;
  const c = lastFetched;

  // Actualizar visual de la vela
  const figure = document.querySelector("#candle-figure-host .candle-figure");
  if (figure) {
    const remaining = Math.max(0, 1 - c.progress);
    const frac = c.finished ? 0 : Math.max(0.02, remaining);
    figure.style.setProperty("--wax-frac", frac.toFixed(4));
    if (c.finished) {
      // si estábamos en fullscreen, salimos antes de pintar el resultado
      if (isFullscreen) setFullscreen(false);
      // ocultar el botón de pantalla completa (ya no aplica)
      const fsBtn = document.getElementById("btn-fullscreen");
      if (fsBtn) fsBtn.remove();
      // repintar para mostrar la forma final
      document.getElementById("candle-figure-host").innerHTML = candleHTML(c, { width: 200, height: 340 });
      revealResult(c);
      stopPolling();
    }
  }

  const fill = document.getElementById("progress-fill");
  if (fill) fill.style.width = Math.min(100, c.progress * 100).toFixed(2) + "%";

  const cd = document.getElementById("countdown");
  if (cd) cd.textContent = formatRemaining(c.remainingMs);
  const cdl = document.getElementById("countdown-label");
  if (cdl) cdl.textContent = c.finished ? "Vela consumida" : "Tiempo restante";
}

function localTick() {
  // Estima el tiempo restante entre polls usando la marca local
  if (!lastFetched || lastFetched.finished) return;
  const sinceFetch = Date.now() - lastFetched._fetchedAt;
  const remaining = Math.max(0, lastFetched.remainingMs - sinceFetch);
  const cd = document.getElementById("countdown");
  if (cd) cd.textContent = formatRemaining(remaining);

  // Actualizar progress bar y altura de cera de forma suave
  const total = lastFetched.totalMs;
  const liveProgress = Math.min(1, (lastFetched.progress * total + sinceFetch) / total);
  const fill = document.getElementById("progress-fill");
  if (fill) fill.style.width = (liveProgress * 100).toFixed(2) + "%";
  const figure = document.querySelector("#candle-figure-host .candle-figure");
  if (figure) {
    const frac = Math.max(0.02, 1 - liveProgress);
    figure.style.setProperty("--wax-frac", frac.toFixed(4));
  }

  if (remaining <= 0) {
    // forzar refresh ya
    refresh();
  }
}

function revealResult(c) {
  if (!c.shape) return;
  const host = document.getElementById("result-host");
  if (host.dataset.rendered === "1") return;
  host.dataset.rendered = "1";

  const combined = c.combinedOmen || { omen: c.shape.omen, omenLabel: c.shape.omenLabel };

  const flameSection = c.flame
    ? `
      <div class="reading reading-${c.flame.omen}">
        <div class="reading-head">
          <span class="reading-icon" aria-hidden="true">🔥</span>
          <div>
            <div class="reading-kicker">Mensaje de la llama</div>
            <h4>${c.flame.name}</h4>
          </div>
          <span class="reading-omen">${c.flame.omenLabel}</span>
        </div>
        <p>${c.flame.meaning}</p>
      </div>`
    : "";

  const smokeSection = c.smoke
    ? `
      <div class="reading reading-${c.smoke.omen}">
        <div class="reading-head">
          <span class="reading-icon" aria-hidden="true">💨</span>
          <div>
            <div class="reading-kicker">Mensaje del humo</div>
            <h4>${c.smoke.name}</h4>
          </div>
          <span class="reading-omen">${c.smoke.omenLabel}</span>
        </div>
        <p>${c.smoke.meaning}</p>
      </div>`
    : "";

  const shapeSection = `
    <div class="reading reading-${c.shape.omen} reading-shape">
      <div class="reading-head">
        <span class="reading-icon" aria-hidden="true">🕯️</span>
        <div>
          <div class="reading-kicker">Lectura de la cera</div>
          <h4>${c.shape.name}</h4>
        </div>
        <span class="reading-omen">${c.shape.omenLabel}</span>
      </div>
      <p>${c.shape.meaning}</p>
    </div>`;

  host.innerHTML = `
    <div class="result-card">
      <div class="omen-tag">${combined.omenLabel}</div>
      <div class="shape-display"><svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">${c.shape.svg}</svg></div>
      <h2>La cera ha formado: ${c.shape.name}</h2>

      <div class="readings">
        ${shapeSection}
        ${flameSection}
        ${smokeSection}
      </div>

      <div class="combined-note">
        Cera, llama y humo se han combinado en un único augurio:
        <strong>${combined.omenLabel.toLowerCase()}</strong>.
      </div>

      <div style="margin-top: 28px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <a class="btn" href="/index.html">Encender otra vela</a>
        <a class="btn btn-ghost" href="/gallery.html">Ver peticiones públicas</a>
      </div>
    </div>
  `;
}

function stopPolling() {
  if (pollTimer) clearInterval(pollTimer);
  if (countdownTimer) clearInterval(countdownTimer);
  pollTimer = countdownTimer = null;
}

/* ── Pantalla completa ─────────────────────────────────────────────────── */

let isFullscreen = false;

/** Calcula el tamaño de la vela en fullscreen preservando ratio (~0.59). */
function fullscreenCandleDims() {
  const ratio = 200 / 340; // ancho/alto base
  const maxW = window.innerWidth * 0.72;
  // dejar sitio para countdown + progressbar + padding (~180px)
  const maxH = window.innerHeight - 220;
  let w, h;
  if (maxW / ratio < maxH) {
    w = Math.min(maxW, 380);
    h = w / ratio;
  } else {
    h = Math.min(maxH, 620);
    w = h * ratio;
  }
  return { width: Math.round(w), height: Math.round(h) };
}

function setFullscreen(on) {
  if (on === isFullscreen) return;
  // Sólo bloqueamos ENTRAR si la vela ya terminó. Salir siempre debe poder
  // hacerse — incluso si la vela acaba de consumirse mientras estábamos
  // dentro del modo pantalla completa.
  if (on && (!lastFetched || lastFetched.finished)) return;
  isFullscreen = on;
  const vc = document.getElementById("view-candle");
  document.body.classList.toggle("fullscreen-mode", on);
  if (vc) vc.classList.toggle("fullscreen", on);
  // re-renderizamos la vela con tamaño adaptado
  const dims = on ? fullscreenCandleDims() : { width: 200, height: 340 };
  const host = document.getElementById("candle-figure-host");
  if (host) host.innerHTML = candleHTML(lastFetched, dims);
}

// ESC para salir
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isFullscreen) setFullscreen(false);
});

// Reajustar tamaño en resize/rotación
window.addEventListener("resize", () => {
  if (isFullscreen && lastFetched && !lastFetched.finished) {
    const host = document.getElementById("candle-figure-host");
    if (host) host.innerHTML = candleHTML(lastFetched, fullscreenCandleDims());
  }
});

function showToast(msg) {
  const t = document.createElement("div");
  t.textContent = msg;
  t.style.cssText = `
    position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
    background: var(--bg-2); border: 1px solid var(--gold); color: var(--ink);
    padding: 14px 24px; border-radius: 999px; font-family: var(--serif); font-size: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.4); z-index: 200; animation: result-reveal 0.5s ease-out;`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4000);
}

function escapeHTML(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatLitDate(ts) {
  const d = new Date(ts);
  const sameYear = d.getFullYear() === new Date().getFullYear();
  const opts = sameYear
    ? { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }
    : { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" };
  return d.toLocaleDateString("es-ES", opts);
}
