# 14. Diseño UX/UI

> Responde: ¿cómo se mueve cada actor por CompuLab, qué ve primero, por qué se organizó así y qué pasa en pantalla cuando algo falla?
> Criterios: presentaciones de UX/UI del curso (conceptos de usabilidad, heurísticas de Nielsen y leyes de diseño, componentes de UI).
> Versión 2026-11-30 (revisión final). Cubre la **arquitectura de información y el flujo de navegación** (14.1 a 14.8), la identidad visual del TEC (14.9), el prototipo navegable en `docs/prototipo/` y las maquetas (14.10), la evaluación heurística (14.11), la justificación de los componentes (14.12), los bocetos de baja fidelidad (14.13), la guía visual (14.14), la revisión de accesibilidad (14.15) y el plan de medición con usuarios (14.16).

## 14.1 Principios de navegación

| # | Decisión | Fundamento del curso |
| --- | --- | --- |
| N-1 | La navegación depende del **rol**: cada actor ve solo las opciones que puede usar. | Heurística 8 (diseño minimalista); ley de Hick (menos opciones, decisión más rápida). |
| N-2 | Cada rol tiene una **pantalla de inicio con lo que tiene pendiente** (su turno, sus aprobaciones, sus alertas). | Heurística 1 (visibilidad del estado del sistema). |
| N-3 | Un solo **esqueleto** para toda la aplicación: barra de pestañas inferior en el celular y menú lateral en escritorio. Cambia el contenido, no la forma de moverse. | Heurística 4 (consistencia); ley de Jakob (patrones que el usuario ya conoce). |
| N-4 | Como máximo **5 pestañas** en el celular y **7 opciones** en el menú lateral; si hay más, se agrupan en secciones con nombre. | Ley de Miller y agrupación (*chunking*). |
| N-5 | El **contexto** (sede, laboratorio, semana) está siempre visible y se puede cambiar sin volver atrás; en escritorio se muestran migas de pan. | Heurística 6 (reconocer en lugar de recordar); heurística 3 (control y libertad). |
| N-6 | La aplicación **recuerda** la última sede y el último laboratorio usados. | Heurística 7 (aceleradores para el usuario frecuente). |
| N-7 | Se **previenen** los errores antes de enviar: solo se ofrecen franjas abiertas, duraciones válidas y botones habilitados cuando la acción es posible. | Heurística 5 (prevención de errores). |
| N-8 | Si aun así algo falla, el mensaje está en **lenguaje sencillo**, sin códigos, dice qué pasó y ofrece la salida. | Heurística 9 (reconocer, diagnosticar y recuperarse de errores); heurística 2 (idioma del usuario). |
| N-9 | Las acciones **irreversibles** (cerrar el mes) piden confirmación en un modal con salida clara. | Heurística 5; regla de uso de modales de la presentación de componentes. |
| N-10 | Las vistas del **estudiante y el asistente** se diseñan primero para el celular; las de los **coordinadores**, para escritorio. | Contexto de uso (ISO 9241-11); QA-8. |

## 14.2 Esqueleto común

| Zona | Celular (< 768 px) | Tableta (768–1023 px) | Escritorio (≥ 1024 px) |
| --- | --- | --- | --- |
| Navegación principal | Barra de pestañas inferior (≤ 5) | Barra de pestañas inferior | Menú lateral fijo, con secciones |
| Encabezado | Título de la pantalla, campana de avisos, menú de usuario | Igual que en celular, más el selector de contexto | Selector de contexto (sede / laboratorio / semana), migas de pan, avisos y usuario |
| Contenido | Una columna; listas y tarjetas | Dos columnas cuando aplica | Cuadrículas y tablas |

Comunes a todos los roles: **Avisos** (campana con contador), **menú de usuario** (nombre, roles, cerrar sesión), objetivos táctiles de al menos 44×44 px y foco visible para navegar con teclado (WCAG 2.2).

## 14.3 Mapa general de navegación

```mermaid
---
title: CompuLab · Mapa general de navegación · 2026-11-24
---
flowchart TB
    ING["Ingresar<br/>/ingresar"] -- "credenciales válidas" --> ROL{"¿Qué roles<br/>tiene el usuario?"}
    ING -- "Directorio no responde" --> ERRD["Mensaje: el directorio<br/>no responde, intente luego"]
    ROL -- "estudiante" --> IE["Inicio estudiante<br/>/reservar"]
    ROL -- "asistente (y estudiante)" --> IA["Inicio asistente<br/>/mi-turno"]
    ROL -- "coord. laboratorio" --> IC["Inicio coord. laboratorio<br/>/laboratorios/:id/pendientes"]
    ROL -- "coord. soporte" --> IS["Panel coord. soporte<br/>/panel"]
    IE & IA & IC & IS -- "campana" --> AV["Avisos<br/>/avisos"]
    IE & IA & IC & IS -. "ruta sin permiso" .-> SP["Sin permiso<br/>/sin-permiso"]
```

Leyenda: rectángulo = pantalla con su ruta; rombo = decisión; flecha continua = navegación por una acción del usuario; flecha punteada = redirección del sistema.

Un usuario con varios roles entra a la pantalla de inicio de su rol de mayor responsabilidad (soporte > laboratorio > asistente > estudiante) y ve un menú **combinado** con las opciones de todos sus roles (SUP-20). Solo si el menú combinado superara el límite de N-4 se ofrece un selector "Entrar como…" en el menú de usuario.

## 14.4 Navegación por rol

### Estudiante · celular primero

| Pestaña | Ruta | Qué hace | CU / RF |
| --- | --- | --- | --- |
| **Reservar** (inicio) | `/reservar` | Disponibilidad de su sede para un día y reserva. | CU-11, RF-22, RF-23 |
| Mis reservas | `/mis-reservas` | Reserva activa con hora límite de presentación, horas usadas en la semana (de 6), historial; cancelar o confirmar presentación. | RF-24, RF-25 |
| Postulación | `/postulacion` | Formulario de postulación; después, el estado. **Solo visible si hay convocatoria abierta o si ya se postuló.** | CU-02 |
| Avisos | `/avisos` | Reservas canceladas o liberadas, resultado de la postulación. | RF-35 |

El postulante **no es un usuario aparte**: es un estudiante que entra con su cuenta del Directorio. La postulación es un formulario: una cuadrícula semanal donde marca los bloques en que puede trabajar y la lista de laboratorios que le interesan (RF-04). No se adjuntan documentos.

### Asistente · celular primero (incluye lo del estudiante)

| Pestaña | Ruta | Qué hace | CU / RF |
| --- | --- | --- | --- |
| **Mi turno** (inicio) | `/mi-turno` | Turno actual o próximo, con el botón grande de **Marcar entrada / salida**. Desde aquí, "Reportar máquina dañada" y "Registrar reparación" del laboratorio del turno en curso. | CU-10, CU-12, CU-13, QA-8 |
| Mis turnos | `/mis-turnos` | Sus turnos por semana; aceptar los pendientes de aceptación; ofrecer un turno o retirar la oferta. | RF-13, CU-07 |
| Ofertas | `/ofertas` | Ofertas de turnos de sus laboratorios para tomar. | CU-08 |
| Reservar | `/reservar` | Igual que el estudiante. | CU-11 |
| Mis reservas | `/mis-reservas` | Igual que el estudiante. | RF-24, RF-25 |

