# CompuLab · Documento de diseño y núcleo ejecutable

**Instituto Tecnológico de Costa Rica**
Escuela de Computación · Carrera de Ingeniería en Computación

**Curso:** IC-6821 Diseño de Software · II semestre de 2026
**Profesora:** Alicia Salazar
**Proyecto 1:** Administración de los laboratorios de cómputo de la Escuela (CompuLab)

**Integrantes**

| Integrante | Usuario en el repositorio | Carné |
| --- | --- | --- |
| Diego Bonilla Solano | DiegoBS07 | 2025083948 |
| Andres Esteban Cordero Mata | acordero45 | 2025075733 |
| Yared Guido Fallas | yaredgf | 2025087987 |

**Versión:** 30 de noviembre de 2026

---

## Tabla de contenidos

- **1. Requerimientos, contexto y alcance** · `01-requerimientos-contexto-y-alcance.md`
  - 1.1 Contexto
    - 1.1.1 Introducción
    - 1.1.2 Descripción del problema
    - 1.1.3 Objetivos del sistema
    - 1.1.4 Grupos de interés
    - 1.1.5 Actores
    - 1.1.6 Sistemas externos
    - 1.1.7 Diagrama de contexto (C4 nivel 1)
    - 1.1.8 Catálogo de drivers
    - 1.1.9 Glosario
  - 1.2 Requerimientos
    - 1.2.1 Requerimientos funcionales
    - 1.2.2 Reglas de negocio
    - 1.2.3 Permisos por rol
    - 1.2.4 Avisos que el sistema debe enviar
    - 1.2.5 Requerimientos no funcionales
  - 1.3 Alcance
    - 1.3.1 Lo que entra en el sistema (diseño completo)
    - 1.3.2 Lo que NO entra (exclusiones del enunciado)
    - 1.3.3 Núcleo ejecutable (lo que se programa en esta entrega)
    - 1.3.4 Pantallas mínimas del núcleo ejecutable
    - 1.3.5 Supuestos de interpretación
    - 1.3.6 Riesgos conocidos
- **2. Casos de uso** · `02-casos-de-uso.md`
  - 2.1 Catálogo
  - 2.2 CU-06 · Asignar un turno a un asistente
  - 2.3 CU-11 · Reservar una máquina
  - 2.4 CU-14 · Cerrar el mes
  - 2.5 Fichas breves (se diseñan, no se programan en esta entrega)
- **3. Atributos de calidad** · `03-atributos-de-calidad.md`
  - 3.1 Árbol de utilidad
  - 3.2 Escenarios
  - 3.3 Resultados del análisis (ATAM)
  - 3.4 Tácticas asociadas
- **4. Restricciones tecnológicas** · `04-restricciones-tecnologicas.md`
  - 4.1 Restricciones del cliente (no negociables)
  - 4.2 Restricciones del curso para el núcleo ejecutable
  - 4.3 Tecnologías elegidas por el equipo
  - 4.4 Lo que queda prohibido por estas restricciones
- **5. Arquitectura** · `05-arquitectura.md`
  - 5.1 Estilo arquitectónico
  - 5.2 Vista de contenedores (C4 nivel 2)
  - 5.3 Vista de desarrollo: organización del código
  - 5.4 Regla de dependencias
  - 5.5 Funciones de aptitud
  - 5.6 Vista de procesos
  - 5.7 Vista física (despliegue)
  - 5.8 Decisiones transversales
  - 5.9 Escenario que amarra las vistas (+1)
  - 5.10 Guía de cambios frecuentes
  - 5.11 Modelo de datos (PostgreSQL 14)
- **6. Decisiones de arquitectura (ADR)** · `06-decisiones-adr.md`
  - 6.1 Formato
  - 6.2 Registro
  - 6.3 Cómo se relacionan
  - `adr/0001-monolito-modular-puertos-adaptadores.md`
  - `adr/0002-stack-typescript.md`
  - `adr/0003-tareas-programadas-en-backend.md`
  - `adr/0004-disponibilidad-con-reinicio-automatico.md`
  - `adr/0005-tarifas-versionadas-como-datos.md`
  - `adr/0006-postgresql-14-fin-de-soporte.md`
  - `adr/0007-integracion-becas-por-archivo.md`
  - `adr/0008-identidad-externa-roles-internos.md`
  - `adr/0009-control-de-concurrencia.md`
  - `adr/0010-idempotencia-por-clave-de-solicitud.md`
  - `adr/0011-fallar-cerrado-ante-caida-del-directorio.md`
