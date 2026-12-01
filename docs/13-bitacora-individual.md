# 13. Bitácora individual

> Responde: ¿qué hizo cada integrante, cuándo, con qué resultado y qué aprendió?
> Cada integrante registra su participación en el trabajo de grupo y lo que lideró y subió al repositorio. Un commit indica quién subió el cambio, no quién lo hizo: buena parte de lo que aparece en el historial se definió y revisó en las reuniones del equipo.

## 13.1 Diego Bonilla Solano

**Participación en grupo.**
- Asistió a las reuniones de alcance, diseño, implementación, revisión de cada etapa y cierre.
- Aportó en la interpretación del enunciado, los casos de uso y sus contratos, la arquitectura y el modelo de datos.
- Fue quien subió al repositorio la mayor parte del diseño y del núcleo ejecutable. Ese trabajo se definió y se revisó con Andrés y Yared en las reuniones; no es solo suyo.

| Fecha | Actividad | Resultado y evidencia |
| --- | --- | --- |
| 2026-11-20 | Creación del repositorio | Commit inicial |
| 2026-11-24 | Estructura del proyecto y Docker Compose con los servicios acordados | Contenedores `db`, `backend` y la imagen de Node con TypeScript |
| 2026-11-24 | Primera versión del documento de diseño, con lo decidido en las reuniones de alcance y diseño | Requerimientos, casos de uso, atributos de calidad, arquitectura y ADR |
| 2026-11-24 | Prototipo navegable y flujo de navegación por rol | `docs/prototipo/` con la identidad visual del TEC |
| 2026-11-24 | Estructura del backend y configuración de pruebas | Vitest y TypeScript estricto |
| 2026-11-24 | Funciones de aptitud FA-1 a FA-4 | dependency-cruiser con una prueba por regla que planta una violación |
| 2026-11-24 | Núcleo compartido del dominio | `Fecha`, `Hora`, `Instante`, `Franja`, `Semana`, `Dinero`, `Reloj` y errores de dominio, con sus invariantes |
| 2026-11-24 | CU-06 Asignar un turno | Dominio de horarios, caso de uso y pruebas de cada poscondición y extensión; documentación de sus clases |
| 2026-11-24 | CU-11 Reservar una máquina | Dominio de reservas, `ReservarMaquina`, `ConsultarDisponibilidad` y pruebas del contrato; ajustes a RN-16 y SUP-15 |
| 2026-11-24 | CU-14 Cerrar el mes | `CerrarMes`, consultas del cierre, generador del archivo CSV para Becas y sus pruebas |
| 2026-11-24 | API HTTP con Fastify | Infraestructura HTTP común, reloj del sistema, rutas de los tres casos de uso y datos de demostración |
| 2026-11-24 | Persistencia | Migraciones Flyway V1 a V6, repositorios PostgreSQL y pruebas de integración contra una base real |
| 2026-11-25 | Pruebas de la API y corrección de la consulta de reservas | Pruebas de punta a punta de cada endpoint |
| 2026-11-25 | Frontend del núcleo | React a partir del prototipo, presentadores probados sin renderizar |
| 2026-11-25 | Trazabilidad y README | Matriz del alcance a las pruebas; instrucciones de instalación |
| 2026-11-25 | Frontend en Docker Compose y documento de base de datos | Pila completa de cuatro contenedores |

**Dificultades.** Garantizar las reglas del horario cuando dos coordinadores asignan a la vez obligó a combinar un bloqueo por asistente con restricciones `EXCLUDE` en la base. Las pruebas de concurrencia tuvieron que reproducir el choque de verdad, no simularlo.

**Aprendizajes.** Escribir el contrato antes del código hace que las pruebas y el caso de uso salgan del mismo texto. Los puertos y adaptadores permiten probar todo el dominio sin base de datos y después conectar PostgreSQL sin tocar las reglas.

## 13.2 Andrés Cordero Mata

**Participación en grupo.**
- Asistió a las reuniones de alcance, diseño, implementación, revisión de cada etapa y cierre.
- Aportó en las decisiones de alcance y de diseño, en particular en la experiencia de uso.
- Revisó las etapas del núcleo antes de aceptarlas.