Avisos va en la campana del encabezado para no pasar de 5 pestañas (N-4).

### Coordinador de laboratorio · escritorio

Su laboratorio es fijo: no hay selector. Todas las rutas cuelgan de `/laboratorios/:idLaboratorio/`.

| Opción del menú | Ruta | Qué hace | CU / RF |
| --- | --- | --- | --- |
| **Pendientes** (inicio) | `…/pendientes` | Turnos vacantes de la semana, turnos sin entrada hoy, cambios por aprobar, máquinas fuera de servicio. Cada elemento lleva a su pantalla. | N-2 |
| Horario | `…/horario?semana=AAAA-MM-DD` | Cuadrícula semanal del laboratorio; asignar turnos. | CU-06, RF-11 |
| Cambios por aprobar | `…/cambios` | Tomas de ofertas pendientes; aprobar o rechazar. | CU-09 |
| Cobertura | `…/cobertura?semana=AAAA-MM-DD` | Turnos vacantes y no cubiertos de una semana; regularizar marcas incompletas. | CU-16, RF-21 |
| Máquinas | `…/maquinas` | Estado de las máquinas; registrar reparación. | CU-13 |

### Coordinador de soporte · escritorio

| Sección del menú | Opción | Ruta | Qué hace | CU / RF |
| --- | --- | --- | --- | --- |
| — | **Panel** (inicio) | `/panel` | Alertas: postulaciones por evaluar, turnos vacantes en cualquier laboratorio, horas sobre el tope, estado del cierre del mes, tarifas por vencer. | N-2 |
| Operación | Laboratorios | `/laboratorios` | Selector **sede → laboratorio**; abre las mismas pantallas del coordinador de laboratorio para el laboratorio elegido, con migas de pan "Laboratorios › Sede › Laboratorio › Horario". Incluye la administración de laboratorios, máquinas y coordinadores. | CU-06, CU-09, CU-16, RF-02, RF-30 |
| Operación | Selección de asistentes | `/seleccion` | Convocatoria del semestre y postulaciones; entrevista y decisión en `/seleccion/postulaciones/:id`. | CU-01, CU-03 |
| Operación | Asistentes | `/asistentes` | Asistentes del semestre; corregir tope, dar de baja (`/asistentes/:id`). | CU-04, CU-05 |
| Pagos | Cierre mensual | `/cierres` | Meses y su estado; cierre, resultado y archivo para Becas (`/cierres/:anio/:mes`). | CU-14 |
| Pagos | Tarifas | `/tarifas` | Tarifas por categoría y recargo con su vigencia. | CU-15 |
| Informes | Uso de máquinas | `/uso-de-maquinas?semana=AAAA-MM-DD` | Tablero por laboratorio y semana. | CU-17 |

Siete opciones en tres secciones (N-4). El tablero de uso muestra solo los indicadores clave: máquinas fuera de servicio y porcentaje de uso por laboratorio, con barras (no gráficos de pastel), siguiendo la guía de reportes de la presentación de componentes.

```mermaid
---
title: CompuLab · Navegación por rol · 2026-11-24
---
flowchart LR
    subgraph E["Estudiante"]
        E1["Reservar ★"] --- E2["Mis reservas"] --- E3["Postulación*"] --- E4["Avisos"]
    end
    subgraph A["Asistente"]
        A1["Mi turno"] --- A2["Mis turnos"] --- A3["Ofertas"] --- A4["Reservar ★"] --- A5["Mis reservas"]
    end
    subgraph CL["Coord. laboratorio"]
        C1["Pendientes"] --- C2["Horario ★"] --- C3["Cambios"] --- C4["Cobertura"] --- C5["Máquinas"]
    end
    subgraph CS["Coord. soporte"]
        S1["Panel"] --- S2["Laboratorios"] --- S3["Selección"] --- S4["Asistentes"] --- S5["Cierre mensual ★"] --- S6["Tarifas"] --- S7["Uso de máquinas"]
    end
    S2 -- "elige sede y laboratorio" --> C2
```

Leyenda: recuadro = rol; rectángulo = opción de la navegación principal, en orden; ★ = pantalla del núcleo ejecutable; \* = visible solo con convocatoria abierta o postulación enviada; flecha = el coordinador de soporte llega a las pantallas del laboratorio mediante el selector.

## 14.5 Tabla de rutas

| Ruta | Pantalla | Roles que pueden entrar | API que consume (`07-componentes.md`) | Núcleo |
| --- | --- | --- | --- | --- |
| `/ingresar` | Ingreso (en el núcleo: selector de rol simulado, 14.7) | Sin sesión | `POST /api/v1/sesion` | ✔ (simulado) |
| `/` | Redirige al inicio del rol | Con sesión | `GET /api/v1/sesion` | ✔ |
| `/reservar` | Disponibilidad y reserva | Estudiante, asistente | `GET /laboratorios`, `GET /laboratorios/{id}/disponibilidad`, `GET /reservas/mias`, `POST /reservas` | ✔ |
| `/mis-reservas` | Mis reservas | Estudiante, asistente | `GET /reservas/mias` | ✔ (consulta; cancelar y confirmar presentación quedan fuera) |
| `/postulacion` | Postulación y su estado | Estudiante | — (maqueta, sin API) | Maqueta |
| `/mi-turno`, `/mi-turno/reportar`, `/mi-turno/reparar`, `/mis-turnos`, `/ofertas` | Vistas del asistente | Asistente | — (maqueta, sin API) | Maqueta |
| `/laboratorios/:id/horario` | Horario y asignación | Coord. de ese laboratorio, coord. soporte | `GET /laboratorios/{id}/turnos`, `GET /laboratorios/{id}/asistentes`, `POST /laboratorios/{id}/turnos` | ✔ |
| `/laboratorios/:id/pendientes`, `…/cambios`, `…/cobertura`, `…/maquinas` | Vistas del laboratorio | Coord. de ese laboratorio, coord. soporte | — (maqueta, sin API) | Maqueta |
| `/panel`, `/laboratorios` | Panel y laboratorios por sede | Coord. soporte | `GET /laboratorios`, `GET /cierres?anio=AAAA` | ✔ (la administración de laboratorios, al final, es maqueta) |
| `/seleccion`, `/seleccion/postulaciones/:id`, `/asistentes`, `/asistentes/:id`, `/tarifas`, `/uso-de-maquinas` | Vistas del coord. de soporte | Coord. soporte | — (maqueta, sin API) | Maqueta |
| `/cierres` | Lista de meses | Coord. soporte | `GET /cierres?anio=AAAA` | ✔ |
| `/cierres/:anio/:mes` | Cierre de un mes | Coord. soporte | `GET /cierres/{anio}/{mes}`, `POST /cierres`, `GET /cierres/{anio}/{mes}/archivo` | ✔ |
| `/avisos` | Avisos | Con sesión | — (maqueta, sin API) | Maqueta |
| `/sin-permiso` | Página de acceso denegado con enlace al inicio | Con sesión | — | ✔ |

