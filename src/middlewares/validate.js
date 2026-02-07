/**
 * Middleware de validación usando Joi.
 * Reutilizable para parámetros de entrada futuros.
 */

/**
 * Crea un middleware que valida el objeto indicado (body, query, params) con un schema Joi.
 * @param {Object} schema - Objeto con keys 'body', 'query', 'params' y valores Joi schema
 * @returns {Function} Middleware
 */
function validate(schema) {
  return (req, _res, next) => {
    const errors = [];
    const keys = ['body', 'query', 'params'];

    keys.forEach((key) => {
      if (schema[key]) {
        const { error } = schema[key].validate(req[key], {
          abortEarly: false,
          stripUnknown: true,
        });
        if (error) {
          errors.push(...error.details.map((d) => ({ field: key, message: d.message })));
        }
      }
    });

    if (errors.length > 0) {
      const err = new Error(errors.map((e) => e.message).join('; '));
      err.statusCode = 400;
      err.code = 'VALIDATION_ERROR';
      err.details = errors;
      return next(err);
    }

    next();
  };
}

/**
 * Middleware que sanitiza tipos en respuestas (opcional, para uso futuro).
 * Por ahora no modifica; se puede extender para validar estructura de respuestas.
 */
function validateResponse(_req, res, next) {
  const originalJson = res.json.bind(res);
  res.json = function (data) {
    if (data && typeof data === 'object' && data.error) {
      const e = data.error;
      if (typeof e.message !== 'string' || typeof e.code !== 'string' || typeof e.status !== 'number') {
        return originalJson({
          error: {
            message: e.message || 'Unknown error',
            code: e.code || 'ERROR',
            status: e.status || 500,
          },
        });
      }
    }
    return originalJson(data);
  };
  next();
}

module.exports = { validate, validateResponse };
