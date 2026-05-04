const express = require('express');
const router = express.Router();
const asistenciasController = require('../controllers/asistencias.controller');

router.post('/', asistenciasController.create);
router.get('/', asistenciasController.getByGrupo);

module.exports = router;
