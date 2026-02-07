# Build stage no requerido (Node puro). Imagen final ligera.
FROM node:20-alpine AS base

WORKDIR /app

# Dependencias de producción
COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci --omit=dev; else npm install --omit=dev; fi && npm cache clean --force

# Código de la aplicación
COPY server.js ./
COPY src ./src

# Usuario no root
RUN addgroup -g 1001 -S nodejs && adduser -S nodejs -u 1001
RUN chown -R nodejs:nodejs /app
USER nodejs

EXPOSE 3000

ENV NODE_ENV=production
ENV PORT=3000

CMD ["node", "server.js"]
