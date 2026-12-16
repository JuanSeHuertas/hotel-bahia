# Hotel Bahía

Sistema de gestión hotelera: catálogo de habitaciones, inventario, reservas y recepción.
Proyecto final de Desarrollo de Software II (750021C), Universidad del Valle, sede Tuluá.

**Integrantes:** Juan Sebastián Huertas Montoya y David Santiago Peña Cotamo

**Estado:** entrega 1. Funcionan el catálogo con filtros (RF-01) y el inventario de tipos y
habitaciones (RF-04). El inventario queda abierto hasta que llegue el inicio de sesión (RF-08,
entrega 2). El reparto y lo que sigue están en [docs/plan-de-trabajo.md](docs/plan-de-trabajo.md).

## Tecnologías

| Parte | Con qué |
| --- | --- |
| Backend | NestJS 11, TypeORM y PostgreSQL 16 |
| Frontend | Angular 20 |
| Pruebas | Jest y Supertest en el backend; Jasmine y Karma en el frontend |
| Integración continua | GitHub Actions |

## Ejecutar por primera vez

Requisitos: Node.js 24, Docker y Google Chrome (para las pruebas del frontend).

1. **Base de datos**, desde la raíz:

   ```
   docker compose up -d
   ```

2. **Backend**, en una terminal:

   ```
   cd backend
   cp .env.example .env
   npm ci
   npm run bd:preparar
   npm run start:dev
   ```

   `bd:preparar` crea las tablas y carga 3 tipos y 15 habitaciones. Para comprobar que
   arrancó, abra <http://localhost:3000/health>: debe responder `{"estado":"ok","baseDatos":"ok"}`.

3. **Frontend**, en otra terminal desde la raíz:

   ```
   cd frontend
   npm ci
   npm start
   ```

   Abra <http://localhost:4200>. Deben aparecer tres tipos de habitación.

## Comprobar un cambio

Son los mismos comandos que ejecuta `ci.yml` en cada pull request.

| Comando | Backend | Frontend |
| --- | --- | --- |
| `npm run lint` | ESLint | ESLint |
| `npm test` | Pruebas unitarias | Pruebas con Chrome abierto |
| `npm run test:ci` | | Pruebas sin ventana, una sola vez |
| `npm run test:e2e` | API completa con PostgreSQL real | |
| `npm run test:cov` | Todas, y falla si la cobertura de ramas baja de 70 % | |
| `npm run build` | Construcción | Construcción |

Las pruebas e2e borran datos, así que usan otra base (`hotel_test`), que Docker crea sola.

## Base de datos

El esquema solo cambia con migraciones, en `backend/src/base-datos/migraciones`.

| Comando (en `backend`) | Qué hace |
| --- | --- |
| `npm run bd:migrar` | Aplica las migraciones pendientes |
| `npm run bd:revertir` | Deshace la última migración |
| `npm run bd:semilla` | Carga los datos iniciales si el inventario está vacío |

## API

| Ruta | Para qué |
| --- | --- |
| `GET /catalogo` | Tipos de habitación. Filtros opcionales: `entrada`, `salida`, `huespedes`, `tipoId`, `precioMin`, `precioMax` |
| `GET`, `POST /tipos-habitacion` | Listar y crear tipos |
| `GET`, `PATCH`, `DELETE /tipos-habitacion/:id` | Consultar, editar y eliminar un tipo |
| `GET`, `POST /habitaciones` | Listar (con filtros `tipoId` y `estado`) y crear habitaciones |
| `GET`, `PATCH`, `DELETE /habitaciones/:id` | Consultar, editar y eliminar una habitación |
| `GET /health` | Responde 200 si la API puede consultar su base de datos |

Con fechas, el catálogo muestra solo los tipos con habitaciones libres. No cuentan las que están en
mantenimiento ni las que tienen una reserva que se cruza; salir y entrar el mismo día no es un cruce.

## Problemas frecuentes

- **`DATABASE_URL inválida`:** falta copiar `backend/.env.example` como `backend/.env`.
- **`ECONNREFUSED` en el puerto 5433:** la base de datos no está encendida. Ejecute `docker compose up -d`.
- **`EADDRINUSE`:** el puerto ya está en uso. Cierre la otra terminal que tenga el backend o el frontend.
- **`EBADENGINE`:** la versión de Node no es la 24. Con nvm: `nvm install 24` y `nvm use 24`.
