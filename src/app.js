/**
 * Aplicación Express: middlewares globales y montaje de rutas.
 */
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const config = require('./config');
const routes = require('./routes');
const { notFound } = require('./middlewares/notFound');
const { errorHandler } = require('./middlewares/errorHandler');
const { setupSwagger } = require('./docs/swagger');

const app = express();

// Seguridad: headers HTTP
app.use(helmet());

// CORS
app.use(cors());

// Compresión de respuestas
app.use(compression());

// Logging
const logFormat = config.env === 'production' ? 'combined' : 'dev';
app.use(morgan(logFormat));

// Rate limiting
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  message: {
    error: {
      message: 'Too many requests, please try again later.',
      code: 'RATE_LIMIT_EXCEEDED',
      status: 429,
    },
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Body parsing (para futuros endpoints POST)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas API
app.use('/api', routes);

// Documentación Swagger
setupSwagger(app, '/api-docs');

// Raíz: redirección a docs o mensaje
app.get('/', (_req, res) => {
  res.redirect('/api-docs');
});

// 404
app.use(notFound);

// Manejo centralizado de errores
app.use(errorHandler);

module.exports = app;
