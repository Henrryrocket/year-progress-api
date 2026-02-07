/**
 * Middleware centralizado de manejo de errores.
 * Formato consistente de respuestas de error en JSON.
 */

const config = require('../config');

/**
 * Formatea un error para la respuesta JSON.
 * @param {Error} err
 * @param {number} defaultStatus
 * @returns {{ message: string, code: string, status: number }}
 */
function formatError(err, defaultStatus = 500) {
  const status = err.statusCode || err.status || defaultStatus;
  const code = err.code || 'INTERNAL_ERROR';
  const message = err.message || 'An unexpected error occurred';

  return {
    message,
    code: String(code).toUpperCase().replace(/\s/g, '_'),
    status: Number(status),
  };
}

/**
 * Middleware de manejo de errores (4 parámetros para que Express lo reconozca).
 */
function errorHandler(err, _req, res, _next) {
  const { status, code, message } = formatError(err);

  if (config.env !== 'test') {
    console.error('[Error]', {
      code,
      status,
      message: err.message,
      stack: err.stack,
    });
  }

  res.status(status).json({
    error: {
      message,
      code,
      status,
    },
  });
}

module.exports = { errorHandler, formatError };
