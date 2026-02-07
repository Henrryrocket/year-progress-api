/**
 * Agregador de rutas. Monta todos los endpoints bajo /api.
 */
const express = require('express');
const yearProgressRoutes = require('./yearProgressRoutes');
const healthRoutes = require('./healthRoutes');

const router = express.Router();

router.use('/year-progress', yearProgressRoutes);
router.use('/health', healthRoutes);

module.exports = router;
