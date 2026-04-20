# Microservicios con API Gateway

## Arquitectura

```
Angular (4200)
    │
    │ /api/*  (proxy Angular dev-server)
    ▼
API Gateway (3000)
    ├─ /api/usuarios  ──► service-users    (3001)
    ├─ /api/productos ──► service-products (3002)
    └─ /api/ordenes   ──► service-orders   (3003)
```

## Prerrequisitos

- Node.js >= 18
- Angular CLI: `npm install -g @angular/cli`

---

## Instalación

### 1. Dependencias de los servicios Node

```bash
# Desde la raíz del proyecto
npm install
npm run install:all
```

### 2. Dependencias del frontend Angular

```bash
cd frontend-angular
npm install
cd ..
```

---

## Ejecución

### Opción A — Todo a la vez (backend)

```bash
# Desde la raíz — levanta Gateway + 3 microservicios en paralelo
npm run start:backend
```

Luego en otra terminal:

```bash
cd frontend-angular
ng serve
```

### Opción B — Terminal por terminal

```bash
# Terminal 1 — Gateway
cd gateway && npm start

# Terminal 2 — Usuarios
cd service-users && npm start

# Terminal 3 — Productos
cd service-products && npm start

# Terminal 4 — Órdenes
cd service-orders && npm start

# Terminal 5 — Frontend
cd frontend-angular && ng serve
```

---

## URLs

| Recurso                  | URL                              |
|--------------------------|----------------------------------|
| Frontend Angular         | http://localhost:4200            |
| API Gateway              | http://localhost:3000            |
| Usuarios (via Gateway)   | http://localhost:3000/api/usuarios  |
| Productos (via Gateway)  | http://localhost:3000/api/productos |
| Órdenes (via Gateway)    | http://localhost:3000/api/ordenes   |
| Usuarios (directo)       | http://localhost:3001/usuarios   |
| Productos (directo)      | http://localhost:3002/productos  |
| Órdenes (directo)        | http://localhost:3003/ordenes    |

---

## Flujo de una petición

1. Angular llama `GET /api/usuarios`
2. El proxy de Angular reenvía a `http://localhost:3000/api/usuarios`
3. El API Gateway recibe la petición, ejecuta el middleware de logs y reenvía a `http://localhost:3001/usuarios`
4. `service-users` responde con la lista de usuarios
5. La respuesta regresa al frontend
