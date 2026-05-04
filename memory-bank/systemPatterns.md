# System Patterns

## Arquitectura general
Aplicación web con frontend separado y backend API REST.

## Backend
Organización por capas:
- routes
- controllers
- services
- repositories

## Frontend
Pantallas simples para:
- Menores y tutores
- Solicitudes
- Grupos y sedes
- Asistencia

## Reglas principales
- Una solicitud puede estar pendiente, aceptada, en lista de espera o rechazada.
- Una solicitud aceptada puede asignarse a un grupo.
- Un grupo no puede superar su capacidad máxima.
- La asistencia se registra por menor, grupo y fecha.