# Velario — imagen de despliegue
#
# Node 20 LTS sobre Alpine: ligero (~150 MB) y bien soportado.
# Sigue el patrón de los otros servicios containerizados del VPS.

FROM node:20-alpine

WORKDIR /app

# Copiamos primero los manifests para aprovechar la caché de capas Docker.
# Si solo cambia código de la app, no se reinstalan las dependencias.
COPY backend/package*.json ./backend/

RUN cd backend \
 && npm install --omit=dev \
 && npm cache clean --force

# Copiamos el resto del código (backend + frontend, ambos los sirve Express)
COPY backend ./backend
COPY frontend ./frontend

WORKDIR /app/backend

# Puerto interno del contenedor. Caddy lo alcanza por DNS Docker
# (`velario:3000`), no se expone al host.
EXPOSE 3000

ENV PORT=3000 \
    NODE_ENV=production

CMD ["node", "server.js"]
