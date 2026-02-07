/**
 * Controlador para el health check de la API.
 */

/**
 * GET /api/health
 * Health check para verificar que la API está funcionando.
 */
function getHealth(_req, res) {
  res.status(200).json({
    status: 'ok',
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
}

module.exports = {
  getHealth,
};
