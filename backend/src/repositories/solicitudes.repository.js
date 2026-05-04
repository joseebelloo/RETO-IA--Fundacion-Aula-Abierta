const db = require('../database/database');

exports.getAll = () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM solicitudes', [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

exports.getById = (id) => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM solicitudes WHERE id = ?', [id], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

exports.create = ({ menor_id, estado }) => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO solicitudes (menor_id, estado) VALUES (?, ?)',
      [menor_id, estado || 'pendiente'],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, menor_id, estado: estado || 'pendiente' });
      }
    );
  });
};

exports.update = (id, { menor_id, estado }) => {
  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE solicitudes SET menor_id = ?, estado = ? WHERE id = ?',
      [menor_id, estado, id],
      function (err) {
        if (err) reject(err);
        else if (this.changes === 0) resolve(null);
        else resolve({ id, menor_id, estado });
      }
    );
  });
};

exports.remove = (id) => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM solicitudes WHERE id = ?', [id], function (err) {
      if (err) reject(err);
      else resolve(this.changes > 0);
    });
  });
};

exports.createAsignacion = ({ solicitud_id, grupo_id }) => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO asignaciones (solicitud_id, grupo_id) VALUES (?, ?)',
      [solicitud_id, grupo_id],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, solicitud_id, grupo_id });
      }
    );
  });
};
