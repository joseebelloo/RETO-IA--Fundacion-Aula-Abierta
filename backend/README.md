# Backend - Fundación Aula Abierta (MVP)

Backend desarrollado con **Node.js + Express + SQLite**.

---

# 1️⃣ Requisitos previos

- Node.js instalado.
- npm instalado.
- Terminal recomendada:
  - CMD
  - PowerShell
  - Terminal integrada de VSCode

---

# 2️⃣ Instalación

Desde la carpeta `backend`:

```bash
npm install
```

### ⚠ Nota para PowerShell (Windows)

Si aparece un error relacionado con la política de ejecución de scripts (`npm.ps1`), ejecutar:

```bash
npm.cmd install
```

---

# 3️⃣ Ejecución

Comando general:

```bash
npm start
```

En PowerShell (si hay problema con scripts):

```bash
npm.cmd start
```

El servidor se iniciará en:

```
http://localhost:3000
```

---

# 4️⃣ Endpoint de comprobación

Probar en navegador o con PowerShell:

```
GET http://localhost:3000/api/health
```

Respuesta esperada:

```json
{ "message": "API and database OK" }
```

---

# 5️⃣ Pruebas manuales básicas (PowerShell)

Se recomienda usar **Invoke-RestMethod** en PowerShell.

---

## ✅ Crear una sede

```powershell
$body = @{
  nombre = "Sede Centro"
  direccion = "Calle Mayor 1"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/sedes" -Method POST -ContentType "application/json" -Body $body
```

---

## ✅ Listar sedes

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/sedes" -Method GET
```

---

## ✅ Crear un grupo

```powershell
$body = @{
  nombre = "Grupo A"
  sede_id = 1
  capacidad = 2
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/grupos" -Method POST -ContentType "application/json" -Body $body
```

---

## ✅ Listar grupos

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/grupos" -Method GET
```

---

## ✅ Consultar ocupación de un grupo

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/grupos/1/ocupacion" -Method GET
```

---

# ⚠ Nota sobre curl en PowerShell

En PowerShell, el comando `curl` puede interpretar incorrectamente las comillas del JSON y provocar errores en las peticiones.

Por este motivo, se recomienda utilizar:

```
Invoke-RestMethod
```

para las pruebas manuales del backend.

---

✅ El backend está listo para ejecutarse localmente y probarse mediante PowerShell.
