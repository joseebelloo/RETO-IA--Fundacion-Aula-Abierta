const menoresRepository = require('../repositories/menores.repository');

exports.getAll = async () => {
  return await menoresRepository.getAll();
};

exports.getById = async (id) => {
  return await menoresRepository.getById(id);
};

exports.create = async ({ nombre, fecha_nacimiento }) => {
  if (!nombre) {
    throw new Error('El nombre es obligatorio');
  }

  return await menoresRepository.create({ nombre, fecha_nacimiento });
};

exports.update = async (id, data) => {
  return await menoresRepository.update(id, data);
};

exports.remove = async (id) => {
  return await menoresRepository.remove(id);
};
