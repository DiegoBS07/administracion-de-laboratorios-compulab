# 12. Evaluación grupal

## 12.1 Cumplimiento de los entregables

### A. Documento de diseño

| # | Entregable | Estado | Evidencia |
| --- | --- | --- | --- |
| 1 | Requerimientos, contexto y alcance | Completo | 35 RF, 27 RN, permisos, avisos, supuestos y riesgos (`01-requerimientos-contexto-y-alcance.md`) |
| 2 | Casos de uso | Completo | Tres casos con escenario, extensiones, secuencia del sistema y contrato; el resto en ficha breve |
| 3 | Atributos de calidad | Completo | 9 escenarios con medida, árbol de utilidad, ATAM y la medición de QA-1 |
| 4 | Restricciones tecnológicas | Completo | R-1 a R-10 y las tecnologías elegidas, todas de código abierto |
| 5 | Arquitectura | Completo | Vistas 4+1, regla de dependencias y funciones de aptitud |
| 6 | Decisiones ADR | Completo | 11 ADR aceptados y su registro |
| 7 | Componentes | Completo | Contratos de los nueve módulos, prueba de reemplazo, API HTTP y diagrama UML |
| 8 | Clases | Completo | Diagramas e invariantes de las clases del núcleo |
| 9 | Comportamiento | Completo | Realización de los tres casos de uso y máquinas de estado |
| 10 | Patrones | Completo | Cada patrón con su problema, dónde está y su costo, y los descartados |
| 11 | Trazabilidad | Completo | Del alcance a la prueba; las 22 poscondiciones y las 35 extensiones tienen su prueba |
| 12 | Evaluación grupal | Completo | Este documento, con la coevaluación de los tres integrantes |
| 13 | Bitácora individual | Completo | Reuniones del equipo y aporte de cada integrante (`13-bitacora-individual.md`) |
| 14 | Descripción y justificación de diseño UX/UI | Completo | Navegación, flujos, identidad, prototipo, evaluación heurística, justificación, bocetos, guía visual, accesibilidad y plan de medición |
| 15 | Diseño de BD | Completo | Modelo entidad-relación, diccionario, restricciones e índices; migraciones Flyway V1 a V6 |

### B. Núcleo ejecutable

| Mínimo exigido | Estado | Evidencia |
| --- | --- | --- |
| Pantallas con criterios de UX/UI | Cumple | Las tres pantallas del núcleo conectadas a la API, más las maquetas de las demás; evaluación heurística en 14.11 |
| Tres casos de uso de punta a punta | Cumple | Asignar turno, reservar máquina y cerrar el mes con archivo para Becas; demostrados sobre PostgreSQL |
| Clases de dominio con invariantes y atributos privados | Cumple | 26 archivos de dominio; todos los atributos son campos privados y los constructores validan |
| Dependencias externas como interfaces inyectadas | Cumple | Reloj, repositorios, Directorio, notificador y generador de ids son puertos; el dominio no toca red, archivos ni reloj (FA-1) |
| Una prueba por poscondición y por extensión, con dobles | Cumple | 234 pruebas sin base de datos en el backend y 45 en el frontend; 277 en total con PostgreSQL |
| Al menos dos funciones de aptitud que rompan el build, con violación plantada | Cumple | FA-1 a FA-5 en el backend, cada una con su prueba; FF-1 a FF-5 en el frontend |
| README de no más de diez líneas que funcione | Cumple | Seis pasos; se siguió tal cual en una copia limpia del repositorio y funcionó |

## 12.2 Distribución del trabajo en equipo

El proyecto se trabajó en grupo. El alcance, el diseño y la forma de implementar cada parte se decidieron en reuniones de los tres integrantes, y cada entrega se revisó en conjunto antes de subirla. El historial de Git muestra quién subió cada cambio, no quién lo hizo: varios commits recogen trabajo que se definió, discutió y revisó entre todos. Por eso esta sección no se limita a contar commits.

### Reuniones del equipo

Participaron los tres integrantes en todas.

| Reunión | Qué se decidió |
| --- | --- |
| Alcance | Interpretación del enunciado, qué entra y qué no, los tres casos de uso del núcleo ejecutable y los supuestos ante las ambigüedades (1.3) |
| Diseño | Actores, requerimientos y reglas de negocio; casos de uso y contratos; atributos de calidad y escenarios; arquitectura de monolito modular con puertos y adaptadores; decisiones ADR; modelo de datos; navegación por rol y prototipo |
| Implementación | Organización por etapas, reparto de tareas, cómo probar cada contrato, cómo proteger las reglas ante la concurrencia, persistencia en PostgreSQL y conexión del frontend con la API |
| Revisión de cada etapa | Pruebas, verificación de tipos y funciones de aptitud en verde antes de aceptar la etapa; correcciones acordadas |
| Cierre | Verificación contra el enunciado, numeración de los documentos, pantallas fuera del núcleo como maquetas y preparación de la demostración |

### Aporte de cada integrante

