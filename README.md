# 🕯️ Velario — App Web de Velas Espirituales

Web app para encender velas digitales con peticiones espirituales. Cada vela tiene su significado tradicional, dura el tiempo real que tardaría en consumirse, y al terminar deja una **forma aleatoria de cera** (ceromancia) con su interpretación.

---

## 📁 Estructura

```
APP VELAS/
├── backend/         # API Node.js + Express
│   ├── server.js
│   ├── db.js        # Almacenamiento JSON (sin dependencias nativas)
│   ├── data/
│   │   ├── candles.js   # Catálogo de velas + significados
│   │   └── shapes.js    # Formas de cera + significados (ceromancia)
│   └── store/       # Datos persistidos (se crea al arrancar)
└── frontend/        # HTML + CSS + JS vanilla
    ├── index.html       # Catálogo de velas
    ├── light.html       # Encender una vela
    ├── view.html        # Ver vela ardiendo / resultado
    ├── gallery.html     # Galería pública de peticiones
    ├── css/styles.css
    └── js/*.js
```

---

## 🚀 Cómo arrancar

```bash
cd backend
npm install
npm start
```

El servidor corre en **http://localhost:3000** y sirve también el frontend.

### Modo demo (tiempos acelerados)

Por defecto, las velas duran lo que durarían en la realidad (6h, 24h, 7 días…). Para acelerar y probar:

```bash
TIME_SCALE=120 npm start    # 1 minuto real = 2 horas de vela
TIME_SCALE=600 npm start    # 1 minuto real = 10 horas (una vela votiva en ~36s)
```

---

## 🔮 Funcionalidades

- **12 tipos de vela** con colores y significados tradicionales reales (blanca, roja, verde, negra, dorada…)
- **Peticiones personalizadas** que se atan a la vela
- **Tiempo real de combustión** según el tipo (votiva 6h, novena 7 días, etc.)
- **Compartir por WhatsApp / Telegram / X** con link directo a la vela
- **Pago simulado** (sustituible por Stripe / PayPal)
- **Animación de llama y consumo de cera** en CSS
- **Forma aleatoria de cera al final** (16 formas con interpretación)
- **Petición pública u oculta** — la galería sólo muestra las públicas
- **Persistencia**: aunque cierres la pestaña, la vela sigue ardiendo en el servidor

---

## 🛠️ Stack

- **Backend**: Node.js + Express, almacenamiento en JSON (cero dependencias nativas, fácil de migrar a Postgres/Supabase)
- **Frontend**: HTML + CSS + JavaScript vanilla (sin build tools)
- **Pago**: mock — listo para conectar Stripe Checkout

---

## 🔌 API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/candle-types` | Catálogo de velas |
| GET | `/api/shapes` | Todas las formas de ceromancia |
| POST | `/api/candles` | Encender una vela |
| GET | `/api/candles/:id` | Estado de una vela (incluye progreso y forma final si terminó) |
| GET | `/api/candles?public=1` | Galería pública |

---

## 📜 Licencia

Proyecto personal. Adapta como quieras.