**Protección en tres niveles:** (1) el menú solo muestra lo que el rol puede usar; (2) cada ruta verifica el rol antes de mostrarse y, si no corresponde, lleva a `/sin-permiso`; (3) el backend vuelve a verificar el permiso en cada operación (QA-7). Los dos primeros mejoran la experiencia; solo el tercero protege.

## 14.6 Flujos de las pantallas del núcleo ejecutable

### Reservar una máquina (CU-11)

```mermaid
---
title: Flujo · Reservar una máquina (CU-11) · 2026-11-24
---
flowchart TB
    A["/reservar"] --> B{"¿Hay sede recordada?"}
    B -- "no" --> C["Elegir sede (2 opciones)"] --> D
    B -- "sí" --> D["Día: hoy y los próximos 6 días<br/>(no se ofrece más allá, RN-16)"]
    D --> E["Tarjetas de los laboratorios de la sede:<br/>franjas abiertas y máquinas libres"]
    E -- "laboratorio sin franjas" --> E2["Tarjeta deshabilitada:<br/>'Cerrado este día' (ext 2a)"]
    E -- "elige laboratorio" --> G["Hora de inicio (solo dentro de franjas abiertas)<br/>y duración (máximo 2 h y lo que le quede de sus 6 h)"]
    G --> F["Plano del laboratorio para ese horario:<br/>libre · reservada · fuera de servicio"]
    F -- "elige máquina libre" --> H["Modal de confirmación: máquina, día, hora,<br/>horas que quedarán en la semana"]
    H -- "Cancelar" --> F
    H -- "Confirmar" --> I["Enviando… (botón deshabilitado)"]
    I -- "201 o 200" --> J["Reserva confirmada:<br/>'Preséntate antes de las HH:MM'"] --> K["/mis-reservas"]
    I -- "error de regla" --> L["Mensaje en lenguaje sencillo + acción<br/>(tabla de mensajes)"] --> F
    I -- "sin respuesta" --> M["Reintento automático con la misma clave"] --> I
```

Leyenda: rectángulo = estado de la pantalla; rombo = decisión; flecha = transición con la acción o respuesta que la provoca.

Primero se elige la hora y después la máquina: así el plano solo ofrece las máquinas libres en ese horario y el estudiante no puede elegir una que choque (N-7). Antes de mostrar las máquinas, la pantalla consulta `GET /reservas/mias`. Si el estudiante ya tiene una reserva activa o usó sus 6 horas, lo dice arriba ("Ya tienes una reserva activa hoy a las 10:00") y deshabilita "Reservar" con la explicación. Así se previenen las extensiones 6a y 6b en lugar de mostrarlas como error (N-7).

| Código de la API | Mensaje al estudiante | Acción que se ofrece |
| --- | --- | --- |
| `MAQUINA_NO_DISPONIBLE` | "Alguien acaba de reservar esa máquina para ese horario." | Elegir otra máquina (lista refrescada) |
| `MAQUINA_FUERA_DE_SERVICIO` | "Esa máquina se acaba de reportar dañada." | Elegir otra máquina |
| `LABORATORIO_CERRADO_EN_FRANJA` | "El laboratorio no estará abierto durante todo ese horario." | Ver franjas abiertas |
| `YA_TIENE_RESERVA_ACTIVA` | "Ya tienes una reserva activa. Solo se permite una a la vez." | Ir a Mis reservas |
| `LIMITE_SEMANAL_DE_RESERVA_EXCEDIDO` | "Con esta reserva pasarías de 6 horas esta semana; te quedan N min." | Acortar la reserva |
| `RESERVA_EXCEDE_DURACION` / `FRANJA_DE_RESERVA_INVALIDA` / `FUERA_DE_HORIZONTE_DE_RESERVA` | (no deberían ocurrir: la pantalla no ofrece esos valores) "Revisa el horario elegido." | Volver a elegir horario |

### Asignar un turno (CU-06)

```mermaid
---
title: Flujo · Asignar un turno (CU-06) · 2026-11-24
---
flowchart TB
    A["/laboratorios/:id/horario?semana=…"] --> B["Cuadrícula semanal: turnos asignados,<br/>pendientes (insignia) y franjas libres"]
    B -- "flechas de semana" --> B
    B -- "clic en franja libre o 'Asignar turno'" --> C["Panel lateral: lista de asistentes activos con<br/>barra de horas de la semana / tope<br/>y disponibilidad resaltada para esa franja"]
    C -- "elige asistente, fecha, inicio y fin" --> D{"Revisión previa en pantalla:<br/>¿choca, pasa el tope o está fuera<br/>de su disponibilidad?"}
    D -- "choca o pasa el tope" --> D1["Advertencia en el panel;<br/>'Asignar' deshabilitado"] --> C
    D -- "fuera de disponibilidad" --> D2["Aviso: quedará pendiente<br/>de que el asistente acepte"] --> E
    D -- "todo bien" --> E["Asignar (botón deshabilitado mientras envía)"]
    E -- "201 ASIGNADO" --> F["El turno aparece en la cuadrícula;<br/>mensaje breve de confirmación"] --> B
    E -- "201 PENDIENTE_ACEPTACION" --> G["Turno con insignia 'Pendiente';<br/>'Se avisó a NOMBRE'"] --> B
    E -- "error de regla" --> H["Mensaje en el panel + acción"] --> C
    E -- "sin respuesta" --> I["Reintento automático con la misma clave"] --> E
```

Leyenda: igual que el flujo anterior. La revisión previa usa los datos ya cargados (`GET …/turnos` y `GET …/asistentes`) solo para **prevenir**; la decisión final la toma siempre el backend.

| Código de la API | Mensaje al coordinador | Acción que se ofrece |
| --- | --- | --- |
| `TRASLAPE_DE_TURNO` | "NOMBRE ya tiene un turno de HH:MM a HH:MM en LABORATORIO (SEDE)." | Elegir otro asistente u horario |
| `FRANJA_OCUPADA_EN_LABORATORIO` | "Ese horario ya tiene responsable en este laboratorio." | Ver el turno existente |
| `TOPE_SEMANAL_EXCEDIDO` | "NOMBRE llegaría a N h esta semana y su tope es de M h." | Acortar el turno o elegir otro asistente |
| `ASISTENTE_NO_ACTIVO` | "NOMBRE ya no es asistente activo." | Refrescar la lista de asistentes |
| `TURNO_EN_EL_PASADO` / `FUERA_DEL_SEMESTRE` / `FRANJA_DE_TURNO_INVALIDA` | "Revisa la fecha y las horas: el turno debe ser futuro, del semestre y terminar después de empezar." | Corregir fecha u horas |
| `SIN_PERMISO_SOBRE_LABORATORIO` | (no debería ocurrir: la ruta ya está protegida) | Ir a `/sin-permiso` |

