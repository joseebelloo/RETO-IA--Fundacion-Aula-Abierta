const express = require('express');
const cors = require('cors');
const db = require('./database/database');
const sedesRoutes = require('./routes/sedes.routes');
const gruposRoutes = require('./routes/grupos.routes');
const menoresRoutes = require('./routes/menores.routes');
const tutoresRoutes = require('./routes/tutores.routes');
const solicitudesRoutes = require('./routes/solicitudes.routes');
const asistenciasRoutes = require('./routes/asistencias.routes');

const app = express();

app.use(cors());
app.use(express.json());

// Test DB connection
app.get('/api/health', (req, res) => {
  db.get('SELECT 1', [], (err) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json({ message: 'API and database OK' });
  });
});

app.use('/api/sedes', sedesRoutes);
app.use('/api/grupos', gruposRoutes);
app.use('/api/menores', menoresRoutes);
app.use('/api/tutores', tutoresRoutes);
app.use('/api/solicitudes', solicitudesRoutes);
app.use('/api/asistencias', asistenciasRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API Fundación Aula Abierta - MVP' });
});

module.exports = app;
