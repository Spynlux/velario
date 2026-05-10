# Deploy de Velario en el VPS

Servidor: Contabo + Docker + Caddy como reverse proxy.
URL: `https://velario.vendemelo.es`

## Una sola vez (primera instalación)

### 1. Clonar el repo en `/opt/velario`

```bash
sudo mkdir -p /opt/velario
sudo chown $USER:$USER /opt/velario
cd /opt/velario
git clone https://github.com/<TU_USUARIO>/<TU_REPO>.git .
```

### 2. Levantar el contenedor

```bash
cd /opt/velario
docker compose up -d --build
```

Verifica que está vivo:

```bash
docker ps | grep velario
docker logs velario --tail 20
```

Debes ver:

```
🕯️  Velario corriendo en http://localhost:3000
```

### 3. Añadir el bloque a Caddy

Edita `/opt/n8n/Caddyfile` y añade al final:

```
velario.vendemelo.es {
  reverse_proxy velario:3000
}
```

Recarga Caddy **sin reiniciar** (n8n, flowise, mcp-gmail siguen vivos):

```bash
docker exec caddy caddy reload --config /etc/caddy/Caddyfile
```

### 4. Smoke test

Abre `https://velario.vendemelo.es` en el navegador. Caddy obtiene el certificado SSL automáticamente en la primera petición (Let's Encrypt). Crea una vela, refresca, verifica que persiste.

---

## Actualizar a una nueva versión

Cada vez que pusheas a GitHub:

```bash
cd /opt/velario
git pull
docker compose up -d --build
```

El JSON `./store/candles.json` no se toca — está en volumen separado.

---

## Logs y debug

```bash
# Logs en tiempo real
docker logs -f velario

# Reiniciar solo Velario
docker compose restart velario

# Recargar Caddy si tocas el Caddyfile
docker exec caddy caddy reload --config /etc/caddy/Caddyfile

# Inspeccionar el JSON de velas
cat /opt/velario/store/candles.json | jq .
```

---

## Estructura en el VPS

```
/opt/velario/
├── Dockerfile          # build de la imagen
├── docker-compose.yml  # definición del servicio
├── DEPLOY.md           # este documento
├── README.md
├── backend/            # Node + datos estáticos (catálogo de velas, formas, etc.)
├── frontend/           # HTML/CSS/JS
└── store/              # ← volumen persistente (creado en el primer arranque, no en git)
    └── candles.json
```

---

## Backup manual del JSON (cuando quieras)

```bash
# Snapshot puntual
sudo cp /opt/velario/store/candles.json /root/backups/candles-$(date +%Y%m%d-%H%M).json

# Cron diario (futuro, opcional)
# 0 4 * * * cp /opt/velario/store/candles.json /root/backups/candles-$(date +\%Y\%m\%d).json
```

---

## Variables de entorno disponibles

| Variable | Default | Descripción |
|---|---|---|
| `PORT` | `3000` | Puerto interno del contenedor (no se expone al host) |
| `TIME_SCALE` | `1` | Acelerador de combustión. `1` = tiempo real (una vela votiva tarda 6 h en consumirse). `60` = 1 min real ≈ 1 h de vela (útil para debug, no usar en prod) |

Se editan en `docker-compose.yml`. Aplicar cambios:

```bash
docker compose up -d
```
