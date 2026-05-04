const request = require('supertest');
const app = require('../src/app');

let sedeId;
let grupoId;
let menorId;
let solicitudId;

describe('Backend MVP - Fundación Aula Abierta', () => {

  test('Health check', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('API and database OK');
  });

  test('Crear y listar sede', async () => {
    const create = await request(app)
      .post('/api/sedes')
      .send({ nombre: 'Sede Test', direccion: 'Calle Test 1' });

    expect(create.statusCode).toBe(201);
    sedeId = create.body.id;

    const list = await request(app).get('/api/sedes');
    expect(list.body.some(s => s.id === sedeId)).toBe(true);
  });

  test('Crear grupo y consultar ocupación', async () => {
    const create = await request(app)
      .post('/api/grupos')
      .send({ nombre: 'Grupo Test', sede_id: sedeId, capacidad: 1 });

    expect(create.statusCode).toBe(201);
    grupoId = create.body.id;

    const ocupacion = await request(app)
      .get(`/api/grupos/${grupoId}/ocupacion`);

    expect(ocupacion.statusCode).toBe(200);
    expect(ocupacion.body.capacidad).toBe(1);
    expect(ocupacion.body.ocupadas).toBe(0);
  });

  test('Crear menor y solicitud aceptada', async () => {
    const menor = await request(app)
      .post('/api/menores')
      .send({ nombre: 'Menor Test', fecha_nacimiento: '2015-01-01' });

    expect(menor.statusCode).toBe(201);
    menorId = menor.body.id;

    const solicitud = await request(app)
      .post('/api/solicitudes')
      .send({ menor_id: menorId, estado: 'aceptada' });

    expect(solicitud.statusCode).toBe(201);
    solicitudId = solicitud.body.id;
  });

  test('Asignar solicitud y controlar capacidad', async () => {
    const asignar = await request(app)
      .post(`/api/solicitudes/${solicitudId}/asignar`)
      .send({ grupo_id: grupoId });

    expect(asignar.statusCode).toBe(201);

    const ocupacion = await request(app)
      .get(`/api/grupos/${grupoId}/ocupacion`);

    expect(ocupacion.body.ocupadas).toBe(1);
    expect(ocupacion.body.disponibles).toBe(0);

    // Intentar asignar nuevamente (debe fallar por capacidad)
    const fail = await request(app)
      .post(`/api/solicitudes/${solicitudId}/asignar`)
      .send({ grupo_id: grupoId });

    expect(fail.statusCode).toBe(400);
  });

  test('Registrar y consultar asistencia', async () => {
    const asistencia = await request(app)
      .post('/api/asistencias')
      .send({
        grupo_id: grupoId,
        menor_id: menorId,
        fecha: '2026-05-04',
        presente: true
      });

    expect(asistencia.statusCode).toBe(201);

    const consulta = await request(app)
      .get(`/api/asistencias?grupoId=${grupoId}`);

    expect(consulta.statusCode).toBe(200);
    expect(consulta.body.length).toBeGreaterThan(0);
  });

});
