const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'aula-abierta.db');

const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  // Sedes
  db.run(`
    CREATE TABLE IF NOT EXISTS sedes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      direccion TEXT
    )
  `);

  // Grupos
  db.run(`
    CREATE TABLE IF NOT EXISTS grupos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      sede_id INTEGER NOT NULL,
      capacidad INTEGER NOT NULL,
      FOREIGN KEY (sede_id) REFERENCES sedes(id)
    )
  `);

  // Menores
  db.run(`
    CREATE TABLE IF NOT EXISTS menores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      fecha_nacimiento TEXT
    )
  `);

  // Tutores
  db.run(`
    CREATE TABLE IF NOT EXISTS tutores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      telefono TEXT,
      menor_id INTEGER NOT NULL,
      FOREIGN KEY (menor_id) REFERENCES menores(id)
    )
  `);

  // Solicitudes
  db.run(`
    CREATE TABLE IF NOT EXISTS solicitudes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      menor_id INTEGER NOT NULL,
      estado TEXT NOT NULL DEFAULT 'pendiente',
      FOREIGN KEY (menor_id) REFERENCES menores(id)
    )
  `);

  // Asignaciones
  db.run(`
    CREATE TABLE IF NOT EXISTS asignaciones (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      solicitud_id INTEGER NOT NULL,
      grupo_id INTEGER NOT NULL,
      FOREIGN KEY (solicitud_id) REFERENCES solicitudes(id),
      FOREIGN KEY (grupo_id) REFERENCES grupos(id)
    )
  `);

  // Asistencias
  db.run(`
    CREATE TABLE IF NOT EXISTS asistencias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      grupo_id INTEGER NOT NULL,
      menor_id INTEGER NOT NULL,
      fecha TEXT NOT NULL,
      presente INTEGER NOT NULL,
      FOREIGN KEY (grupo_id) REFERENCES grupos(id),
      FOREIGN KEY (menor_id) REFERENCES menores(id)
    )
  `);
});

module.exports = db;
