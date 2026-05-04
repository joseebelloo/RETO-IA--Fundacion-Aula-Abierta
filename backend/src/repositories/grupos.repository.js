const db = require('../database/database');

exports.getAll = () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM grupos', [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

exports.getById = (id) => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM grupos WHERE id = ?', [id], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

exports.create = ({ nombre, sede_id, capacidad }) => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO grupos (nombre, sede_id, capacidad) VALUES (?, ?, ?)',
      [nombre, sede_id, capacidad],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, nombre, sede_id, capacidad });
      }
    );
  });
};

exports.update = (id, { nombre, sede_id, capacidad }) => {
  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE grupos SET nombre = ?, sede_id = ?, capacidad = ? WHERE id = ?',
      [nombre, sede_id, capacidad, id],
      function (err) {
        if (err) reject(err);
        else if (this.changes === 0) resolve(null);
        else resolve({ id, nombre, sede_id, capacidad });
      }
    );
  });
};

exports.remove = (id) => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM grupos WHERE id = ?', [id], function (err) {
      if (err) reject(err);
      else resolve(this.changes > 0);
    });
  });
};

exports.countAsignaciones = (grupoId) => {
  return new Promise((resolve, reject) => {
    db.get(
      'SELECT COUNT(*) as total FROM asignaciones WHERE grupo_id = ?',
      [grupoId],
      (err, row) => {
        if (err) reject(err);
        else resolve(row.total);
      }
    );
  });
};