### Cerrar el mes (CU-14)

```mermaid
---
title: Flujo · Cerrar el mes (CU-14) · 2026-11-24
---
flowchart TB
    A["/cierres"] --> B["Lista de meses del año:<br/>Cerrado · Por cerrar · En curso"]
    B -- "mes cerrado" --> V["/cierres/:anio/:mes · Resultado"]
    B -- "mes por cerrar" --> C["/cierres/:anio/:mes · 'Este mes aún no se ha cerrado'"]
    B -- "mes en curso" --> C2["Botón 'Cerrar mes' deshabilitado:<br/>'Se podrá cerrar el día 1'"]
    C -- "Cerrar mes" --> D["Modal: 'El cierre no se puede deshacer<br/>ni recalcular'. Cancelar · Cerrar mes"]
    D -- "Cancelar" --> C
    D -- "Cerrar mes" --> E["Calculando… (indicador de progreso)"]
    E -- "201 o 200" --> V
    E -- "TARIFA_NO_DEFINIDA" --> T["'Falta la tarifa vigente para FECHA'<br/>con enlace a /tarifas"]
    V --> W["Tabla por asistente: horas normales, con recargo,<br/>no pagadas (resaltadas) y monto; total;<br/>tarifas aplicadas"]
    W -- "Descargar archivo para Becas" --> X["becas-AAAA-MM.csv"]
```

Leyenda: igual que los flujos anteriores. La tabla se usa porque el coordinador necesita comparar valores exactos (guía de tablas de datos de la presentación de componentes); las horas no pagadas se resaltan porque son lo que el coordinador debe atender (RN-24).

## 14.7 Ingreso en el núcleo ejecutable (selector de rol simulado)

En el núcleo no hay Directorio real. `/ingresar` muestra tarjetas con usuarios de demostración, uno por rol (estudiante, coordinador de un laboratorio y coordinador de soporte; opcionalmente un asistente). Al elegir uno, el frontend guarda una sesión simulada con sus roles y laboratorio, y navega a su inicio como lo haría con una sesión real. Este selector existe solo en la versión de demostración y se reemplaza por el formulario real sin cambiar el resto de la navegación.

## 14.8 Comportamientos comunes

| Situación | Comportamiento | Fundamento |
| --- | --- | --- |
| Esperando respuesta | Indicador de carga en el botón y botón deshabilitado | Heurística 1; evita dobles envíos |
| Reintento | La clave `Idempotency-Key` se genera al pulsar la acción y se reutiliza en cada reintento (ADR-0010) | QA-4 |
| Sesión vencida (`401`) | Lleva a `/ingresar` y, al volver, regresa a la pantalla donde estaba | Heurística 3 |
| Sin permiso (`403`) | Página `/sin-permiso` con enlace al inicio | Heurística 9 |
| Directorio caído (`503`) | Mensaje en `/ingresar`: "El directorio institucional no responde; intente en unos minutos" | QA-9 |
| Error interno (`500`) | Mensaje genérico con el número de la solicitud (`idSolicitud`) para reportarlo | Heurística 9; trazas correlacionadas |
| Lista vacía | Texto que explica por qué está vacía y qué hacer (por ejemplo, "No hay laboratorios abiertos este día; prueba otro día") | Heurística 1 |

## 14.9 Identidad visual institucional

CompuLab es una aplicación del Tecnológico de Costa Rica, así que usa la identidad del TEC. Fuente: *Manual de Identidad Institucional del Tecnológico de Costa Rica*, Oficina de Comunicación y Mercadeo, versión de enero de 2025, páginas 16 a 19 y 72 a 73.

### Lo que dice el manual
| Tema | Regla del manual | Página |
| --- | --- | --- |
| Color corporativo | PANTONE® 295C. Se puede tramar hasta el 20 %. | 19 |
| Color complementario | PANTONE® 032C. Su uso "no debe ser excesivo". | 19, 54 |
| Proporción | En un material de comunicación: cerca de 70 % blanco, 20 % azul, 5 % rojo y 5 % otros colores. | 19 |
| Otros colores | Evitar el rojo, el cian y la combinación amarillo y azul en proporciones significativas: son la identidad de otras universidades estatales. | 19, 72 |
| Tipografía | Complementarias: Arial, Calibri, Century Gothic, Helvética y Roboto; usar una o dos por material. | 18 |
| Logotipo | Solo sobre fondos sólidos negro, azul, gris o blanco; no se cambian sus colores ni se le aplican efectos. | 16, 72, 73 |
| Web | Las normas de presencia web están en el "Manual de Web Institucional", disponible por medio de la Oficina de Comunicación y Mercadeo. | 69 |

### Paleta de CompuLab
| Token | Color | Valor | Uso en la aplicación |
| --- | --- | --- | --- |
| `--azul` | Azul TEC, PANTONE 295C al 100 % | `#002855` (R 0, G 40, B 85) | Texto, botones principales, menú lateral, turnos asignados, encabezados de tabla |
| `--azul-90` | Trama 90 % | `#1A3E66` | Paso del cursor sobre botones y elemento activo del menú |
| `--azul-80` | Trama 80 % | `#335377` | Texto secundario |
| `--azul-70` | Trama 70 % | `#4D6988` | Texto de apoyo (fechas, carné, leyendas) |
| `--azul-60` | Trama 60 % | `#667E99` | Borde de controles de formulario, elementos deshabilitados |
| `--azul-40` | Trama 40 % | `#99A9BB` | Texto tenue sobre el menú azul |
| `--azul-30` | Trama 30 % | `#B3BFCC` | Bordes de tarjetas y tablas |
| `--azul-20` | Trama 20 % (mínima permitida) | `#CCD4DD` | Selección, etiquetas de máquinas, filas resaltadas, mensajes informativos |
| `--rojo` | Rojo TEC, PANTONE 032C | `#EF3340` (R 239, G 51, B 64) | Solo acentos: línea bajo la marca, elemento activo, aviso nuevo, máquina fuera de servicio, error, "requiere atención" |
| `--blanco` | Blanco | `#FFFFFF` | Fondo de todas las pantallas |

Las tramas se calcularon mezclando el 295C con blanco en el porcentaje indicado. No se usa ninguna trama por debajo del 20 % ni otro color fuera de la paleta: el verde y el amarillo del primer prototipo se retiraron porque el amarillo junto al azul es una de las combinaciones que el manual pide evitar.

### Cómo se respeta la proporción 70 / 20 / 5 / 5
- **Blanco (≈ 70 %):** fondo de todas las pantallas, tarjetas y tablas.
- **Azul (≈ 20 %):** menú lateral en escritorio, texto, botones principales y bloques de turnos.
- **Rojo (≈ 5 %):** nunca como relleno grande; solo líneas, puntos y bordes que señalan lo activo o lo que requiere atención.
- **Otros (≈ 5 %):** ninguno; las variaciones salen de las tramas del azul.

