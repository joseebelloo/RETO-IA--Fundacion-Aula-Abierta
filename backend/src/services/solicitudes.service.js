const solicitudesRepository = require('../repositories/solicitudes.repository');
const menoresRepository = require('../repositories/menores.repository');
const gruposRepository = require('../repositories/grupos.repository');

exports.getAll = async () => {
  return await solicitudesRepository.getAll();
};

exports.getById = async (id) => {
  return await solicitudesRepository.getById(id);
};

exports.create = async ({ menor_id, estado }) => {
  if (!menor_id) {
    throw new Error('menor_id es obligatorio');
  }

  const menor = await menoresRepository.getById(menor_id);
  if (!menor) {
    throw new Error('El menor no existe');
  }

  return await solicitudesRepository.create({ menor_id, estado });
};

exports.update = async (id, data) => {
  return await solicitudesRepository.update(id, data);
};

exports.remove = async (id) => {
  return await solicitudesRepository.remove(id);
};

exports.asignar = async (solicitudId, grupo_id) => {
  if (!grupo_id) {
    throw new Error('grupo_id es obligatorio');
  }

  const solicitud = await solicitudesRepository.getById(solicitudId);
  if (!solicitud) {
    throw new Error('Solicitud no encontrada');
  }

  if (solicitud.estado !== 'aceptada') {
    throw new Error('Solo solicitudes aceptadas pueden asignarse');
  }

  const grupo = await gruposRepository.getById(grupo_id);
  if (!grupo) {
    throw new Error('Grupo no encontrado');
  }

  const ocupadas = await gruposRepository.countAsignaciones(grupo_id);
  if (ocupadas >= grupo.capacidad) {
    throw new Error('El grupo está completo');
  }

  return await solicitudesRepository.createAsignacion({
    solicitud_id: solicitudId,
    grupo_id
  });
};