- **7. Componentes** · `07-componentes.md`
  - 7.1 Módulos del backend
  - 7.2 Prueba de reemplazo
  - 7.3 Puertos comunes
  - 7.4 Módulo horarios
  - 7.5 Módulo reservas
  - 7.6 Módulo liquidacion
  - 7.7 Contrato de la API HTTP (backend → frontend)
  - 7.8 Módulos fuera del núcleo
  - 7.9 Diagrama UML de componentes
- **8. Clases** · `08-clases.md`
  - 8.1 Núcleo compartido (`backend/src/compartido/dominio/`)
  - 8.2 Módulo horarios (CU-06) · `backend/src/modulos/horarios/`
  - 8.3 Módulo reservas (CU-11) · `backend/src/modulos/reservas/`
  - 8.4 Módulo liquidación (CU-14) · `backend/src/modulos/liquidacion/`
  - 8.5 Módulo identidad (sesión) · `backend/src/modulos/identidad/`
- **9. Comportamiento** · `09-comportamiento.md`
  - 9.1 Quién recibe cada evento del sistema
  - 9.2 CU-06 · Asignar un turno
  - 9.3 CU-11 · Reservar una máquina
  - 9.4 CU-14 · Cerrar el mes
  - 9.5 Máquinas de estado
- **10. Patrones** · `10-patrones.md`
  - 10.1 Mapa
  - 10.2 Asignación de responsabilidades (GRASP)
  - 10.3 Arquitectura
  - 10.4 Modelo de dominio
  - 10.5 Persistencia y concurrencia
  - 10.6 Integración
  - 10.7 Presentación
  - 10.8 Pruebas
  - 10.9 Patrones considerados y descartados
- **11. Trazabilidad** · `11-trazabilidad.md`
  - 11.1 Del alcance a las pruebas
  - 11.2 Requisitos funcionales del núcleo
  - 11.3 Reglas de negocio del núcleo
  - 11.4 Contratos: poscondiciones, invariantes y extensiones
  - 11.5 Atributos de calidad y decisiones
  - 11.6 Restricciones del curso
  - 11.7 Lo que queda fuera del núcleo
- **12. Evaluación grupal** · `12-evaluacion-grupal.md`
  - 12.1 Cumplimiento de los entregables
  - 12.2 Distribución del trabajo en equipo
  - 12.3 Cómo trabajamos
  - 12.4 Coevaluación
  - 12.5 Lo que funcionó
  - 12.6 Lo que haríamos distinto
  - 12.7 Acuerdos para la siguiente entrega
- **13. Bitácora individual** · `13-bitacora-individual.md`
  - 13.1 DiegoBS07
  - 13.2 acordero45
  - 13.3 yaredgf
- **14. Diseño UX/UI** · `14-diseno-ux-ui.md`
  - 14.1 Principios de navegación
  - 14.2 Esqueleto común
  - 14.3 Mapa general de navegación
  - 14.4 Navegación por rol
  - 14.5 Tabla de rutas
  - 14.6 Flujos de las pantallas del núcleo ejecutable
  - 14.7 Ingreso en el núcleo ejecutable (selector de rol simulado)
  - 14.8 Comportamientos comunes
  - 14.9 Identidad visual institucional
  - 14.10 Prototipo
  - 14.11 Evaluación heurística de las maquetas
  - 14.12 Justificación de los componentes visuales
  - 14.13 Prototipos de baja fidelidad (wireframes)
  - 14.14 Guía visual: grilla, tokens y componentes
  - 14.15 Revisión de accesibilidad con lector de pantalla
  - 14.16 Plan de medición con usuarios
  - 14.17 Pendiente en esta sección
- **15. Diseño de la base de datos** · `15-diseno-bd.md`
  - 15.1 Principios
  - 15.2 Modelo de datos
  - 15.3 Diccionario de datos
  - 15.4 Restricciones de integridad y concurrencia
  - 15.5 Tipos y convenciones
  - 15.6 Normalización y desnormalizaciones deliberadas
  - 15.7 Consultas principales e índices
  - 15.8 Evolución, datos iniciales y operación
  - 15.9 Tablas del sistema completo (fuera del núcleo)

