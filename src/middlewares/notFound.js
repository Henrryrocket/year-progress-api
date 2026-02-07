/**
 * Middleware para rutas no encontradas (404).
 */
function notFound(req, _res, next) {
  const err = new Error(`Not Found: ${req.method} ${req.originalUrl}`);
  err.statusCode = 404;
  err.code = 'NOT_FOUND';
  next(err);
}

module.exports = { notFound };
