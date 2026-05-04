const express = require('express');
const router = express.Router();
const solicitudesController = require('../controllers/solicitudes.controller');

router.get('/', solicitudesController.getAll);
router.get('/:id', solicitudesController.getById);
router.post('/', solicitudesController.create);
router.put('/:id', solicitudesController.update);
router.delete('/:id', solicitudesController.remove);

// Asignar solicitud a grupo
router.post('/:id/asignar', solicitudesController.asignar);

module.exports = router;
