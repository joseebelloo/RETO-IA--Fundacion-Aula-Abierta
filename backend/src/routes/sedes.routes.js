const express = require('express');
const router = express.Router();
const sedesController = require('../controllers/sedes.controller');

router.get('/', sedesController.getAll);
router.get('/:id', sedesController.getById);
router.post('/', sedesController.create);
router.put('/:id', sedesController.update);
router.delete('/:id', sedesController.remove);

module.exports = router;
