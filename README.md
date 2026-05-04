# Fundación Aula Abierta - MVP de Gestión de Inscripciones

## Estado del proyecto

✅ Backend implementado y funcionando  
✅ Frontend Angular implementado  
✅ Flujo funcional validado manualmente  
✅ Tests automatizados ejecutándose correctamente  
✅ Capturas disponibles en `docs/screenshots/`  

---

## Descripción

Aplicación interna para la gestión de:

- Sedes
- Grupos con plazas limitadas
- Menores
- Tutores
- Solicitudes de inscripción
- Asignación a grupos con control de capacidad
- Registro y consulta de asistencia

El sistema digitaliza el proceso manual de inscripción y asignación de la Fundación Aula Abierta.

---

## Tecnologías

- Backend: Node.js + Express
- Base de datos: SQLite
- Frontend: Angular
- Tests: Jest + Supertest

---

## Estructura del repositorio

```
backend/
frontend/
docs/pdf/
docs/screenshots/
memory-bank/
```

---

## Ejecución en PowerShell

### Backend

```bash
cd backend
npm.cmd install
npm.cmd start
```

Backend: http://localhost:3000  
Health check: GET /api/health

---

### Frontend

```bash
cd frontend
npm.cmd install
npm.cmd start
```

Frontend: http://localhost:4200

---

### Tests backend

```bash
cd backend
npm.cmd test
```

Los tests cubren:

- Health check
- Crear/listar sedes
- Crear grupos
- Consultar ocupación
- Crear menor y solicitud aceptada
- Asignación con control de capacidad
- Registro y consulta de asistencia

---

## Flujo de demo

1. Crear sede.
2. Crear grupo.
3. Crear menor.
4. Crear solicitud aceptada.
5. Asignar solicitud al grupo.
6. Ver ocupación del grupo.
7. Registrar asistencia.

---

## Documentación

- Documentación funcional y técnica: `docs/pdf/`
- Capturas de pantalla: `docs/screenshots/`

---

## Uso de IA

Se ha utilizado IA como apoyo para:

- Análisis del caso y definición del MVP.
- Generación de estructura del proyecto.
- Implementación incremental backend y frontend.
- Generación de tests automatizados.
- Redacción y actualización de documentación.

El sistema final ha sido validado manualmente.
