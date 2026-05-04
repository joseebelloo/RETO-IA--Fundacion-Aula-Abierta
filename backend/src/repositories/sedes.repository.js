const db = require('../database/database');

exports.getAll = () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM sedes', [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

exports.getById = (id) => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM sedes WHERE id = ?', [id], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

exports.create = ({ nombre, direccion }) => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO sedes (nombre, direccion) VALUES (?, ?)',
      [nombre, direccion],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, nombre, direccion });
      }
    );
  });
};

exports.update = (id, { nombre, direccion }) => {
  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE sedes SET nombre = ?, direccion = ? WHERE id = ?',
      [nombre, direccion, id],
      function (err) {
        if (err) reject(err);
        else if (this.changes === 0) resolve(null);
        else resolve({ id, nombre, direccion });
      }
    );
  });
};

exports.remove = (id) => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM sedes WHERE id = ?', [id], function (err) {
      if (err) reject(err);
      else resolve(this.changes > 0);
    });
  });
};
