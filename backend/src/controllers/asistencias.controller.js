const asistenciasService = require('../services/asistencias.service');

exports.create = async (req, res) => {
  try {
    const asistencia = await asistenciasService.create(req.body);
    res.status(201).json(asistencia);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getByGrupo = async (req, res) => {
  try {
    const { grupoId } = req.query;
    const asistencias = await asistenciasService.getByGrupo(grupoId);
    res.json(asistencias);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