### Tipografía
**Roboto** en toda la aplicación (400 para texto, 500 para énfasis suave, 700 para títulos y 900 para cifras y la marca). Es una de las tipografías complementarias del manual, está disponible en Google Fonts y en Figma, y tiene buena legibilidad en pantalla.

### Logotipo
El prototipo **no** reproduce el logotipo del TEC: escribe "Tecnológico de Costa Rica" en texto. Para la versión final se debe solicitar el archivo oficial a la Oficina de Comunicación y Mercadeo y colocarlo sobre blanco o sobre el azul del menú, sin modificarlo.

### Contraste (WCAG 2.2)
| Combinación | Contraste | Uso | Cumple |
| --- | --- | --- | --- |
| Azul 100 % sobre blanco | 14,6 : 1 | Texto normal | AA y AAA |
| Azul 80 % sobre blanco | 7,9 : 1 | Texto secundario | AA y AAA |
| Azul 70 % sobre blanco | 5,7 : 1 | Texto de apoyo | AA |
| Azul 100 % sobre trama 20 % | 9,8 : 1 | Texto sobre selección | AA y AAA |
| Trama 20 % sobre azul 100 % | 9,8 : 1 | Texto del menú lateral | AA y AAA |
| Azul 60 % sobre blanco | 4,2 : 1 | Bordes de controles y elementos deshabilitados | AA para componentes (mínimo 3 : 1) |
| Rojo 032C sobre blanco | 4,0 : 1 | Solo marcas gráficas, nunca texto | AA para elementos gráficos (mínimo 3 : 1) |

El rojo no se usa para texto, porque a 4,0 : 1 no alcanza el 4,5 : 1 que exige el texto normal. Por eso los errores se escriben en azul y se marcan con una barra o un punto rojo. Además, ningún estado depende solo del color: cada uno tiene una forma distinta (punto lleno, círculo vacío o cuadro rojo) y su texto.

## 14.10 Prototipo

El prototipo navegable de alta fidelidad está en `docs/prototipo/` (instrucciones, paleta y exportación a Figma en su `README.md`). Implementa el selector de rol simulado, el esqueleto por rol de 14.2 a 14.4, los tres flujos de 14.6 y la identidad visual de 14.9, con un control para simular respuestas del servidor (normal, conflicto y sin respuesta).

También maqueta las pantallas fuera del núcleo para mostrar cómo se verá la versión final: postulación, mis turnos, ofertas, reportar y reparar una máquina, cambios por aprobar, cobertura, máquinas del laboratorio, administración de laboratorios, selección de asistentes con entrevista y decisión, asistentes con corrección de tope y baja, tarifas y uso de máquinas. Usan los mismos componentes y reglas de diseño que las del núcleo, entre ellas la prevención de errores (N-7): por ejemplo, "Tomar este turno" aparece deshabilitado si dejaría al asistente sobre su tope. Pero no tienen funcionalidad: cada una lo dice en un recuadro al inicio, y sus botones solo muestran el aviso "esta acción no se ejecuta en el prototipo".

La aplicación real está en `frontend/` (React + TypeScript). Porta la hoja de estilos y la estructura de las pantallas del prototipo, pero con datos de la API: el selector de 14.7 lista los usuarios del Directorio de demostración, y los reintentos con la misma clave de solicitud son reales (ADR-0010). Diferencias: el panel del coordinador de soporte muestra solo los meses por cerrar y los laboratorios, y la tipografía Roboto se sirve desde el propio sitio en lugar de Google Fonts (R-3).

El frontend también incluye las maquetas, en `frontend/src/funcionalidades/maquetas/`, con las mismas pantallas que el prototipo más Mi turno, Pendientes del laboratorio y Avisos. Se ven como la versión final y se protegen con los roles que tendrán, pero no tienen funcionalidad:
- **No llaman a la API.** La función de aptitud FF-5 impide que importen el cliente HTTP, así que no pueden cambiar datos de la base ni de las pantallas del núcleo.
- **Usan datos de ejemplo** con los mismos nombres que los datos de demostración del backend, armados alrededor de la fecha oficial del servidor.
- **Cada una lo avisa** en un recuadro al inicio. Sus botones solo muestran el aviso flotante "Vista de diseño: esta acción no se ejecuta en esta versión"; los de acciones irreversibles abren antes la confirmación que tendrá la versión final.
- **Sus estilos de formulario van dentro del contenedor `.maqueta`**, para no alterar los formularios que sí funcionan.
- **Las reglas de prevención** (traslape, tope semanal, plazo de 24 horas para ofrecer un turno) están en un presentador con pruebas propias.

## 14.11 Evaluación heurística de las maquetas

Antes de portar las maquetas al frontend se revisaron contra el material del curso: las 10 heurísticas de Nielsen, las leyes de Fitts, Hick, Miller y Jakob, los principios de Norman, la guía de componentes (un solo botón principal por pantalla, modal con salida clara, aviso flotante para confirmar sin interrumpir, botones de ícono con descripción, estados vacíos), la guía de tablas y reportes (cifras alineadas a la derecha, barras desde cero en lugar de gráficos de pastel, fecha y fuente de los datos, "sin datos" en lugar de un 0 engañoso) y WCAG 2.2 (contraste, objetivos táctiles, foco con teclado y estados que no dependen solo del color).

Severidad según la escala de Nielsen: 0 no es un problema, 1 cosmético, 2 menor, 3 mayor, 4 catastrófico.

| # | Hallazgo | Heurística o criterio | Dónde | Severidad | Corrección |
| --- | --- | --- | --- | --- | --- |
| H-1 | Acciones irreversibles sin confirmación | Heurística 3 (control y libertad), heurística 5; N-9 | Rechazar un turno, marcar una máquina fuera de servicio, cerrar la convocatoria, rechazar una postulación, dar de baja | 3 | Modal que explica la consecuencia, con "Volver" como primer botón y el foco en él |
| H-2 | El tablero de uso no decía de cuándo ni de dónde salen los datos, abreviaba "pts" y no distinguía un laboratorio sin datos de uno con 0 % | Heurística 1; guía de reportes (Few, Tufte) | Uso de máquinas | 2 | Línea con la fecha de cierre y la fuente, "puntos" completo y "Sin datos esta semana" sin barra |
| H-3 | Varios botones principales en una misma lista | Heurística 8; ley de Hick; un solo botón principal por pantalla | Ofertas ("Tomar este turno"), Cambios por aprobar ("Aprobar") | 2 | Botones de cada elemento como secundarios |
| H-4 | Celdas de la cuadrícula de 26 px: cumplen el mínimo de WCAG 2.2 (24 px), no el compromiso de 44 px para el celular | Ley de Fitts; WCAG 2.2; 14.2 | Postulación y detalle de una postulación | 2 | En pantallas táctiles (`pointer: coarse`) cada celda mide 44 px |
| H-5 | Flechas de semana solo con ícono, sin descripción al pasar el puntero | Heurística 6; guía de botones de ícono | Cobertura, Uso de máquinas | 1 | Descripción ("Semana anterior", "Semana siguiente") además de la etiqueta accesible |
| H-6 | Un asistente con más horas programadas que su tope (su tope bajó a mitad de semestre, como en los datos de demostración del backend) aparecía sin ninguna advertencia | Heurística 1 (visibilidad del estado); heurística 9 | Asistentes y detalle de un asistente | 2 | Etiqueta "Sobre el tope" en la tabla y, en el detalle, un aviso que dice desde cuándo rige el tope, que esas horas no se pagan y qué hacer |
| H-7 | Un texto trataba de usted y el resto de la aplicación tutea | Heurística 4 (consistencia) | Detalle de un asistente | 1 | "Úsalo cuando…" |
| H-8 | Columna de códigos de máquina alineada a la derecha como si fueran cifras | Guía de tablas | Uso de máquinas | 1 | Alineada a la izquierda; las cifras siguen a la derecha |
| H-9 | Las pestañas de las secciones del laboratorio se veían como enlaces sueltos, sin forma de control | Norman (significante); heurística 4 | Secciones del laboratorio, como coordinador de soporte (frontend) | 2 | Selector segmentado, con la sección actual marcada por forma y peso, no solo por color |

