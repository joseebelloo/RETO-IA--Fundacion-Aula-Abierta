const db = require('../database/database');

exports.create = ({ grupo_id, menor_id, fecha, presente }) => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO asistencias (grupo_id, menor_id, fecha, presente) VALUES (?, ?, ?, ?)',
      [grupo_id, menor_id, fecha, presente ? 1 : 0],
      function (err) {
        if (err) reject(err);
        else resolve({
          id: this.lastID,
          grupo_id,
          menor_id,
          fecha,
          presente
        });
      }
    );
  });
};

exports.getByGrupo = (grupoId) => {
  return new Promise((resolve, reject) => {
    db.all(
      'SELECT * FROM asistencias WHERE grupo_id = ?',
      [grupoId],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};
