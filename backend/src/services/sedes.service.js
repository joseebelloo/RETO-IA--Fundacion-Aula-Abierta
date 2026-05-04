const sedesRepository = require('../repositories/sedes.repository');

exports.getAll = async () => {
  return await sedesRepository.getAll();
};

exports.getById = async (id) => {
  return await sedesRepository.getById(id);
};

exports.create = async (data) => {
  return await sedesRepository.create(data);
};

exports.update = async (id, data) => {
  return await sedesRepository.update(id, data);
};

exports.remove = async (id) => {
  return await sedesRepository.remove(id);
};
