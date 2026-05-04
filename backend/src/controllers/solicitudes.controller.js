const solicitudesService = require('../services/solicitudes.service');

exports.getAll = async (req, res) => {
  try {
    const solicitudes = await solicitudesService.getAll();
    res.json(solicitudes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const solicitud = await solicitudesService.getById(req.params.id);
    if (!solicitud) return res.status(404).json({ message: 'Solicitud no encontrada' });
    res.json(solicitud);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const solicitud = await solicitudesService.create(req.body);
    res.status(201).json(solicitud);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const updated = await solicitudesService.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Solicitud no encontrada' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const deleted = await solicitudesService.remove(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Solicitud no encontrada' });
    res.json({ message: 'Solicitud eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.asignar = async (req, res) => {
  try {
    const { grupo_id } = req.body;
    const asignacion = await solicitudesService.asignar(req.params.id, grupo_id);
    res.status(201).json(asignacion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
