const express = require('express');
const router = express.Router();
const menoresController = require('../controllers/menores.controller');

router.get('/', menoresController.getAll);
router.get('/:id', menoresController.getById);
router.post('/', menoresController.create);
router.put('/:id', menoresController.update);
router.delete('/:id', menoresController.remove);

module.exports = router;
