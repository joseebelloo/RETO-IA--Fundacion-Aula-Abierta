# Propuesta Técnica  
Fundación Aula Abierta - MVP Gestión de Inscripciones

## 1. Arquitectura general

El sistema implementado sigue una arquitectura sencilla cliente‑servidor:

- **Frontend:** Angular
- **Backend:** Node.js + Express
- **Base de datos:** SQLite

Separación clara entre:

- Capa de presentación (frontend)
- API REST (backend)
- Persistencia de datos (SQLite)

---

## 2. Backend

### Tecnologías
- Node.js
- Express
- SQLite

### Características

- API REST estructurada bajo `/api`.
- Control de reglas de negocio en backend.
- Validación básica de estados de solicitud.
- Control de capacidad máxima de grupos.
- Cálculo dinámico de ocupación.
- Tests automatizados con Jest + Supertest.

### Tests

Los tests se ejecutan desde:

```bash
cd backend
npm.cmd test
```

Cubren:

- Health check
- Sedes
- Grupos
- Ocupación
- Solicitudes
- Asignación con control de capacidad
- Asistencia

---

## 3. Frontend

### Tecnologías
- Angular
- TypeScript
- HttpClient

### Características

- Navegación por rutas:
  - Dashboard
  - Menores
  - Solicitudes
  - Asistencia
- Consumo de API REST.
- Formularios simples con validación básica.
- Diseño ligero y profesional.
- Interfaz validada manualmente.

---

## 4. Base de datos

SQLite utilizada por:

- Simplicidad.
- Fácil despliegue local.
- No requiere servidor adicional.

Estructura principal:

- sedes
- grupos
- menores
- tutores
- solicitudes
- asignaciones
- asistencias

---

## 5. Justificación técnica

Se priorizó:

- Simplicidad.
- Claridad arquitectónica.
- Separación de responsabilidades.
- Facilidad de ejecución local.
- Testabilidad.

No se incluyeron:

- Autenticación.
- Gestión de roles.
- Microservicios.
- Arquitectura compleja.

El objetivo fue entregar un MVP funcional y demostrable.

---

## 6. Estado final

✅ Backend funcional  
✅ Frontend funcional  
✅ Tests automatizados  
✅ Flujo completo validado  
✅ Documentación actualizada  
✅ Capturas disponibles en `docs/screenshots/`
