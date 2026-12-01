# Prototipo navegable de CompuLab

Prototipo de alta fidelidad de la navegación por rol y de las tres pantallas del núcleo ejecutable, según `docs/14-diseno-ux-ui.md`. Es HTML, CSS y JavaScript sin dependencias ni compilación; los datos son ficticios y "hoy" está fijo en el martes 24 de noviembre de 2026 a las 10:00.

## Cómo abrirlo

Desde esta carpeta (`docs/prototipo`), con cualquier servidor estático:

```bash
python -m http.server 5180
```

Luego abrir `http://localhost:5180`. También funciona abriendo `index.html` directamente en Chrome o Edge. Las fuentes se cargan de Google Fonts, así que necesita conexión.

## Qué se puede recorrer

| Entrar como | Pantallas | Ruta |
| --- | --- | --- |
| Estudiante (Ana) | Elegir sede, ver laboratorios del día, **reservar una máquina** (CU-11), mis reservas | `#/reservar` |
| Asistente (Diego) | Mi turno con el botón de marcar salida; también reserva como estudiante | `#/mi-turno` |
| Coordinación de laboratorio (Laura) | Pendientes, **horario semanal y asignación de turnos** (CU-06) | `#/laboratorios/c1/horario` |
| Coordinación de soporte (Marco) | Panel, laboratorios por sede, **cierre mensual** con descarga del CSV para Becas (CU-14) | `#/cierres` |

### Pantallas fuera del núcleo (maquetas)

Muestran cómo se verá la versión final, con datos de ejemplo. Se puede navegar entre ellas y escribir en los campos, pero **ningún botón ejecuta una acción**: al pulsarlo aparece el aviso "Vista de diseño: esta acción no se ejecuta en el prototipo". Los de acciones irreversibles (rechazar un turno, marcar una máquina fuera de servicio, cerrar la convocatoria, rechazar una postulación, dar de baja) abren antes la confirmación que tendrá la versión final, y confirmar tampoco ejecuta nada. Cada pantalla lo dice también en un recuadro al inicio.

Estas maquetas también están en la aplicación real, en `frontend/src/funcionalidades/maquetas/`, con el mismo comportamiento y sin llamar a la API. Su evaluación heurística está en `docs/14-diseno-ux-ui.md` (14.11).

| Entrar como | Pantalla | Ruta | Caso de uso |
| --- | --- | --- | --- |
| Estudiante (Ana) | Postulación: cuadrícula semanal de disponibilidad y laboratorios de interés | `#/postulacion` | CU-02 |
| Asistente (Diego) | Mis turnos: aceptar o rechazar un turno pendiente, ofrecer un turno o retirar la oferta | `#/mis-turnos` | CU-07, RF-13 |
| Asistente (Diego) | Ofertas: turnos que otros ofrecen, con la revisión del tope | `#/ofertas` | CU-08 |
| Asistente (Diego) | Reportar una máquina dañada y registrar una reparación | `#/mi-turno/reportar`, `#/mi-turno/reparar` | CU-12, CU-13 |
| Coordinación de laboratorio (Laura) | Cambios por aprobar, cobertura de la semana (con regularización de marcas) y máquinas | `#/laboratorios/c1/cambios`, `…/cobertura`, `…/maquinas` | CU-09, CU-16, RF-21, CU-13 |
| Coordinación de soporte (Marco) | Administración de laboratorios y coordinación (al final de Laboratorios) | `#/laboratorios` | RF-02, RF-30 |
| Coordinación de soporte (Marco) | Selección: convocatoria, postulaciones y, en cada una, entrevista y decisión | `#/seleccion`, `#/seleccion/postulaciones/p1` | CU-01, CU-03 |
| Coordinación de soporte (Marco) | Asistentes y su detalle: historial y corrección del tope, baja | `#/asistentes`, `#/asistentes/a2` | CU-04, CU-05 |
| Coordinación de soporte (Marco) | Tarifas: vigencias y nueva vigencia | `#/tarifas` | CU-15 |
| Coordinación de soporte (Marco) | Uso de máquinas: barras de uso por laboratorio y máquinas fuera de servicio | `#/uso-de-maquinas` | CU-17 |