Se verificó en el navegador que todas las rutas de las maquetas se muestran sin errores, que la confirmación enfoca "Volver" y devuelve el foco al cerrarse, que el aviso flotante aparece y desaparece solo, que a 375 px no hay desplazamiento horizontal y que las pantallas del núcleo (reservar, horario y cierre) siguen funcionando igual.

## 14.12 Justificación de los componentes visuales

Cada componente de las pantallas se eligió por un principio del curso. La tabla dice dónde aparece y por qué; la navegación ya se justificó en 14.1, los comportamientos comunes en 14.8 y los colores en 14.9.

| Componente | Dónde | Decisión | Fundamento |
| --- | --- | --- | --- |
| Selector segmentado | Sede al reservar; secciones de un laboratorio | Dos a cuatro opciones excluyentes, todas a la vista, con la elegida marcada por fondo y peso | Guía de componentes (opciones visibles en lugar de una lista desplegable cuando son pocas); heurística 6 |
| Chips | Día, hora de inicio y duración al reservar | Solo se muestran los valores posibles: días abiertos, horas con turno, duraciones que no pasan de 2 h ni del cupo semanal | Heurística 5 y N-7 (prevenir en lugar de avisar el error); ley de Hick (menos opciones) |
| Medidor del cupo | "Esta semana has reservado…" al reservar; horas de la semana en el horario | El límite se ve antes de elegir, no después de fallar | Heurística 1 (visibilidad del estado) |
| Plano del laboratorio | Elegir máquina; máquinas del laboratorio | Las máquinas en la misma disposición que en la sala (filas, pasillo, pizarra al frente), con su código pegado como etiqueta | Norman (correspondencia natural, *mapping*); heurística 2 (el mundo real); Gestalt (proximidad: dos puestos, pasillo, dos puestos) |
| Estados de máquina y turno | Plano, horario, etiquetas | Cada estado tiene forma y texto propios (lleno, vacío, borde rojo punteado, etiqueta) y no solo un color | WCAG 2.2 (1.4.1, uso del color); Gestalt (semejanza) |
| Cuadrícula semanal | Horario del laboratorio; disponibilidad al postularse | Días en columnas y horas en filas, como el horario de clases que el usuario ya conoce | Ley de Jakob; Gestalt (continuidad y región común) |
| Panel de asignación | Horario: al tocar una franja | A la derecha en escritorio y como hoja inferior en el celular; lista a cada asistente con lo que pasaría (traslape, tope, disponibilidad) antes de elegirlo | Heurística 5 y N-7; heurística 6 (la información está en pantalla, no en la memoria) |
| Un solo botón principal | Todas las pantallas | La acción que completa la tarea es el único botón relleno; las demás son secundarias o de texto | Guía de botones; ley de Hick; heurística 8 |
| Botón grande y en la zona del pulgar | Reservar, marcar entrada y salida | Objetivos de 44 px o más, al final del flujo y cerca del borde inferior en el celular | Ley de Fitts; WCAG 2.2 (2.5.8, tamaño del objetivo); N-10 |
| Botones de ícono | Flechas de semana, campana, usuario | Siempre con etiqueta accesible y descripción al pasar el puntero | Guía de botones de ícono; heurística 6 |
| Hoja de confirmación (modal) | Cerrar el mes y las acciones irreversibles de las maquetas | Dice la consecuencia en una frase; "Volver" va primero y recibe el foco; se cierra con Escape o tocando fuera | Heurísticas 3 y 5; N-9; guía de modales (salida clara) |
| Confirmación en la misma pantalla | Reserva creada, turno asignado, mes cerrado | El resultado reemplaza al formulario con los datos de lo que se hizo y la siguiente acción posible | Heurística 1; Norman (retroalimentación) |
| Aviso flotante | Botones de las maquetas | Mensaje breve que no bloquea y desaparece solo | Guía de componentes (aviso no intrusivo para confirmar) |
| Mensajes | Errores y avisos | Barra lateral de color más un texto en lenguaje sencillo con la salida; el rojo nunca es el texto | Heurística 9 y N-8; contraste de 14.9 |
| Estado vacío | Listas sin elementos | Explica por qué está vacía y qué hacer, con un botón cuando hay una salida | Heurística 1; heurística 10 (ayuda en contexto) |
| Tabla del cierre | Cierre de un mes | Cifras alineadas a la derecha y con dígitos del mismo ancho, líneas horizontales suaves, total al pie y la fila con horas sobre el tope resaltada con una marca, no solo color | Guía de tablas (Tufte: tinta para los datos); heurística 1 |
| Barras de uso | Uso de máquinas | Barras horizontales desde cero con un solo color, la cifra al lado, el cambio contra la semana anterior y la fecha y fuente de los datos | Guía de reportes (Few: entender de un vistazo; barras, no pastel) |
| Migas de pan y título | Escritorio | Dicen dónde está y permiten subir un nivel sin el botón atrás | Heurística 3 y N-5 |
| Escala tipográfica | Todas | Roboto con una escala corta de tamaños; los títulos se distinguen por tamaño y peso, no por color | Jerarquía visual; legibilidad (ISO 9241-11, eficiencia) |

## 14.13 Prototipos de baja fidelidad (wireframes)

Antes del prototipo de alta fidelidad se bocetaron en baja fidelidad las tres pantallas del núcleo, sin color ni tipografía, para decidir solo la estructura: qué información va primero, qué se elige en qué orden y dónde queda la acción principal. Se muestran como quedaron después de la primera revisión.

### Reservar una máquina (celular, 375 px)

