# Análisis Funcional y Requisitos  
Fundación Aula Abierta - MVP Gestión de Inscripciones

## 1. Objetivo del sistema

Desarrollar una aplicación interna que permita gestionar de forma digital el proceso de:

- Inscripción de menores.
- Asignación a grupos con plazas limitadas.
- Seguimiento básico de asistencia.

El sistema sustituye el proceso manual basado en hojas de cálculo y comunicación dispersa.

---

## 2. Alcance del MVP implementado

El MVP desarrollado cubre:

### Gestión de entidades principales

- ✅ Sedes
- ✅ Grupos
- ✅ Menores
- ✅ Tutores
- ✅ Solicitudes
- ✅ Asignaciones
- ✅ Asistencias

---

## 3. Requisitos funcionales implementados

### 3.1 Gestión de sedes
- Crear sede.
- Listar sedes.

### 3.2 Gestión de grupos
- Crear grupo asociado a una sede.
- Definir capacidad máxima.
- Consultar ocupación (capacidad, ocupadas, disponibles).

### 3.3 Gestión de menores
- Crear menor.
- Listar menores.

### 3.4 Gestión de tutores
- Crear tutor asociado a menor.
- Listar tutores.

### 3.5 Gestión de solicitudes
- Crear solicitud.
- Cambiar estado (pendiente / aceptada / rechazada).
- Listar solicitudes.

### 3.6 Asignación a grupos
- Solo solicitudes con estado **aceptada** pueden asignarse.
- No se puede superar la capacidad máxima del grupo.
- La ocupación se actualiza tras asignación.

### 3.7 Gestión de asistencia
- Registrar asistencia por grupo y menor.
- Consultar asistencias por grupo.

---

## 4. Reglas de negocio clave

1. Una solicitud solo puede asignarse si está en estado "aceptada".
2. No se puede superar la capacidad máxima de un grupo.
3. La ocupación del grupo se calcula dinámicamente.
4. Las asistencias se registran por grupo y fecha.

---

## 5. Validación del MVP

El sistema ha sido validado mediante:

- ✅ Pruebas manuales end‑to‑end desde frontend.
- ✅ Tests automatizados backend con Jest + Supertest.
- ✅ Verificación visual mediante capturas en `docs/screenshots/`.

---

## 6. Estado final

El MVP se considera funcionalmente completo dentro del alcance definido.  
No incluye autenticación, roles ni funcionalidades avanzadas fuera del objetivo inicial.