Los datos de estas maquetas están en `datos.js`, en `DATOS.maquetas`, separados de los del núcleo. Si un rol escribe una ruta que no le corresponde, llega a `#/sin-permiso`.

El control **Prototipo** (esquina inferior derecha) simula la respuesta del servidor:
- **Normal:** la operación se confirma.
- **Conflicto:** otra persona se adelantó (`MAQUINA_NO_DISPONIBLE` o `FRANJA_OCUPADA_EN_LABORATORIO`).
- **Sin respuesta:** la respuesta se pierde y se reintenta con la misma clave de solicitud (ADR-0010).

Para volver al selector de rol: menú de usuario › Cerrar sesión.

## Identidad visual del TEC

Sigue el *Manual de Identidad Institucional del Tecnológico de Costa Rica* (2025, págs. 18-19). La justificación completa, la proporción 70/20/5/5 y la tabla de contraste están en `docs/14-diseno-ux-ui.md` (14.9).

| Token | Valor | Uso |
| --- | --- | --- |
| Azul TEC, PANTONE 295C | `#002855` | Texto, botones, menú lateral, turnos asignados |
| Tramas del 295C | `#1A3E66` (90 %), `#335377` (80 %), `#4D6988` (70 %), `#667E99` (60 %), `#99A9BB` (40 %), `#B3BFCC` (30 %), `#CCD4DD` (20 %) | Estados, bordes, texto secundario, selección y etiquetas de máquinas |
| Rojo TEC, PANTONE 032C | `#EF3340` | Solo acentos: lo activo, avisos nuevos, errores, máquinas fuera de servicio |
| Blanco | `#FFFFFF` | Fondo (≈ 70 % de la superficie) |

Tipografía: **Roboto**, una de las complementarias del manual. El elemento distintivo es el plano del laboratorio, con una etiqueta en trama azul pegada a cada máquina. El logotipo oficial no se incluye: se solicita a la Oficina de Comunicación y Mercadeo.

## Exportarlo a Figma

Figma no importa HTML por sí solo; se usa el plugin **html.to.design** (de terceros, con plan gratuito limitado), que convierte una página web en capas editables de Figma.

1. Abrir el prototipo en Chrome con el servidor local.
2. Instalar la extensión de Chrome de html.to.design y, en Figma, el plugin html.to.design.
3. Para cada pantalla que se quiera llevar a Figma:
   - Entrar con el rol correspondiente y dejar la pantalla en el estado deseado (por ejemplo, la hoja de confirmación abierta o el panel de asignar turno con un asistente elegido).
   - Para vistas móviles, activar en Chrome el modo dispositivo (F12 › Toggle device toolbar) con un ancho de 390 px; para escritorio, una ventana de 1440 px.
   - Capturar la página con la extensión y abrir la captura con el plugin en Figma.
4. En Figma, ordenar los marcos por rol y unirlos con las conexiones de *Prototype* para reproducir el flujo de `14-diseno-ux-ui.md`.

La importación trae la estructura visual y los textos, no la interacción: los enlaces entre pantallas se rehacen en el modo Prototype de Figma. La importación por URL del plugin solo funciona con páginas publicadas en internet, por eso para este prototipo local se usa la extensión.

### Capturas sugeridas (núcleo)

| Rol | Estado | Ancho |
| --- | --- | --- |
| Estudiante | Elegir sede | 390 |
| Estudiante | Laboratorios del día | 390 |
| Estudiante | Laboratorio con hora, duración y máquina elegidas | 390 |
| Estudiante | Hoja de confirmación | 390 |
| Estudiante | Reserva confirmada | 390 |
| Estudiante | Error por conflicto | 390 |
| Coord. laboratorio | Horario semanal | 1440 |
| Coord. laboratorio | Panel de asignar turno con advertencias | 1440 |
| Coord. soporte | Lista de meses | 1440 |
| Coord. soporte | Confirmación de cierre | 1440 |
| Coord. soporte | Resultado del cierre | 1440 |
