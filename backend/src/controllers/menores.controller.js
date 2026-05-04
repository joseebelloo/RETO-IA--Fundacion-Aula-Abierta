const menoresService = require('../services/menores.service');

exports.getAll = async (req, res) => {
  try {
    const menores = await menoresService.getAll();
    res.json(menores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const menor = await menoresService.getById(req.params.id);
    if (!menor) return res.status(404).json({ message: 'Menor no encontrado' });
    res.json(menor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const menor = await menoresService.create(req.body);
    res.status(201).json(menor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const updated = await menoresService.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Menor no encontrado' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const deleted = await menoresService.remove(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Menor no encontrado' });
    res.json({ message: 'Menor eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