```text
┌─────────────────────────────────┐
│ Laboratorio 1 · Edificio B3  🔔 👤│  ← título y contexto
├─────────────────────────────────┤
│ Lunes 30 nov. Abierto 11–15 y   │  ← cuándo está abierto (N-2)
│ 17–21.                          │
│ Te quedan 6 h esta semana.      │  ← cupo antes de elegir
│                                 │
│ ¿A qué hora llegas?             │
│ (11:30) (12:00) (12:30) (13:00) │  ← solo horas abiertas
│ ¿Cuánto tiempo?                 │
│ (30 min) (1 h) (1 h 30) (2 h)   │  ← solo duraciones posibles
│                                 │
│ Elige una máquina               │
│ ┌──────── Pizarra ────────┐     │
│ │ [01] [02]   [03] [04]   │     │  ← plano como la sala
│ │ [05] [06]   [07] [▒08]  │     │     ▒ = fuera de servicio
│ └─────────────────────────┘     │
├─────────────────────────────────┤
│ C1-03 · 17:00 a 19:00 [Reservar]│  ← barra fija: un solo botón
├─────────────────────────────────┤
│ Reservar  Mis reservas  Avisos  │  ← pestañas (≤ 5)
└─────────────────────────────────┘
```

### Horario y asignación (escritorio, 1280 px)

```text
┌──────────┬───────────────────────────────────────────────────────────┐
│ CompuLab │ Laboratorio 1 › Horario                         🔔  👤     │
│          ├───────────────────────────────────────────────────────────┤
│ Pendient.│ ‹ Semana del 30 nov al 6 dic ›              [Asignar turno]│
│▌Horario  │ ■ Asignado  ▨ Pendiente  □ Libre  ▧ Ya pasó               │
│ Cambios  │      lun   mar   mié   jue   vie   sáb   │ Asignar turno  │
│ Cobertura│ 7:00 ████  ████  ████  ████  ████        │ Día  [mié 2  ▾]│
│ Máquinas │ 11:00████  ████  ████  ████  ████        │ De [15▾] a [17▾]│
│          │ 15:00 □    ████   ▓▓   ████   □          │ ○ Andrés · 8 h │
│          │ 17:00████  ████  ████  ████  ████        │   fuera de disp.│
│          │                                          │ ● Laura · 0 h  │
│          │                                          │   disponible   │
│          │                                          │ [Asignar turno]│
└──────────┴──────────────────────────────────────────┴────────────────┘
```

### Cierre de un mes (escritorio)

```text
┌─────────────────────────────────────────────────────────────┐
│ Cierre mensual › Octubre de 2026                             │
├─────────────────────────────────────────────────────────────┤
│ ₡772 416,67   Total a 5 asistentes   [Descargar archivo]     │  ← la cifra primero
│ ▌2 asistentes tienen horas que no se pagan.                  │  ← lo que requiere atención
│ Asistente        Cat.  Normales  Recargo  No pagadas   Monto │
│ ▌José Brenes      A       68 h      0 h      20 h   146 200  │  ← fila marcada con texto
│   5 h sobre su tope en la semana del 5 oct.                  │
│ María Solano      A       84 h      0 h       0 h   180 600  │
│ Total                                               772 416  │
└─────────────────────────────────────────────────────────────┘
```

### Qué cambió del boceto a la alta fidelidad

| Decisión del boceto | Cambio en la alta fidelidad | Por qué |
| --- | --- | --- |
| La máquina se elegía antes que la hora | Primero hora y duración, después la máquina | Con la hora elegida el plano solo ofrece máquinas libres (heurística 5) |
| El formulario de asignación ocupaba toda la pantalla | Panel lateral que deja ver la cuadrícula | El coordinador ve la semana mientras decide (heurística 6) |
| La lista de asistentes no decía nada de cada uno | Cada asistente muestra horas, tope y si la franja le calza | Prevenir el error antes de enviar (N-7) |
| El cierre mostraba la tabla primero | El total y el aviso de horas no pagadas van arriba | Lectura de un vistazo (guía de reportes) |

## 14.14 Guía visual: grilla, tokens y componentes

La guía describe lo que ya está en `frontend/src/compartido/ui/estilos.css`; los colores y su contraste están en 14.9.

### Grilla y puntos de quiebre

| Ancho | Navegación | Contenido |
| --- | --- | --- |
| Menos de 768 px (celular) | Pestañas inferiores fijas, como máximo 5 | Una columna; margen lateral de 16 px; las acciones principales en una barra fija sobre las pestañas |
| 768 a 1023 px (tableta) | Pestañas inferiores | Dos columnas cuando la pantalla lo pide (por ejemplo, los dos formularios de una decisión) |
| 1024 px o más (escritorio) | Menú lateral fijo de 248 px | Contenido de hasta 1200 px; la cuadrícula del horario y su panel lado a lado |

Además: `pointer: coarse` sube a 44 px los objetivos de la cuadrícula de disponibilidad y `prefers-reduced-motion` quita las animaciones.

### Tokens

| Grupo | Valores | Uso |
| --- | --- | --- |
| Tipografía | Roboto (servida desde el propio sitio); escala de 13, 14, 16, 20, 28 y 44 px (`--t-xs` a `--t-xxl`) | 16 px el texto; 20 y 28 px los títulos; 44 px solo para la hora del turno y el total del cierre |
| Espaciado | 4, 8, 12, 16 y 28 px | 8 px entre botones y chips; 16 px entre elementos de una sección (`.pila`); 28 px entre secciones (`.pila-l`) |
| Radio | 6 px (`--radio`) | Botones, campos, tarjetas y paneles |
| Alto de una hora en el horario | 44 px (`--hora-alto`) | Cada franja es un objetivo táctil válido |
| Color por rol | `--texto-color`, `--texto-suave`, `--tenue`, `--linea`, `--accion`, `--seleccion` y el rojo solo como acento | Las pantallas usan roles, no valores, para que un cambio de paleta toque un solo lugar |

### Inventario de componentes (Atomic Design)

| Nivel | Componentes | Dónde están |
| --- | --- | --- |
| Átomos | Botón (principal, secundario, texto, peligro), botón de ícono, ícono, chip, campo (`input`, `select`, `textarea`), etiqueta de estado, punto de leyenda | Clases `.boton`, `.icono-boton`, `.chip`, `.campo`, `.etiqueta`; componente `Icono` |
| Moléculas | Selector segmentado, grupo de chips, medidor de cupo, mensaje (información, pendiente, error), puesto del plano con su cinta, celda del horario, fila de persona con su revisión | `.segmentado`, `.chips`, `.medidor`, `Mensaje`, `.puesto`, `.persona` |
| Organismos | Plano del laboratorio, cuadrícula del horario, panel de asignación, tabla del cierre, hoja de confirmación, barra de acción, estado vacío, barras de uso | `.plano`, `.horario`, `.panel`, `table`, `Hoja`, `.barra-accion`, `Vacio`, `.barras` |
| Plantillas | Esqueleto común: menú lateral o pestañas, encabezado con título, migas, campana y usuario | `Pagina` |
| Páginas | Las pantallas de 14.5 con datos reales (núcleo) o de ejemplo (maquetas) | `funcionalidades/*/pantallas.tsx` |

Regla para agregar una pantalla: se arma con piezas existentes; si hace falta una nueva, se agrega a `compartido/ui/` con su clase y se documenta en esta tabla, nunca con estilos sueltos dentro de la pantalla.