| Integrante | Trabajo que lideró y subió al repositorio | Commits | Participación en grupo |
| --- | --- | ---: | --- |
| Diego | Estructura del repositorio y Docker Compose; primera versión del documento de diseño; prototipo navegable; backend del núcleo (funciones de aptitud, dominio, los tres casos de uso, API, migraciones y repositorios PostgreSQL); frontend del núcleo; trazabilidad y diseño de la base de datos | 29 | Reuniones de alcance, diseño, implementación, revisión y cierre. Lo que subió se definió y revisó con el equipo |
| Andrés | Limpieza del repositorio para la versión final; chequeo de salud del frontend; maquetas de las pantallas fuera del núcleo en el prototipo y en el frontend, con sus pruebas y la función de aptitud FF-5; documentación del código y del proyecto | 8 | Reuniones de alcance, diseño, implementación, revisión y cierre |
| Yared | Revisión de los comentarios del código y correcciones del núcleo ejecutable; script de medición de tiempos; documentación de las pruebas; revisión del diseño de la base de datos y de las migraciones; renumeración de los documentos y verificación contra el enunciado; integración de las maquetas en el frontend; coautoría del chequeo de salud del frontend | 7 y 1 en coautoría | Reuniones de alcance, diseño, implementación, revisión y cierre |

El detalle de cada integrante está en `13-bitacora-individual.md`.

## 12.3 Cómo trabajamos

- **Por etapas con revisión.** El núcleo se construyó en diez etapas: base del backend, funciones de aptitud, núcleo del dominio, un caso de uso por etapa, API HTTP, persistencia, frontend y cierre. Cada etapa terminaba con pruebas, verificación de tipos y funciones de aptitud en verde, y el equipo la revisaba antes de hacer el commit y seguir.
- **Diseño antes que código.** Ninguna regla se programó sin estar antes en el documento. Cuando la implementación descubría algo no previsto, primero se actualizaba el documento.
- **Trazabilidad desde el principio.** Los códigos de las reglas, los pasos y las extensiones (RN-07, ext 4c) se usan en los nombres de las pruebas y en los comentarios. Eso permitió revisar la cobertura de cada contrato leyendo la lista de pruebas.
- **Herramientas.**
  - Git y GitHub para el código.
  - Docker Compose para la pila completa.
  - Vitest y dependency-cruiser para las pruebas y las funciones de aptitud.
  - El navegador para verificar las pantallas.
  - Un asistente de programación con inteligencia artificial (Claude Code), con el que se implementó parte del código y acompañó en el desarrollo documentación. Siempre trabajó bajo la revisión del equipo, que aprobó cada etapa, verificó los resultados e hizo todos los commits.

## 12.4 Coevaluación

Cada integrante calificó a los demás y a sí mismo de 1 (muy por debajo de lo esperado) a 5 (muy por encima). El equipo coincidió en que los tres cumplieron lo acordado, participaron en todas las reuniones y aportaron al resultado.

| Criterio | Diego | Andrés | Yared |
| --- | :---: | :---: | :---: |
| Cumplimiento de las tareas acordadas, en el plazo acordado | 5 | 5 | 5 |
| Calidad del trabajo entregado (pruebas en verde, documentación al día) | 5 | 5 | 5 |
| Participación en las decisiones de diseño y en las revisiones | 5 | 5 | 5 |
| Comunicación y disponibilidad con el equipo | 5 | 5 | 5 |
| Aporte a la integración (que las partes funcionen juntas) | 5 | 5 | 5 |
| **Promedio** | **5** | **5** | **5** |

## 12.5 Lo que funcionó

- **Los contratos dieron las pruebas.** Con escenario, extensiones y poscondiciones escritos antes, las pruebas salieron casi solas: una por camino, con el código del camino en el nombre.
- **Los puertos permitieron cambiar la persistencia sin tocar las reglas.** Las mismas pruebas de los casos de uso corren contra los adaptadores en memoria y contra PostgreSQL, y la demostración funciona en los dos modos.
- **Las funciones de aptitud evitaron que la arquitectura se degradara.** Ningún commit pudo meter una dependencia prohibida, porque el build falla.
- **Defender las reglas en dos niveles.** El dominio valida y la base de datos tiene la última palabra (`EXCLUDE`, `UNIQUE`, bloqueo por asistente). Las pruebas de concurrencia lo comprobaron con mutación: al quitar la barrera, la prueba falla.

## 12.6 Lo que haríamos distinto

- **Que el historial refleje el trabajo de todos.** Buena parte de lo que se decidió en grupo quedó subido por un solo integrante. En la siguiente entrega cada integrante subirá lo suyo, el trabajo conjunto llevará coautoría en el commit y cada reunión dejará un acta breve con sus acuerdos.
- **Repartir el trabajo en más días.** Los commits se concentraron en pocas fechas; conviene avanzar con entregas más pequeñas y frecuentes.

## 12.7 Acuerdos para la siguiente entrega

1. Asignar un módulo fuera del núcleo por integrante (asistencia, asistentes y reclutamiento), con su contrato de 7.8 como punto de partida.
2. Revisar por pares cada pull request antes de integrarlo.
3. Ejecutar el plan de medición con usuarios de 14.16 y corregir los hallazgos de accesibilidad A-1 y A-2 de 14.15.
