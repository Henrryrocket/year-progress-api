/**
 * Rutas del endpoint de progreso del año.
 */
const express = require('express');
const { getProgress } = require('../controllers/yearProgressController');

const router = express.Router();

router.get('/', getProgress);

module.exports = router;
