# Year Progress API

API REST en Node.js y Express que calcula y proporciona información sobre el progreso del año actual. Considera años bisiestos y se basa en la fecha del servidor.

## Requisitos previos

- **Node.js** >= 18.x (LTS recomendado)
- **npm** >= 9

## Instalación local

```bash
git clone <url-del-repositorio>
cd year-progress
npm install
```

## Configuración de variables de entorno

Copia el archivo de ejemplo y ajusta los valores:

```bash
cp .env.example .env
```

Variables disponibles:

| Variable | Descripción | Default |
|----------|-------------|---------|
| `NODE_ENV` | Entorno: `development`, `production`, `test` | `development` |
| `PORT` | Puerto del servidor | `3000` |
| `API_VERSION` | Versión de la API (uso futuro) | `v1` |
| `RATE_LIMIT_WINDOW_MS` | Ventana del rate limit en ms (15 min = 900000) | `900000` |
| `RATE_LIMIT_MAX_REQUESTS` | Máximo de peticiones por ventana | `100` |

## Comandos disponibles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Inicia el servidor en producción |
| `npm run dev` | Inicia con nodemon (recarga en cambios) |
| `npm test` | Ejecuta los tests con Jest |
| `npm run test:coverage` | Ejecuta tests con reporte de cobertura |
| `npm run lint` | Verifica código con ESLint |

## Uso de la API

### Base URL

- Local: `http://localhost:3000`
- Documentación interactiva: `http://localhost:3000/api-docs`

### Endpoints

#### GET /api/year-progress

Devuelve el progreso del año actual.

**Respuesta 200 – Ejemplo:**

```json
{
  "percentage": 10.38,
  "elapsedDays": 38,
  "remainingDays": 328,
  "currentDate": "2024-02-07T12:00:00.000Z",
  "year": 2024
}
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `percentage` | number | Porcentaje del año transcurrido (2 decimales) |
| `elapsedDays` | number | Días transcurridos desde el 1 de enero |
| `remainingDays` | number | Días que faltan para fin de año |
| `currentDate` | string | Fecha actual en formato ISO |
| `year` | number | Año actual |

#### GET /api/health

Health check. Confirma que la API está en ejecución.

**Respuesta 200 – Ejemplo:**

```json
{
  "status": "ok",
  "message": "API is running",
  "timestamp": "2024-02-07T12:00:00.000Z"
}
```

### Formato de errores

Las respuestas de error siguen siempre esta estructura:

```json
{
  "error": {
    "message": "Descripción del error",
    "code": "ERROR_CODE",
    "status": 400
  }
}
```

Códigos habituales: `NOT_FOUND` (404), `RATE_LIMIT_EXCEEDED` (429), `VALIDATION_ERROR` (400), `INTERNAL_ERROR` (500).

## Testing

```bash
npm test
npm run test:coverage
```

Incluye:

- Tests unitarios de las funciones de progreso (años bisiestos, fechas, estructura).
- Tests de integración de los endpoints.
- Tests de manejo de errores (404, formato JSON).
- Tests del middleware de validación y del manejador de errores.

La cobertura mínima configurada es 80% en líneas, statements y funciones.

## Guía de despliegue

### Opción 1: Railway / Render / Fly.io

1. Conectar el repositorio Git al servicio.
2. Configurar variables de entorno desde el panel (usar los nombres de `.env.example`).
3. **Build:** no suele ser necesario (proyecto Node sin build).
4. **Start:** `npm start` (o `node server.js`).
5. **Health check:** GET `/api/health` cada 30–60 s.

### Opción 2: VPS (DigitalOcean, AWS EC2, etc.)

1. Instalar Node.js 18+ (por ejemplo con nvm o el repositorio oficial).
2. Clonar el repo y ejecutar `npm ci --production`.
3. **Proceso persistente con PM2:**
   ```bash
   npm install -g pm2
   pm2 start server.js --name year-progress-api
   pm2 save && pm2 startup
   ```
4. **Nginx como reverse proxy** (ejemplo para `/api` y raíz):
   ```nginx
   server {
     listen 80;
     server_name tu-dominio.com;
     location / {
       proxy_pass http://127.0.0.1:3000;
       proxy_http_version 1.1;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;
     }
   }
   ```
5. **SSL con Let's Encrypt:**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d tu-dominio.com
   ```

### Opción 3: Docker

**Build y ejecución con Docker:**

```bash
docker build -t year-progress-api .
docker run -p 3000:3000 -e NODE_ENV=production year-progress-api
```

**Con docker-compose:**

```bash
docker-compose up -d
```

La API quedará en `http://localhost:3000`. Health check: `http://localhost:3000/api/health`.

## Estructura del proyecto

```
project-root/
├── src/
│   ├── controllers/   # Lógica de endpoints
│   ├── routes/        # Definición de rutas
│   ├── middlewares/   # Errores, validación, etc.
│   ├── utils/         # Cálculo de progreso (pure functions)
│   ├── config/        # Configuración y env
│   ├── docs/          # Swagger/OpenAPI
│   └── app.js         # App Express
├── tests/
│   ├── unit/
│   └── integration/
├── docs/
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── server.js
├── Dockerfile
└── docker-compose.yml
```

## Tecnologías

- **Runtime:** Node.js
- **Framework:** Express.js
- **Validación:** Joi
- **Tests:** Jest, Supertest
- **Documentación:** Swagger (OpenAPI 3)
- **Seguridad:** Helmet, CORS, express-rate-limit
- **Otros:** dotenv, morgan, compression

## Licencia e información

- Licencia: MIT  
- Cualquier mejora o incidencia puede reportarse mediante issues o pull requests en el repositorio.
