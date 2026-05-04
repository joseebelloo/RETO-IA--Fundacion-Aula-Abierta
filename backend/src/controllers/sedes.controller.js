const sedesService = require('../services/sedes.service');

exports.getAll = async (req, res) => {
  try {
    const sedes = await sedesService.getAll();
    res.json(sedes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const sede = await sedesService.getById(req.params.id);
    if (!sede) return res.status(404).json({ message: 'Sede no encontrada' });
    res.json(sede);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { nombre, direccion } = req.body;
    if (!nombre) {
      return res.status(400).json({ message: 'Nombre es obligatorio' });
    }
    const newSede = await sedesService.create({ nombre, direccion });
    res.status(201).json(newSede);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { nombre, direccion } = req.body;
    const updated = await sedesService.update(req.params.id, { nombre, direccion });
    if (!updated) return res.status(404).json({ message: 'Sede no encontrada' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const deleted = await sedesService.remove(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Sede no encontrada' });
    res.json({ message: 'Sede eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
