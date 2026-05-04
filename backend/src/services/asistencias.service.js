const asistenciasRepository = require('../repositories/asistencias.repository');
const gruposRepository = require('../repositories/grupos.repository');
const menoresRepository = require('../repositories/menores.repository');

exports.create = async ({ grupo_id, menor_id, fecha, presente }) => {
  if (!grupo_id || !menor_id || !fecha) {
    throw new Error('grupo_id, menor_id y fecha son obligatorios');
  }

  const grupo = await gruposRepository.getById(grupo_id);
  if (!grupo) {
    throw new Error('Grupo no existe');
  }

  const menor = await menoresRepository.getById(menor_id);
  if (!menor) {
    throw new Error('Menor no existe');
  }

  return await asistenciasRepository.create({
    grupo_id,
    menor_id,
    fecha,
    presente
  });
};

exports.getByGrupo = async (grupoId) => {
  if (!grupoId) {
    throw new Error('grupoId es obligatorio');
  }

  return await asistenciasRepository.getByGrupo(grupoId);
};
