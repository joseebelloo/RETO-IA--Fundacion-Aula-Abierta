# Frontend - Fundación Aula Abierta (MVP)

Frontend desarrollado con Angular.

## Requisitos

- Node.js
- Angular CLI

Instalar Angular CLI (si no está instalada):

```bash
npm install -g @angular/cli
```

## Crear proyecto Angular directamente en la carpeta frontend/

Desde la raíz del proyecto:

```bash
cd frontend
ng new . --routing --style=css
```

Esto generará directamente:

frontend/
- src/
- angular.json
- package.json
- tsconfig.json
- ...

## Ejecución

Desde la carpeta frontend:

```bash
npm install
ng serve
```

Disponible en:

http://localhost:4200

En esta fase solo se genera la estructura base Angular. Las pantallas del MVP se implementarán posteriormente.
