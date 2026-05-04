const gruposService = require('../services/grupos.service');

exports.getAll = async (req, res) => {
  try {
    const grupos = await gruposService.getAll();
    res.json(grupos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const grupo = await gruposService.getById(req.params.id);
    if (!grupo) return res.status(404).json({ message: 'Grupo no encontrado' });
    res.json(grupo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const grupo = await gruposService.create(req.body);
    res.status(201).json(grupo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const updated = await gruposService.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Grupo no encontrado' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const deleted = await gruposService.remove(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Grupo no encontrado' });
    res.json({ message: 'Grupo eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOcupacion = async (req, res) => {
  try {
    const ocupacion = await gruposService.getOcupacion(req.params.id);
    res.json(ocupacion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
