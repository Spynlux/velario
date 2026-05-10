document.getElementById("header").innerHTML = renderHeader("home");
document.getElementById("footer").innerHTML = renderFooter();

(async function loadCatalog() {
  const root = document.getElementById("catalog");
  try {
    const data = await api("/api/candle-types");
    const candles = data.candles;
    root.innerHTML = candles
      .map((c) => {
        const cardGlow = rgba(c.glow, 0.25);
        const fakeHydrated = { type: c, progress: 0.0, finished: false };
        return `
          <a class="candle-card" href="/light.html?type=${encodeURIComponent(c.id)}"
             style="--card-glow: ${cardGlow}">
            <div class="candle-mini">${candleHTML(fakeHydrated, { width: 70, height: 130 })}</div>
            <h3>${c.name}</h3>
            <div class="format">${c.format}</div>
            <div class="keywords">
              ${c.keywords.map((k) => `<span class="keyword">${k}</span>`).join("")}
            </div>
            <div class="price">
              <span class="amount">€${c.price.toFixed(2)}</span>
              <span class="duration">${formatDuration(c.durationHours)}</span>
            </div>
          </a>`;
      })
      .join("");
  } catch (err) {
    root.innerHTML = `<div class="empty">No se pudo cargar el catálogo: ${err.message}</div>`;
  }
})();
