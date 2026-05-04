const db = require('../database/database');

exports.getAll = () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM tutores', [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

exports.getById = (id) => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM tutores WHERE id = ?', [id], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

exports.create = ({ nombre, telefono, menor_id }) => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO tutores (nombre, telefono, menor_id) VALUES (?, ?, ?)',
      [nombre, telefono, menor_id],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, nombre, telefono, menor_id });
      }
    );
  });
};

exports.update = (id, { nombre, telefono, menor_id }) => {
  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE tutores SET nombre = ?, telefono = ?, menor_id = ? WHERE id = ?',
      [nombre, telefono, menor_id, id],
      function (err) {
        if (err) reject(err);
        else if (this.changes === 0) resolve(null);
        else resolve({ id, nombre, telefono, menor_id });
      }
    );
  });
};

exports.remove = (id) => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM tutores WHERE id = ?', [id], function (err) {
      if (err) reject(err);
      else resolve(this.changes > 0);
    });
  });
};