## 14.15 Revisión de accesibilidad con lector de pantalla

**Método.** Con la pila completa levantada en Docker se recorrieron las cuatro pantallas del núcleo (ingreso, reservar, horario y cierre del mes) y se inspeccionó el árbol de accesibilidad del navegador, que es lo que lee un lector de pantalla: nombre accesible de cada botón y enlace visible, etiqueta de cada campo, orden de los títulos, regiones (`main`, `nav`, `header`), regiones vivas, diálogos, tablas, íconos y foco con teclado.

**Lo que cumple:**
- Idioma de la página declarado (`lang="es"`) y un título distinto por pantalla ("Horario | CompuLab").
- Un solo `h1` por pantalla y sin saltos de nivel en los títulos.
- Todos los botones y enlaces visibles tienen nombre. Los que no tienen texto lo dicen con `aria-label`: cada puesto del plano dice su código y su estado ("C1-03, libre"), y cada celda libre del horario dice día, hora y estado ("lunes 30 de noviembre, 15:00, asignar turno").
- Todos los campos tienen etiqueta asociada.
- Los íconos son decorativos y están ocultos para el lector (`aria-hidden`); ninguna información depende solo de un ícono o un color.
- Cada columna del horario es un grupo con el nombre del día, así el lector anuncia el día al entrar a sus turnos.
- La hoja de confirmación es un diálogo modal (`role="dialog"`, `aria-modal`, título asociado), recibe el foco en "Volver" y lo devuelve al cerrarse.
- Los mensajes usan `role="status"` y los errores `role="alert"`.
- La tabla del cierre tiene título (`caption`) y encabezados con `scope`, y la fila con horas no pagadas lleva una nota en texto además de la marca visual.
- El foco es visible al navegar con teclado (`:focus-visible`).

**Hallazgos.** Severidad en la misma escala de 14.11.

| # | Hallazgo | Criterio WCAG 2.2 | Severidad | Recomendación |
| --- | --- | --- | --- | --- |
| A-1 | No hay enlace "Saltar al contenido": con teclado hay que recorrer el menú lateral en cada pantalla. Las regiones `main` y `nav` sí permiten saltar con un lector de pantalla. | 2.4.1 Evitar bloques | 2 | Agregar un enlace oculto hasta recibir el foco, como primer elemento de `Pagina` |
| A-2 | Algunos mensajes de resultado aparecen como un elemento nuevo con `role="status"`. Algunos lectores solo anuncian cambios dentro de una región viva que ya existía. | 4.1.3 Mensajes de estado | 2 | Una región viva permanente en `Pagina` que reciba el texto del resultado |
| A-3 | Los turnos de la cuadrícula del horario no reciben el foco. Se leen al recorrer la página con el lector, pero no con la tecla Tab. En el núcleo no tienen acción, por eso no es una barrera. | 2.1.1 Teclado | 1 | Cuando los turnos tengan acciones (reasignar, ver detalle), hacerlos botones |

Queda por hacer una prueba con lectores de pantalla reales (NVDA en Windows y TalkBack en Android) y con personas que los usan a diario. Va dentro del plan de 14.16.

## 14.16 Plan de medición con usuarios

**Objetivo.** Comprobar con usuarios reales que las tres tareas del núcleo cumplen los atributos de usabilidad del curso (ISO 9241-11: eficacia, eficiencia y satisfacción) y encontrar los problemas que la evaluación heurística no ve.

**Participantes.** Cinco por perfil, que según Nielsen bastan para encontrar la mayoría de los problemas de una ronda: estudiantes de la Escuela, asistentes, coordinadores de laboratorio y el coordinador de soporte (o quien lo reemplace). Se incluye al menos una persona que use lector de pantalla.

**Tareas y metas.**

| Perfil | Tarea | Éxito | Tiempo meta |
| --- | --- | --- | --- |
| Estudiante | Reservar una máquina para mañana de 17:00 a 19:00 | La reserva queda creada para esa franja | ≤ 90 s |
| Estudiante | Encontrar a qué hora tiene que presentarse | Dice la hora límite sin ayuda | ≤ 30 s |
| Coordinador de laboratorio | Asignar un turno libre a un asistente que no pase su tope | El turno queda asignado a alguien válido al primer intento | ≤ 2 min |
| Coordinador de laboratorio | Explicar por qué no puede asignar un turno a cierto asistente | Nombra la regla (tope, traslape o disponibilidad) | ≤ 30 s |
| Coordinador de soporte | Cerrar el mes anterior y descargar el archivo para Becas | Cierre hecho y archivo descargado | ≤ 2 min |
| Coordinador de soporte | Decir quién tiene horas que no se pagan y por qué | Nombra a los asistentes y el motivo | ≤ 45 s |

**Métricas.**
- **Eficacia:** tasa de éxito por tarea (meta ≥ 80 %) y errores por tarea.
- **Eficiencia:** tiempo en tarea (mediana contra la meta de la tabla).
- **Satisfacción:** una pregunta de facilidad después de cada tarea (escala de 1 a 7) y el cuestionario SUS al final.

**Cuestionario SUS.** Diez afirmaciones con escala de 1 (muy en desacuerdo) a 5 (muy de acuerdo):
1. Creo que me gustaría usar CompuLab con frecuencia.
2. Encontré CompuLab innecesariamente complicado.
3. Me pareció fácil de usar.
4. Creo que necesitaría ayuda de alguien con conocimientos técnicos para usarlo.
5. Las funciones de CompuLab están bien integradas.
6. Encontré demasiadas inconsistencias.
7. Creo que la mayoría de las personas aprendería a usarlo muy rápido.
8. Me pareció muy incómodo de usar.
9. Me sentí con confianza al usarlo.
10. Tuve que aprender muchas cosas antes de poder usarlo.

Puntaje: a las afirmaciones impares se les resta 1 y a 5 se le resta el valor de las pares; la suma se multiplica por 2,5 (de 0 a 100). Meta: promedio ≥ 75; menos de 68 (el promedio de referencia) obliga a rediseñar antes de la siguiente versión.

**Procedimiento.** Sesiones individuales de 30 minutos, en el celular para estudiantes y asistentes y en computadora para los coordinadores, con la versión de demostración y su hora simulada. Se pide pensar en voz alta y el moderador no ayuda salvo que la persona se rinda (cuenta como fracaso). Antes se pide consentimiento para tomar notas; no se graban caras ni se guardan datos personales.

**Análisis.** Cada problema observado se registra con la tarea, cuántos participantes lo tuvieron y su severidad (escala de 14.11). Los de severidad 3 y 4 se corrigen antes de la siguiente versión y se vuelve a medir con otros cinco participantes.

## 14.17 Pendiente en esta sección
- Confirmar con la Oficina de Comunicación y Mercadeo del TEC las reglas del "Manual de Web Institucional" y obtener el logotipo oficial. Depende de una gestión de la Escuela con esa oficina.
- Ejecutar el plan de 14.16 con usuarios reales, incluida la prueba con NVDA y TalkBack, y corregir los hallazgos A-1 y A-2 de 14.15.
