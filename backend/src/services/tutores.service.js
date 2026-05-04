const tutoresRepository = require('../repositories/tutores.repository');
const menoresRepository = require('../repositories/menores.repository');

exports.getAll = async () => {
  return await tutoresRepository.getAll();
};

exports.getById = async (id) => {
  return await tutoresRepository.getById(id);
};

exports.create = async ({ nombre, telefono, menor_id }) => {
  if (!nombre || !menor_id) {
    throw new Error('Nombre y menor_id son obligatorios');
  }

  const menor = await menoresRepository.getById(menor_id);
  if (!menor) {
    throw new Error('El menor no existe');
  }

  return await tutoresRepository.create({ nombre, telefono, menor_id });
};

exports.update = async (id, data) => {
  return await tutoresRepository.update(id, data);
};

exports.remove = async (id) => {
  return await tutoresRepository.remove(id);
};
