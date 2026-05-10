document.getElementById("header").innerHTML = renderHeader("home");
document.getElementById("footer").innerHTML = renderFooter();

const params = new URLSearchParams(location.search);
const typeId = params.get("type");

let selectedCandle = null;

(async function init() {
  const root = document.getElementById("content");
  try {
    const data = await api("/api/candle-types");
    selectedCandle = data.candles.find((c) => c.id === typeId);
    if (!selectedCandle) {
      root.innerHTML = `
        <div class="empty">
          <h2>Vela no encontrada</h2>
          <p>Vuelve al catálogo para elegir una.</p>
          <a class="btn" href="/index.html">Ver catálogo</a>
        </div>`;
      return;
    }
    renderForm();
  } catch (err) {
    root.innerHTML = `<div class="error">Error: ${err.message}</div>`;
  }
})();

function renderForm() {
  const c = selectedCandle;
  const fakeHydrated = { type: c, progress: 0.0, finished: false };
  const root = document.getElementById("content");
  root.innerHTML = `
    <a href="/index.html" style="font-size: 14px;">← Volver al catálogo</a>
    <div class="layout-light">
      <aside class="candle-preview">
        ${candleHTML(fakeHydrated, { width: 140, height: 230 })}
        <h2>${c.name}</h2>
        <div class="format">${c.format} · ${formatDuration(c.durationHours)}</div>
        <div class="meaning">${c.meaning}</div>
        <div class="for"><strong>Indicada para:</strong> ${c.petitionFor}</div>
      </aside>

      <section class="form-card">
        <h2>Tu petición</h2>
        <p class="lede">Escribe con calma y en presente lo que quieres pedir. Esa intención es lo que enciende la vela.</p>

        <form id="petition-form">
          <div class="field">
            <label for="petition">Petición espiritual</label>
            <textarea id="petition" name="petition" required maxlength="500"
                      placeholder="Pido por..."></textarea>
            <div class="help"><span id="char-count">0</span> / 500 caracteres</div>
          </div>

          <div class="field">
            <label for="name">Tu nombre (opcional)</label>
            <input type="text" id="name" name="name" maxlength="60" placeholder="Anónim@" />
          </div>

          <label class="checkbox-row">
            <input type="checkbox" id="public" name="public" />
            <span class="label-text">
              <strong>Mostrar petición públicamente</strong>
              <span>Aparecerá en la galería con tu nombre. Si la dejas privada, solo podrá verla quien tenga el enlace.</span>
            </span>
          </label>

          <div class="summary">
            <div class="row"><span>Vela</span><span class="v">${c.name}</span></div>
            <div class="row"><span>Tiempo de combustión</span><span class="v">${formatDuration(c.durationHours)}</span></div>
            <div class="row total"><span>Total</span><span class="v">€${c.price.toFixed(2)}</span></div>
          </div>

          <div id="error-box"></div>

          <button type="submit" class="btn btn-block">Encender vela · €${c.price.toFixed(2)}</button>
        </form>
      </section>
    </div>
  `;

  document.getElementById("petition").addEventListener("input", (e) => {
    document.getElementById("char-count").textContent = e.target.value.length;
  });

  document.getElementById("petition-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!document.getElementById("petition").value.trim()) return;
    openPay();
  });
}

function openPay() {
  document.getElementById("modal").classList.add("active");
}
function closePay() {
  document.getElementById("modal").classList.remove("active");
}

document.getElementById("btn-cancel-pay").addEventListener("click", closePay);
document.getElementById("btn-confirm-pay").addEventListener("click", async () => {
  const btn = document.getElementById("btn-confirm-pay");
  btn.disabled = true;
  btn.textContent = "Procesando...";
  const errBox = document.getElementById("error-box");
  errBox.innerHTML = "";

  try {
    const body = {
      typeId: selectedCandle.id,
      petition: document.getElementById("petition").value.trim(),
      name: document.getElementById("name").value.trim(),
      isPublic: document.getElementById("public").checked,
      // Mock: en real, esto vendría del proveedor de pago
      paymentToken: "mock_" + Math.random().toString(36).slice(2)
    };
    const result = await api("/api/candles", {
      method: "POST",
      body: JSON.stringify(body)
    });
    location.href = `/view.html?id=${result.candle.id}&new=1`;
  } catch (err) {
    errBox.innerHTML = `<div class="error">${err.message}</div>`;
    btn.disabled = false;
    btn.textContent = "Pagar y encender";
    closePay();
  }
});

// Cerrar modal con click fuera
document.getElementById("modal").addEventListener("click", (e) => {
  if (e.target.id === "modal") closePay();
});
