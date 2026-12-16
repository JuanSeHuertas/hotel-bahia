# Plan de trabajo

Cada fila es un issue, una rama y un pull request. Quien no lo hizo lo revisa antes de integrarlo.
Los mensajes siguen Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`, `ci:`, `chore:`).

## Entrega 1: base (v0.1.0)

| # | Responsable | Rama | Qué entra |
| --- | --- | --- | --- |
| 1 | Juan Sebastián | `feat/inventario-api` | RF-04 en la API: tipos, habitaciones, migraciones y datos iniciales |
| 2 | David Santiago | `feat/catalogo-api` | RF-01 en la API: catálogo con filtros |
| 3 | David Santiago | `feat/catalogo-web` | Pantalla del catálogo |
| 4 | Juan Sebastián | `feat/inventario-web` | Pantalla del inventario |
| 5 | David Santiago | `ci/pipeline` | `ci.yml` con backend y frontend en paralelo |

## Entrega 2: versiones y Docker (v0.2.0)

| # | Responsable | Rama | Qué entra |
| --- | --- | --- | --- |
| 6 | Juan Sebastián | `feat/autenticacion-api` | RF-08: usuarios, JWT y permisos por rol |
| 7 | Juan Sebastián | `feat/autenticacion-web` | Ingreso, registro y menú según el rol |
| 8 | David Santiago | `feat/reservas-api` | RF-03: validaciones, total con temporada alta, código, estados y cancelación |
| 9 | David Santiago | `feat/reservas-web` | Reservar, mis reservas y lista para recepción |
| 10 | Juan Sebastián | `feat/disponibilidad` | RF-02: habitaciones libres y calendario mensual |
| 11 | David Santiago | `feat/version` | `/version` y versión visible en el frontend |
| 12 | David Santiago | `feat/contenedores` | Dockerfile por etapas y `compose.yaml` completo |
| 13 | Juan Sebastián | `ci/releases` | `release.yml`, `SHA256SUMS.txt` y `CHANGELOG.md` |

## Entrega 3: despliegue (v0.3.0)

| # | Responsable | Rama | Qué entra |
| --- | --- | --- | --- |
| 14 | Juan Sebastián | `feat/concurrencia` | RF-09: dos reservas simultáneas, solo una queda |
| 15 | Juan Sebastián | `feat/recepcion` | RF-06: check-in, check-out y cambio de habitación |
| 16 | David Santiago | `feat/dotacion` | RF-05: existencias, consumos y alertas |
| 17 | David Santiago | `feat/cuenta-pdf` | RF-06: cuenta con hospedaje y consumos en PDF |
| 18 | David Santiago | `feat/panel` | RF-07: ocupación, ingresos y reservas por estado |
| 19 | Juan Sebastián | `feat/operacion` | `/metrics` y registros JSON |
| 20 | David Santiago | `ci/despliegue` | Imagen en GHCR, despliegue en la nube y smoke test |
| 21 | Juan Sebastián | `ci/recuperacion` | Volver a una versión anterior con un botón |

## Final (v1.0.0)

Sistema completo en la URL pública, documentación y sustentación de 20 minutos.
