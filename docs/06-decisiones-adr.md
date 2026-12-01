# 6. Decisiones de arquitectura (ADR)

> Responde: ¿qué decisiones difíciles de revertir se tomaron, por qué y qué se sacrificó?
> Cada decisión está en su propio archivo dentro de `adr/`, con contexto, decisión, alternativas descartadas y consecuencias.

## 6.1 Formato

Cada ADR sigue el formato de Michael Nygard: **contexto** (qué fuerza obliga a decidir), **decisión**, **alternativas descartadas** con su razón y **consecuencias**, tanto las buenas como las malas. Un ADR aceptado no se edita: si la decisión cambia, se escribe uno nuevo que lo reemplaza y el viejo queda como "reemplazado por ADR-XXXX".

## 6.2 Registro

| ADR | Decisión | Estado | Atributos y restricciones que atiende | Archivo |
| --- | --- | --- | --- | --- |
| ADR-0001 | Monolito modular con puertos y adaptadores: un solo contenedor de backend dividido en módulos por razón de cambio | Aceptado · 2026-11-24 | QA-6, modificabilidad; R-5, R-8 | `adr/0001-monolito-modular-puertos-adaptadores.md` |
| ADR-0002 | TypeScript en backend y frontend (Node.js 24, Fastify, `pg` + Kysely, Vitest, React con Vite) | Aceptado · 2026-11-24 | R-1, R-4 a R-7; QA-8 | `adr/0002-stack-typescript.md` |
| ADR-0003 | Tareas programadas dentro del backend con node-cron, idempotentes | Aceptado · 2026-11-24 | Procesos automáticos (RF-17, RF-19, RF-26, RF-31); R-1 | `adr/0003-tareas-programadas-en-backend.md` |
| ADR-0004 | Disponibilidad con reinicio automático de Docker y base propia, sin réplicas | Aceptado · 2026-11-24 | QA-2, QA-3 | `adr/0004-disponibilidad-con-reinicio-automatico.md` |
| ADR-0005 | Tarifas y recargo como datos con fecha de vigencia | Aceptado · 2026-11-24 | QA-5 | `adr/0005-tarifas-versionadas-como-datos.md` |
| ADR-0006 | Aceptar PostgreSQL 14 pese a su fin de soporte | Aceptado · 2026-11-24 | Restricción del cliente (PostgreSQL 14); QA-7 | `adr/0006-postgresql-14-fin-de-soporte.md` |
| ADR-0007 | Integración con Becas por archivo CSV descargado, con el formato aislado en un adaptador | Aceptado · 2026-11-24 | Interoperabilidad; Becas no usa el sistema | `adr/0007-integracion-becas-por-archivo.md` |
| ADR-0008 | Identidad del Directorio, roles y sesión propia dentro de CompuLab | Aceptado · 2026-11-24 | QA-7, QA-9 | `adr/0008-identidad-externa-roles-internos.md` |
| ADR-0009 | Control de concurrencia: transacción por caso de uso, bloqueo por asistente y restricciones en la base | Aceptado · 2026-11-24 | QA-4, QA-1 | `adr/0009-control-de-concurrencia.md` |
| ADR-0010 | Idempotencia de las operaciones de creación por clave de solicitud | Aceptado · 2026-11-24 | QA-4 (reintentos sin duplicar) | `adr/0010-idempotencia-por-clave-de-solicitud.md` |
| ADR-0011 | Fallar cerrado para nuevos inicios de sesión si el Directorio no responde | Aceptado · 2026-11-24 · complementa ADR-0008 | QA-9, QA-7 | `adr/0011-fallar-cerrado-ante-caida-del-directorio.md` |

## 6.3 Cómo se relacionan

- **Estructura:** ADR-0001 y ADR-0002 fijan cómo está hecho el sistema. Las demás decisiones se apoyan en los puertos de ADR-0001: el Directorio, el archivo de Becas y el reloj son adaptadores reemplazables.
- **Operación:** ADR-0003, ADR-0004 y ADR-0006 responden a la restricción de usar contenedores Linux y PostgreSQL 14 sin presupuesto de nube.
- **Reglas de negocio bajo carga:** ADR-0009 y ADR-0010 juntas garantizan que dos personas a la vez, o un reintento por mala señal, nunca rompan una regla ni dupliquen un registro. Las pruebas de concurrencia de `11-trazabilidad.md` lo demuestran.
- **Cambios frecuentes:** ADR-0005 hace que el cambio de tarifas de cada semestre sea un dato y no código.
- **Seguridad:** ADR-0008 y ADR-0011 separan quién es la persona (Directorio) de qué puede hacer (CompuLab).

Las alternativas que se descartaron en cada ADR (microservicios, un servicio de colas aparte, réplicas, integración en línea con Becas, aislamiento serializable global, entre otras) están en su archivo, y el resumen de compromisos está en el análisis ATAM de `03-atributos-de-calidad.md` (3.3).
