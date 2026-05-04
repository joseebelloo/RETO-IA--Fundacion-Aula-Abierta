const db = require('../database/database');

exports.getAll = () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM menores', [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

exports.getById = (id) => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM menores WHERE id = ?', [id], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

exports.create = ({ nombre, fecha_nacimiento }) => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO menores (nombre, fecha_nacimiento) VALUES (?, ?)',
      [nombre, fecha_nacimiento],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, nombre, fecha_nacimiento });
      }
    );
  });
};

exports.update = (id, { nombre, fecha_nacimiento }) => {
  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE menores SET nombre = ?, fecha_nacimiento = ? WHERE id = ?',
      [nombre, fecha_nacimiento, id],
      function (err) {
        if (err) reject(err);
        else if (this.changes === 0) resolve(null);
        else resolve({ id, nombre, fecha_nacimiento });
      }
    );
  });
};

exports.remove = (id) => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM menores WHERE id = ?', [id], function (err) {
      if (err) reject(err);
      else resolve(this.changes > 0);
    });
  });
};