| Fecha | Actividad | Resultado y evidencia |
| --- | --- | --- |
| 2026-11-30 | Limpieza del repositorio para la versión final | Se quitaron del control de versiones los archivos que no correspondían |
| 2026-11-30 | Chequeo de salud del frontend en Docker Compose (con Yared) | El contenedor del frontend pasa a "saludable" y `docker compose up --wait` termina bien |
| 2026-11-30 | Documentación de los adaptadores | Comentarios de los adaptadores al día |
| 2026-11-30 | Maquetas de las pantallas fuera del núcleo en el prototipo | Postulación, mis turnos, ofertas, reportar y reparar, cambios, cobertura, máquinas, selección, asistentes, tarifas y uso |
| 2026-11-30 | Datos y presentador de las maquetas en el frontend | Datos de ejemplo de solo lectura y 10 pruebas del presentador |
| 2026-11-30 | Pantallas de las maquetas en el frontend | Sin funcionalidad y sin afectar las pantallas del núcleo |
| 2026-11-30 | Función de aptitud FF-5 | Las maquetas no pueden importar el cliente de la API |
| 2026-11-30 | Documentación del código y del proyecto | Evaluación heurística de las maquetas, justificación de los componentes y actualización de las rutas |

**Dificultades.** Agregar pantallas nuevas sin arriesgar las que ya funcionaban. Se resolvió aislándolas en su propia carpeta, con una función de aptitud que les impide llamar a la API y con estilos limitados a un contenedor propio.

**Aprendizajes.** Una evaluación heurística con severidad ordena las correcciones: primero las de severidad 3, que eran confirmaciones faltantes en acciones irreversibles. Verificar siguiendo el README en una copia limpia encuentra errores que en la máquina propia no se ven.

## 13.3 Yared Guido Fallas

**Participación en grupo.**
- Asistió a las reuniones de alcance, diseño, implementación, revisión de cada etapa y cierre.
- Aportó en las decisiones de diseño y de implementación, y en la revisión de la base de datos.
- Lideró la verificación final del proyecto contra el enunciado.

| Fecha | Actividad | Resultado y evidencia |
| --- | --- | --- |
| 2026-11-30 | Chequeo de salud del frontend en Docker Compose (coautoría con Andrés) | El contenedor del frontend queda saludable |
| 2026-11-30 | Revisión de los comentarios de los módulos del backend y correcciones del núcleo ejecutable | Comentarios de horarios, reservas, liquidación e identidad sin referencias a documentos, con los códigos de las reglas como trazabilidad |
| 2026-11-30 | Script de medición de tiempos de respuesta | `backend/scripts/medir-tiempos.mjs`; QA-1 cumple con 100 solicitudes simultáneas |
| 2026-11-30 | Documentación del arranque y de la infraestructura común | Comentarios del servidor y de la capa HTTP |
| 2026-11-30 | Revisión de las pruebas y de su documentación | Nombres y comentarios de las pruebas de los tres casos de uso, de los dobles y de la API |
| 2026-11-30 | Revisión del diseño de la base de datos | Comentarios de las migraciones V1 a V6 y del orden de ejecución |
| 2026-11-30 | Renumeración de los documentos y verificación contra el enunciado | Los quince entregables con la numeración del enunciado, registro de ADR, portada, contratos de los módulos fuera del núcleo, diagrama UML y secciones de UX/UI |
| 2026-11-30 | Integración de las maquetas en el frontend | Pantallas fuera del núcleo con datos de ejemplo, sin afectar el núcleo ejecutable |

**Dificultades.** Renumerar los documentos al final obligó a actualizar las referencias cruzadas entre todos ellos sin romper ninguna. También hubo que limpiar los comentarios del código sin perder la trazabilidad que dan los códigos de las reglas.

**Aprendizajes.** Una verificación sistemática contra el enunciado, entregable por entregable, encuentra lo que falta antes de la entrega. Las migraciones versionadas exigen cuidado: cambiar una migración ya aplicada obliga a recrear la base.
