# Documento de diseño — CompuLab

Sistema de administración de los laboratorios de cómputo de la Escuela de Computación: reclutamiento de asistentes, horarios, uso de máquinas y cálculo de pago.

Este directorio es la **fuente oficial del diseño**. Nada se implementa en `backend/` o `frontend/` sin estar definido aquí primero; si al implementar aparece algo no previsto, se actualiza el documento (y, si es una decisión difícil de revertir, se escribe un ADR).

## Índice y estado

| # | Entregable (enunciado) | Archivo | Contenido |
| --- | --- | --- | --- |
| — | Portada, tabla de contenidos, introducción e instalación | `00-portada-e-indice.md` | Datos del curso y del equipo, índice de todo el diseño y correspondencia con el formato del curso |
| 1 | Requerimientos, contexto y alcance | `01-requerimientos-contexto-y-alcance.md` | Contexto (1.1), requerimientos funcionales, reglas de negocio y no funcionales (1.2), alcance, supuestos y riesgos (1.3) |
| 2 | Casos de uso | `02-casos-de-uso.md` | 3 casos completos con contrato; el resto en ficha breve |
| 3 | Atributos de calidad | `03-atributos-de-calidad.md` | 9 escenarios, árbol de utilidad, resultados ATAM y la medición de QA-1 |
| 4 | Restricciones tecnológicas | `04-restricciones-tecnologicas.md` | Restricciones del cliente y del curso, tecnologías elegidas y lo que prohíben |
| 5 | Arquitectura | `05-arquitectura.md` | Vistas 4+1 (C4 nivel 2, procesos, desarrollo, física, escenario), funciones de aptitud y guía de cambios frecuentes |
| 6 | Decisiones ADR | `06-decisiones-adr.md` y `adr/` | Registro de los 11 ADR aceptados y cómo se relacionan |
| 7 | Componentes | `07-componentes.md` | C4 nivel 3, prueba de reemplazo, contratos de todos los módulos, API HTTP y diagrama UML de componentes |
| 8 | Clases | `08-clases.md` | Núcleo compartido (8.1), horarios (8.2), reservas (8.3), liquidación (8.4) e identidad (8.5) |
| 9 | Comportamiento | `09-comportamiento.md` | Realización interna de CU-06, CU-11 y CU-14; máquinas de estado de Turno y Reserva |
| 10 | Patrones | `10-patrones.md` | GRASP, arquitectura, dominio, persistencia y concurrencia, integración, presentación y pruebas, con los descartados |
| 11 | Trazabilidad | `11-trazabilidad.md` | Del alcance, los RF, las RN, los contratos y los QA hasta el código y las pruebas |
| 12 | Evaluación grupal | `12-evaluacion-grupal.md` | Cumplimiento de los entregables, distribución del trabajo, proceso, coevaluación y lecciones |
| 13 | Bitácora individual | `13-bitacora-individual.md` | Registro por integrante de lo que hizo, cuándo y qué aprendió |
| 14 | Descripción y justificación de diseño UX/UI | `14-diseno-ux-ui.md` | Navegación, flujos, identidad visual, prototipo y maquetas, evaluación heurística, justificación de componentes, bocetos, guía visual, accesibilidad y plan de medición |
| 15 | Diseño de BD | `15-diseno-bd.md` | Modelo entidad-relación, diccionario de datos, restricciones de integridad y concurrencia, índices y operación |

**Estado:** el diseño está completo para esta entrega y el núcleo ejecutable (CU-06, CU-11 y CU-14) está implementado en `backend/` y `frontend/`, con sus pruebas.

## Convenciones de códigos

| Prefijo | Significado | Dónde se define |
| --- | --- | --- |
| `RF-` | Requerimiento funcional | `01-requerimientos-contexto-y-alcance.md` |
| `RN-` | Regla de negocio | `01-requerimientos-contexto-y-alcance.md` |
| `CU-` | Caso de uso | `02-casos-de-uso.md` |
| `QA-` | Atributo de calidad (escenario) | `03-atributos-de-calidad.md` |
| `R-` | Restricción | `04-restricciones-tecnologicas.md` |
| `FP-` | Funcionalidad prioritaria (núcleo ejecutable) | `01-requerimientos-contexto-y-alcance.md` |
| `SUP-` | Supuesto de interpretación del enunciado | `01-requerimientos-contexto-y-alcance.md` |
| `ADR-` | Decisión de arquitectura | `adr/` |
| `FA-` | Función de aptitud | `05-arquitectura.md` |
| `P` / `I` | Poscondición / invariante de un contrato | `02-casos-de-uso.md` |
| `RA-`, `NR-`, `S-`, `C-` | Riesgo, no-riesgo, sensibilidad y compromiso (ATAM) | `03-atributos-de-calidad.md` |

Los códigos se citan tal cual en el código (`// RN-07`, `// CU-06 paso 3`, `// ext 4a`) y en los nombres de las pruebas, para que la trazabilidad salga sola.

## Correspondencia con el formato del curso

El programa del curso pide que todo proyecto incluya portada, tabla de contenidos, introducción, descripción del problema, diseño de la solución, diagramas, prototipo, procedimiento de instalación e instructivo de uso, distribución del trabajo en equipo y referencias. La tabla de `00-portada-e-indice.md` dice en qué archivo está cada parte.