## Introducción

CompuLab es el sistema que la Escuela de Computación necesita para ordenar cuatro procesos que hoy viven en hojas de cálculo, correos y mensajes: el reclutamiento de asistentes, el horario de los laboratorios, la reserva de máquinas y el cálculo del pago mensual. Este documento reúne el diseño completo del sistema y describe el núcleo ejecutable que se programó para demostrar las decisiones más difíciles: asignar un turno con todas sus reglas, reservar una máquina con las suyas y cerrar el mes, que calcula el pago y genera el archivo que acepta Becas.

El diseño parte de los requerimientos (entregable 1) y los casos de uso (2), se guía por los atributos de calidad (3) y las restricciones (4), y llega hasta la arquitectura (5), las decisiones (6), los componentes (7), las clases (8), el comportamiento (9), los patrones (10), la base de datos (15) y la experiencia de uso (14). La trazabilidad (11) conecta cada requerimiento con el código y la prueba que lo demuestran.

## Descripción del problema

Los laboratorios los atienden asistentes estudiantiles que trabajan por turnos y cobran por hora. Hoy el horario es una hoja de cálculo compartida, los cambios de turno se acuerdan por mensajería y las máquinas se ocupan por orden de llegada. De ahí salen los mismos problemas cada semestre: turnos sin cubrir que nadie nota hasta que el laboratorio abre tarde, horas reportadas que no coinciden con las trabajadas, asistentes que pasan el tope de su beca y se enteran un mes después, y estudiantes que llegan y no encuentran máquina o encuentran el laboratorio cerrado. La descripción completa, con los actores, los sistemas externos y el diagrama de contexto, está en 1.1.

## Instalación y uso

Requisitos: Node.js 24 o superior, y Docker para levantar los contenedores.

1. Instalar las dependencias: `npm ci` dentro de `backend/` y dentro de `frontend/`.
2. Correr las pruebas: `npm test` dentro de cada carpeta (`npm run verificar` agrega la verificación de tipos).
3. Levantar todo con Docker: copiar `.env.example` como `.env` y ejecutar `docker compose up --build`.
4. Abrir `http://localhost:8080` y elegir en el selector de demostración a Ana (estudiante), Marta (coordinación de laboratorio), Carlos (soporte) o Diego (asistente).

**Recorrido de demostración:**
- **Reservar una máquina (CU-11):** como Ana, elegir sede, día, hora, duración y una máquina libre del plano.
- **Asignar un turno (CU-06):** como Marta, ir a Horario, tocar una franja libre y asignarla a un asistente. El panel muestra antes a quién se le pasaría el tope o no le calza la franja.
- **Cerrar el mes (CU-14):** como Carlos, en Cierre mensual abrir el mes anterior, cerrarlo y descargar el archivo para Becas.

Las demás pantallas del menú son maquetas: se ven como la versión final, pero no ejecutan acciones. Los detalles están en el `README.md` de la raíz del repositorio.

## Correspondencia con el formato del curso

| Parte que pide el programa del curso | Dónde está |
| --- | --- |
| Portada y tabla de contenidos | Este archivo |
| Introducción | Este archivo y 1.1.1 |
| Descripción del problema | Este archivo y 1.1.2 |
| Diseño de la solución | Entregables 2 a 11 y 15 |
| Diagramas correspondientes | Contexto C4 nivel 1 (1.1.7), casos de uso y secuencias del sistema (2.1 a 2.4), árbol de utilidad (3.1), contenedores C4 nivel 2, dependencias, procesos y despliegue (5.2, 5.4, 5.6, 5.7), componentes C4 nivel 3 (7.1) y UML (7.9), clases (8.1 a 8.4), secuencias internas y máquinas de estado (9.2 a 9.5), mapa de navegación y flujos de pantalla (14.3, 14.4, 14.6), modelo entidad-relación (15.2) |
| Prototipo | 14.10, `docs/prototipo/` y las maquetas del frontend |
| Procedimiento de instalación e instructivo de uso | Este archivo y el `README.md` de la raíz |
| Distribución del trabajo en equipo | `12-evaluacion-grupal.md` (12.2) |
