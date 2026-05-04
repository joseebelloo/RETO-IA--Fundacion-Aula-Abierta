const gruposRepository = require('../repositories/grupos.repository');
const sedesRepository = require('../repositories/sedes.repository');

exports.getAll = async () => {
  return await gruposRepository.getAll();
};

exports.getById = async (id) => {
  return await gruposRepository.getById(id);
};

exports.create = async ({ nombre, sede_id, capacidad }) => {
  if (!nombre || !sede_id || !capacidad) {
    throw new Error('Nombre, sede_id y capacidad son obligatorios');
  }

  const sede = await sedesRepository.getById(sede_id);
  if (!sede) {
    throw new Error('La sede no existe');
  }

  return await gruposRepository.create({ nombre, sede_id, capacidad });
};

exports.update = async (id, data) => {
  return await gruposRepository.update(id, data);
};

exports.remove = async (id) => {
  return await gruposRepository.remove(id);
};

exports.getOcupacion = async (grupoId) => {
  const grupo = await gruposRepository.getById(grupoId);
  if (!grupo) {
    throw new Error('Grupo no encontrado');
  }

  const totalAsignados = await gruposRepository.countAsignaciones(grupoId);

  return {
    grupoId: grupo.id,
    capacidad: grupo.capacidad,
    ocupadas: totalAsignados,
    disponibles: grupo.capacidad - totalAsignados
  };
};
