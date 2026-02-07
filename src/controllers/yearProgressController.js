/**
 * Controlador para el endpoint de progreso del año.
 */
const { getYearProgress } = require('../utils/yearProgress');

/**
 * GET /api/year-progress
 * Retorna el progreso del año actual basado en la fecha del servidor.
 */
function getProgress(_req, res, next) {
  try {
    const result = getYearProgress(new Date());
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getProgress,
};
