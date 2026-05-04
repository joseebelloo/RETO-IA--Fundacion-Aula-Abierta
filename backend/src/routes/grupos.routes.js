const express = require('express');
const router = express.Router();
const gruposController = require('../controllers/grupos.controller');

router.get('/', gruposController.getAll);
router.get('/:id', gruposController.getById);
router.post('/', gruposController.create);
router.put('/:id', gruposController.update);
router.delete('/:id', gruposController.remove);

// Ocupación
router.get('/:id/ocupacion', gruposController.getOcupacion);

module.exports = router;
