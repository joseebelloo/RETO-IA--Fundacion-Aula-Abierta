const tutoresService = require('../services/tutores.service');

exports.getAll = async (req, res) => {
  try {
    const tutores = await tutoresService.getAll();
    res.json(tutores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const tutor = await tutoresService.getById(req.params.id);
    if (!tutor) return res.status(404).json({ message: 'Tutor no encontrado' });
    res.json(tutor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const tutor = await tutoresService.create(req.body);
    res.status(201).json(tutor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const updated = await tutoresService.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Tutor no encontrado' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const deleted = await tutoresService.remove(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Tutor no encontrado' });
    res.json({ message: 'Tutor eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
