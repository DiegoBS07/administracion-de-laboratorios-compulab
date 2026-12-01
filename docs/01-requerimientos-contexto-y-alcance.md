# 1. Requerimientos, contexto y alcance

Este entregable reúne el contexto del problema (1.1), los requerimientos funcionales, las reglas de negocio y los requerimientos no funcionales (1.2) y el alcance de la entrega, con sus supuestos y riesgos (1.3).

## 1.1 Contexto

> Responde: ¿qué problema resuelve CompuLab, para quién y con qué se tiene que entender?
> Versión 2026-11-24.

### 1.1.1 Introducción

La Escuela de Computación mantiene cuatro laboratorios de cómputo en dos campus. No hay personal administrativo atendiéndolos: los cubren **asistentes estudiantiles**, estudiantes becados que trabajan por turnos y cobran por hora. La **Coordinación de Soporte** responde por los laboratorios; cada laboratorio tiene además un **coordinador de laboratorio**.

CompuLab es el sistema que va a ordenar las cuatro actividades que hoy se manejan a mano: **el reclutamiento de asistentes, el horario, el uso de las máquinas y el cálculo del pago**.

### 1.1.2 Descripción del problema

Hoy el horario vive en una hoja de cálculo compartida, las postulaciones llegan por correo, los cambios de turno se acuerdan por mensajería y las máquinas se ocupan por orden de llegada. Eso produce los mismos problemas cada semestre:

| # | Problema observado | Consecuencia | Cómo lo ataca CompuLab |
| --- | --- | --- | --- |
| P-1 | Turnos que quedan sin cubrir y nadie lo nota | El laboratorio abre tarde o no abre | Detección automática de turnos vacantes y no cubiertos, con aviso al coordinador (RF-08, RF-19, RF-20) |
| P-2 | Cambios de turno que nunca se registran | Las horas reportadas no son las trabajadas | Los cambios pasan por el sistema con aprobación (CU-07 a CU-09) y el pago sale de las marcas reales (RF-18, CU-14) |
| P-3 | Asistentes que pasan su tope de horas y se enteran un mes después | Becas rechaza el reporte | El sistema impide asignar por encima del tope (RN-07) y reporta lo que se trabajó de más (RN-24) |
| P-4 | Estudiantes que llegan y no hay máquina, o el laboratorio está cerrado | Pérdida de tiempo y quejas | Reservas solo en franjas cubiertas por un turno, con reglas de uso y avisos si la franja se cae (CU-11, RN-15, RN-19) |

### 1.1.3 Objetivos del sistema

1. Que ningún turno quede sin cubrir sin que el coordinador se entere a tiempo.
2. Que el horario respete siempre las reglas de traslape, tope semanal y disponibilidad.
3. Que un estudiante con reserva encuentre su máquina y el laboratorio abierto.
4. Que el cálculo mensual del pago refleje lo trabajado de verdad y llegue a Becas en el formato que acepta.
5. Que el sistema responda rápido y siga disponible en los picos del TEC (matrícula, finales).

### 1.1.4 Grupos de interés

| Grupo | Qué gana o pierde con el sistema |
| --- | --- |
| Coordinación de Soporte (coordinador de soporte) | Control sobre todos los laboratorios; selección de asistentes; cierre mensual correcto; datos de uso para justificar presupuesto. |
| Coordinadores de laboratorio | Armar el horario sin violar reglas; enterarse de turnos caídos; aprobar cambios con información confiable. |
| Asistentes estudiantiles | Saber su horario; intercambiar turnos de forma ordenada; cobrar lo que trabajaron; no pasarse del tope. |
| Estudiantes de la Escuela | Reservar una máquina con certeza de que el laboratorio estará abierto. Son los más numerosos. |
| Postulantes | Postularse y conocer el resultado de forma ordenada. |
| Oficina de Becas / Planilla | Recibir cada mes un archivo correcto que no tenga que rechazar. |
| Centro de Cómputo | Que la integración con el directorio institucional sea estable y respete sus reglas. |
| Escuela de Computación | Laboratorios abiertos cuando se promete y uso de recursos sin costo de licencias ni nube. |

### 1.1.5 Actores

| Actor | Tipo | Qué viene a hacer al sistema |
| --- | --- | --- |
| Estudiante de la Escuela | Humano | Reservar una máquina y usarla. |
| Postulante | Humano | Postularse a la convocatoria del semestre. |
| Asistente estudiantil | Humano | Consultar su horario, marcar entrada y salida, ofrecer y tomar turnos, reportar máquinas dañadas o reparadas. |
| Coordinador de laboratorio | Humano | Armar el horario de su laboratorio, aprobar cambios de turno y vigilar la cobertura. |
| Coordinador de soporte | Humano | Reclutar y administrar asistentes, configurar tarifas, cerrar el mes, ver todo y resolver excepciones. |
| Reloj | No humano | Disparar los procesos que dependen del tiempo: vencer ofertas, liberar reservas, detectar turnos no cubiertos y cerrar el mes. |

Un mismo usuario puede tener más de un rol (por ejemplo, un asistente también reserva máquinas como estudiante).

### 1.1.6 Sistemas externos

| Sistema | Quién lo opera | Para qué lo usa CompuLab | Estilo de integración |
| --- | --- | --- | --- |
| Directorio institucional | Centro de Cómputo | Saber quién es quién al iniciar sesión (identidad y condición de estudiante). | Petición-respuesta (LDAP u OIDC, a confirmar) |
| Oficina de Becas / Planilla | Becas | Recibir el resultado del cierre mensual. No usa el sistema. | Transferencia de archivo (CSV) |
| Correo institucional (SMTP) | TEC | Enviar avisos a estudiantes, asistentes y coordinadores. | Envío diferido |

Por qué se eligió cada estilo, qué hubo que aceptar y cómo se comporta CompuLab si el otro lado falla: `05-arquitectura.md` (5.2, "Integraciones con sistemas externos") y QA-9 en `03-atributos-de-calidad.md`.

### 1.1.7 Diagrama de contexto (C4 nivel 1)

Sin tecnologías: solo el sistema, quién lo usa y con qué se habla.

```mermaid
---
title: CompuLab · Vista de contexto (C4 nivel 1) · 2026-11-24
---
flowchart LR
    EST["Estudiante de la Escuela<br/>[Persona]"]
    POS["Postulante<br/>[Persona]"]
    ASI["Asistente estudiantil<br/>[Persona]"]
    CL["Coordinador de laboratorio<br/>[Persona]"]
    CS["Coordinador de soporte<br/>[Persona]"]
    REL(["Reloj<br/>[Actor temporal]"])

    SYS["CompuLab<br/>Reclutamiento, horarios,<br/>reservas de máquinas y<br/>cálculo de pago"]

    DIR["Directorio institucional<br/>[Sistema externo · Centro de Cómputo]"]
    BEC["Oficina de Becas / Planilla<br/>[Organización externa]"]
    MAIL["Correo institucional<br/>[Sistema externo]"]

    EST -- "reserva máquinas" --> SYS
    POS -- "se postula" --> SYS
    ASI -- "marca entrada/salida,<br/>ofrece y toma turnos" --> SYS
    CL -- "arma el horario,<br/>aprueba cambios" --> SYS
    CS -- "recluta, configura tarifas,<br/>consulta cierres y métricas" --> SYS
    REL -- "dispara procesos<br/>por tiempo" --> SYS

    SYS -- "verifica identidad" --> DIR
    SYS -- "entrega archivo<br/>mensual de pago" --> BEC
    SYS -- "envía avisos" --> MAIL
```

Leyenda: rectángulo = persona o sistema; óvalo = actor temporal; flecha = qué hace o pide, en el sentido de quien inicia.

### 1.1.8 Catálogo de drivers

Los drivers son lo que empuja la arquitectura. El detalle de cada uno está en el archivo indicado.

| Código | Driver | Medida resumida | Detalle |
| --- | --- | --- | --- |
| FP-1 | Asignar un turno respetando todas sus reglas | Ninguna asignación viola RN-04 a RN-09 | `01-requerimientos-contexto-y-alcance.md`, CU-06 |
| FP-2 | Reservar una máquina respetando sus reglas | Ninguna reserva viola RN-15 a RN-17 ni RN-20 | `01-requerimientos-contexto-y-alcance.md`, CU-11 |
| FP-3 | Cerrar el mes y generar el archivo para Becas | El cálculo coincide con la regla en el 100 % de los casos de prueba | `01-requerimientos-contexto-y-alcance.md`, CU-14 |
| QA-1 | Rendimiento | p95 ≤ 1 s en operaciones de usuario | `03-atributos-de-calidad.md` |
| QA-2 | Disponibilidad | Recuperación automática ≤ 1 min | `03-atributos-de-calidad.md` |
| QA-3 | Aislamiento de picos externos | QA-1 se mantiene en matrícula y finales | `03-atributos-de-calidad.md` |
| QA-4 | Integridad ante concurrencia | 0 violaciones de reglas con solicitudes simultáneas | `03-atributos-de-calidad.md` |
| QA-5 | Modificabilidad de tarifas | Cambio sin tocar código | `03-atributos-de-calidad.md` |
| QA-6 | Comprobabilidad | Dominio probado sin BD, red ni reloj | `03-atributos-de-calidad.md` |
| QA-7 | Seguridad (autorización) | 0 operaciones fuera del alcance del rol | `03-atributos-de-calidad.md` |
| QA-8 | Usabilidad móvil | Marcar entrada en ≤ 10 s | `03-atributos-de-calidad.md` |
| QA-9 | Tolerancia a la caída del Directorio | 100 % de sesiones abiertas siguen; 0 accesos sin identidad | `03-atributos-de-calidad.md` |
| R-1 a R-4 | Contenedores Linux, PostgreSQL 14, sin nube, código abierto | No negociables (cliente) | `04-restricciones-tecnologicas.md` |
| R-5 a R-10 | Exigencias del núcleo ejecutable (interfaces inyectadas, pruebas con dobles, funciones de aptitud, README) | No negociables (curso) | `04-restricciones-tecnologicas.md` |

### 1.1.9 Glosario

| Término | Definición en CompuLab |
| --- | --- |
| Asistente activo | Asistente admitido en el semestre en curso que no ha renunciado ni ha sido dado de baja. Solo a él se le asignan turnos. |
| Bloque de disponibilidad | Día de la semana con hora de inicio y fin en que un postulante declaró que puede trabajar. |
| Categoría | Una de las dos clases de asistente; determina la tarifa por hora. |
| Cierre mensual | Cálculo, el día 1, de las horas y el pago de cada asistente por el mes anterior. Una vez hecho, no cambia. |
| Franja | Intervalo de tiempo con inicio y fin (por ejemplo, de un turno o de una reserva). |
| Laboratorio abierto | Laboratorio con un turno en curso cuyo asistente marcó entrada. |
| Marca | Registro de entrada o de salida de un asistente en su turno, hecho con el celular en la puerta del laboratorio. |
| Oferta de turno | Publicación de un turno propio para que otro asistente del mismo laboratorio lo tome. |
| Recargo | Porcentaje adicional sobre la tarifa para horas de turnos que empiezan a las 18:00 o después, o en sábado o domingo. |
| Reserva activa | Reserva que todavía no terminó y no fue cancelada ni liberada. |
| Semana | De lunes 00:00 a domingo 23:59 (SUP-05). |
| Tope semanal | Máximo de horas por semana que Becas permite a un asistente. |
| Turno | Un laboratorio, una fecha, una hora de inicio, una hora de fin y exactamente un asistente responsable. |
| Turno no cubierto | Turno que terminó sin que su asistente marcara entrada. |
| Turno vacante | Turno futuro que se quedó sin responsable porque el asistente renunció o fue dado de baja. |

## 1.2 Requerimientos

> Responde: ¿qué tiene que hacer CompuLab y bajo qué reglas?
> Los requerimientos de calidad están en `03-atributos-de-calidad.md` y las restricciones en `04-restricciones-tecnologicas.md`.
> Versión 2026-11-24.

Columna **Núcleo**: ✔ = se implementa en el núcleo ejecutable; vacío = se diseña pero no se programa en esta entrega.

### 1.2.1 Requerimientos funcionales

#### Identidad y acceso
| ID | Requerimiento | Actor | CU | Núcleo |
| --- | --- | --- | --- | --- |
| RF-01 | Iniciar sesión con las credenciales del Directorio institucional; el sistema obtiene nombre, carné, correo y condición de estudiante. | Todos | — (subfunción) | |
| RF-02 | Asignar a un usuario el rol de coordinador de un laboratorio. | Coord. soporte | — | |

#### Reclutamiento y asistentes
| ID | Requerimiento | Actor | CU | Núcleo |
| --- | --- | --- | --- | --- |
| RF-03 | Abrir y cerrar la convocatoria del semestre. | Coord. soporte | CU-01 | |
| RF-04 | Postularse indicando bloques de disponibilidad y laboratorios de interés. | Postulante | CU-02 | |
| RF-05 | Registrar la entrevista: quién la hizo, cuándo y con qué resultado. | Coord. soporte | CU-03 | |
| RF-06 | Admitir al postulante asignándole categoría y tope semanal, o rechazarlo. | Coord. soporte | CU-03 | |
| RF-07 | Corregir el tope semanal de un asistente, conservando el historial. | Coord. soporte | CU-04 | |
| RF-08 | Terminar la asistencia por renuncia o por baja; los turnos futuros quedan vacantes y se avisa. | Asistente / Coord. soporte | CU-05 | |
| RF-09 | Registrar tarifas por categoría y porcentaje de recargo con fecha de vigencia. | Coord. soporte | CU-15 | |

#### Horarios y turnos
| ID | Requerimiento | Actor | CU | Núcleo |
| --- | --- | --- | --- | --- |
| RF-10 | Asignar un turno a un asistente validando RN-04 a RN-09. | Coord. laboratorio (su lab) / Coord. soporte (todos) | CU-06 | ✔ |
| RF-11 | Consultar el horario semanal de un laboratorio. | Coord. laboratorio / Coord. soporte / Asistente | CU-06 (apoyo) | ✔ |
| RF-12 | Reasignar o eliminar un turno futuro, con las mismas validaciones que al asignar. | Coord. laboratorio / Coord. soporte | CU-06 (variante) | |
| RF-13 | Aceptar o rechazar un turno asignado fuera de la disponibilidad declarada. | Asistente | CU-06 (ext 4c) | |
| RF-14 | Ofrecer un turno propio y retirar la oferta mientras nadie la haya tomado. | Asistente | CU-07 | |
| RF-15 | Tomar una oferta de un asistente del mismo laboratorio. | Asistente | CU-08 | |
| RF-16 | Aprobar o rechazar la toma de una oferta, revalidando traslape y tope. | Coord. laboratorio | CU-09 | |
| RF-17 | Vencer automáticamente las ofertas no tomadas 24 h antes del turno. | Reloj | — (regla RN-11) | |

#### Asistencia
| ID | Requerimiento | Actor | CU | Núcleo |
| --- | --- | --- | --- | --- |
| RF-18 | Marcar entrada y salida del turno desde el celular, en el laboratorio. | Asistente | CU-10 | |
| RF-19 | Marcar como no cubierto el turno que termina sin entrada, y avisar al coordinador y a los estudiantes con reserva. | Reloj | — (regla RN-13) | |
| RF-20 | Consultar, para una semana, los turnos vacantes y los no cubiertos. | Coord. laboratorio / Coord. soporte | CU-16 | |
| RF-21 | Regularizar una marca incompleta (entrada sin salida) antes del cierre. | Coord. laboratorio | CU-10 (variante) | |

#### Máquinas y reservas
| ID | Requerimiento | Actor | CU | Núcleo |
| --- | --- | --- | --- | --- |
| RF-22 | Consultar las franjas en que un laboratorio estará abierto y las máquinas libres. | Estudiante | CU-11 (apoyo) | ✔ |
| RF-23 | Reservar una máquina validando RN-15 a RN-17 y RN-20. | Estudiante | CU-11 | ✔ |
| RF-24 | Cancelar una reserva propia. | Estudiante | CU-11 (variante) | |
| RF-25 | Confirmar la presentación al llegar a la máquina. | Estudiante | CU-11 (variante) | |
| RF-26 | Liberar automáticamente la reserva sin presentación a los 15 minutos. | Reloj | — (regla RN-18) | |
| RF-27 | Marcar una máquina fuera de servicio, cancelar sus reservas futuras y avisar a los afectados. | Asistente de turno / Coordinadores | CU-12 | |
| RF-28 | Registrar que una máquina fue reparada. | Asistente / Coordinadores | CU-13 | |
| RF-29 | Consultar por laboratorio y semana las máquinas fuera de servicio y el uso de las demás. | Coord. soporte (todos) / Coord. laboratorio (el suyo) | CU-17 | |
| RF-30 | Mantener el catálogo de laboratorios y máquinas (identificador y laboratorio). | Coord. soporte | — | |

#### Liquidación
| ID | Requerimiento | Actor | CU | Núcleo |
| --- | --- | --- | --- | --- |
| RF-31 | Cerrar el mes anterior el día 1: horas efectivas y monto por asistente. | Reloj (o Coord. soporte si no corrió) | CU-14 | ✔ |
| RF-32 | Generar el archivo CSV para Becas/Planilla y permitir descargarlo. | Reloj / Coord. soporte | CU-14 | ✔ |
| RF-33 | Informar al coordinador de soporte las horas trabajadas por encima del tope, que no se pagan. | Reloj | CU-14 | ✔ |
| RF-34 | Registrar una constancia de corrección sobre un mes cerrado, sin recalcularlo. | Coord. soporte | — | |

#### Notificaciones
| ID | Requerimiento | Actor | CU | Núcleo |
| --- | --- | --- | --- | --- |
| RF-35 | Avisar en la aplicación y por correo los eventos de la tabla 1.2.4. | Sistema → destinatarios | varios | Parcial: en el núcleo se registra el aviso a través del puerto `Notificador` (doble de prueba) |

### 1.2.2 Reglas de negocio

#### Reclutamiento y asistentes
- **RN-01** Hay una convocatoria por semestre; solo se aceptan postulaciones mientras está abierta. Un estudiante tiene como máximo una postulación por convocatoria.
- **RN-02** Una postulación indica al menos un bloque de disponibilidad y al menos un laboratorio.
- **RN-03** Admitir exige asignar una de las dos categorías y un tope semanal mayor que cero. Un rechazado puede postularse el semestre siguiente sin impedimento.
- **RN-04** Un asistente está activo desde su admisión hasta el fin del semestre, salvo que renuncie o lo den de baja. A un asistente no activo no se le asignan turnos. Al dejar de estar activo, sus turnos futuros quedan **vacantes** y se avisa a los coordinadores de los laboratorios afectados y al coordinador de soporte.

#### Horarios y turnos
- **RN-05** Un turno tiene un laboratorio, una fecha dentro del semestre, una hora de inicio menor que la hora de fin (el mismo día, SUP-21) y **exactamente un** asistente responsable. No hay turnos compartidos.
- **RN-06** Un asistente no puede tener dos turnos que se traslapen, aunque sean de laboratorios o campus distintos. Dos franjas se traslapan si comparten algún instante con duración mayor que cero (un turno que termina a las 10:00 no traslapa con uno que empieza a las 10:00).
- **RN-07** En ninguna semana la suma de horas programadas de los turnos de un asistente puede superar su tope semanal vigente. Se cuentan todos sus turnos de esa semana salvo los vacantes y los rechazados.
- **RN-08** La franja de un turno debe quedar completamente dentro de un bloque de disponibilidad declarado para ese día de la semana (los bloques contiguos del mismo día cuentan como uno solo). Si no, el turno queda **pendiente de aceptación** del asistente; si lo rechaza, el turno se descarta.
- **RN-09** Un laboratorio no tiene dos turnos que se traslapen: en cada franja hay un solo responsable (SUP-22).
- **RN-10** Una oferta solo la ven los asistentes activos del mismo laboratorio. El primero que la toma queda como candidato; el coordinador de laboratorio aprueba o rechaza sin dar razón. Al aprobar se vuelven a verificar RN-04, RN-06 y RN-07 sobre quien la toma; si alguna falla, no se puede aprobar.
- **RN-11** Una oferta no tomada vence 24 horas antes del inicio del turno y el turno vuelve a ser responsabilidad de quien lo ofreció. Quien ofreció puede retirarla mientras nadie la haya tomado. Una oferta tomada y pendiente de aprobación no vence (SUP-10).

#### Asistencia
- **RN-12** El asistente marca entrada desde 15 minutos antes del inicio hasta el fin del turno, y salida después de la entrada (SUP-23). Las horas trabajadas de un turno son la intersección entre [entrada, salida] y [inicio, fin] del turno (SUP-07).
- **RN-13** Si un turno termina sin marca de entrada queda **no cubierto** y se avisa al coordinador del laboratorio. A los 15 minutos del inicio sin entrada se envía un aviso temprano (SUP-09).
- **RN-14** Un laboratorio está **abierto** mientras hay un turno en curso con entrada marcada; si no, está cerrado.

#### Máquinas y reservas
- **RN-15** Solo se reserva dentro de una franja completamente cubierta por turnos asignados o en curso del laboratorio de la máquina (pueden ser turnos contiguos de asistentes distintos). No cuentan los turnos pendientes de aceptación, vacantes ni descartados.
- **RN-16** Una reserva dura como máximo 2 horas, su inicio es menor que su fin, empieza en el futuro y su día es hoy o alguno de los 6 días siguientes: 7 días contando hoy (SUP-15).
- **RN-17** Un estudiante tiene como máximo **una** reserva activa a la vez y como máximo **6 horas** reservadas por semana. Para las 6 horas cuentan las reservas activas, en uso, finalizadas y liberadas por no presentación; no cuentan las canceladas.
- **RN-18** Si el estudiante no confirma su presentación dentro de los primeros 15 minutos, la reserva se libera sola y la máquina queda disponible.
- **RN-19** Si un turno queda vacante o no cubierto, las reservas de esa franja se cancelan y se avisa a cada estudiante (SUP-24).
- **RN-20** Una máquina fuera de servicio no se puede reservar. Al marcarla fuera de servicio se cancelan sus reservas futuras y se avisa a los afectados. Vuelve a estar disponible cuando un asistente o coordinador registra la reparación.

#### Liquidación
- **RN-21** El día 1 de cada mes se cierra el mes anterior con las horas trabajadas según las marcas (RN-12).
- **RN-22** La tarifa base de cada hora es la de la categoría del asistente, vigente en la fecha del turno.
- **RN-23** Las horas de turnos que **empiezan** a las 18:00 o después, y las de turnos en sábado o domingo, se pagan con recargo. El recargo no se acumula (un turno de sábado a las 19:00 lleva un solo recargo). El porcentaje es el vigente en la fecha del turno.
- **RN-24** Las horas trabajadas por encima del tope semanal no se pagan: quedan registradas como no pagadas y se informan al coordinador de soporte. El exceso se determina recorriendo la semana en orden cronológico (SUP-05).
- **RN-25** Un mes cerrado no se recalcula ni se corrige. Los errores se arreglan fuera del sistema y se deja una constancia.
- **RN-26** El cierre de un mes se hace una sola vez: si se intenta de nuevo, el sistema devuelve el cierre existente.
- **RN-27** Los montos se calculan en colones con céntimos enteros (sin decimales flotantes); cada línea se redondea al céntimo, mitad hacia arriba (SUP-25).

### 1.2.3 Permisos por rol

Leyenda: ✔ permitido · L = solo su laboratorio · P = solo lo propio · — no aplica / no permitido

| Acción | Estudiante | Postulante | Asistente | Coord. lab | Coord. soporte |
| --- | --- | --- | --- | --- | --- |
| Postularse | — | ✔ | — | — | — |
| Abrir convocatoria, entrevistar, admitir o rechazar | — | — | — | — | ✔ |
| Corregir tope, dar de baja | — | — | — | — | ✔ |
| Renunciar | — | — | P | — | — |
| Configurar tarifas y recargo | — | — | — | — | ✔ |
| Ver horario | franjas abiertas | — | sus labs | L | ✔ |
| Asignar, reasignar o eliminar turnos | — | — | — | L | ✔ |
| Aceptar turno fuera de disponibilidad | — | — | P | — | — |
| Ofrecer o retirar oferta | — | — | P | — | — |
| Tomar oferta | — | — | mismo lab | — | — |
| Aprobar o rechazar toma de oferta | — | — | — | L | ✔ |
| Marcar entrada y salida | — | — | P | — | — |
| Regularizar marca incompleta | — | — | — | L | ✔ |
| Consultar turnos vacantes y no cubiertos | — | — | — | L | ✔ |
| Reservar, cancelar, confirmar presentación | ✔ | — | ✔ (como estudiante) | — | — |
| Marcar máquina fuera de servicio | — | — | lab de su turno en curso | L | ✔ |
| Registrar reparación | — | — | lab de su turno en curso | L | ✔ |
| Ver métricas de máquinas | — | — | — | L | ✔ |
| Cerrar mes, descargar archivo, registrar constancia | — | — | — | — | ✔ |
| Administrar laboratorios, máquinas y coordinadores | — | — | — | — | ✔ |

La autorización se verifica en el backend en cada operación, no solo ocultando botones en la interfaz.

### 1.2.4 Avisos que el sistema debe enviar

| Evento | Destinatarios | Regla |
| --- | --- | --- |
| Turno asignado fuera de disponibilidad | Asistente | RN-08 |
| Turnos que quedan vacantes por renuncia o baja | Coordinadores de los labs afectados, coordinador de soporte | RN-04 |
| Oferta tomada, pendiente de aprobación | Coordinador del laboratorio | RN-10 |
| Toma aprobada o rechazada | Quien ofreció y quien tomó | RN-10 |
| Oferta vencida | Quien ofreció | RN-11 |
| Turno sin entrada a los 15 minutos | Coordinador del laboratorio | RN-13 |
| Turno no cubierto | Coordinador del laboratorio | RN-13 |
| Reserva cancelada (turno caído o máquina dañada) | Estudiante | RN-19, RN-20 |
| Reserva liberada por no presentación | Estudiante | RN-18 |
| Horas sobre el tope en el cierre | Coordinador de soporte | RN-24 |
| Cierre mensual listo | Coordinador de soporte | RN-21 |

### 1.2.5 Requerimientos no funcionales

Se expresan como escenarios de calidad medibles en `03-atributos-de-calidad.md` (QA-1 a QA-9) y como restricciones en `04-restricciones-tecnologicas.md` (R-1 a R-10).

## 1.3 Alcance

> Responde: ¿qué entra, qué no entra, qué se programa en esta entrega y qué se supuso donde el enunciado no es claro?
> Versión 2026-11-24.

### 1.3.1 Lo que entra en el sistema (diseño completo)

| Área | Incluye | Requerimientos |
| --- | --- | --- |
| Reclutamiento | Convocatoria por semestre, postulación con disponibilidad y laboratorios, entrevista, admisión con categoría y tope, rechazo. | RF-03 a RF-06 |
| Asistentes | Corrección del tope, renuncia y baja con turnos vacantes y aviso. | RF-07, RF-08 |
| Tarifas | Tarifas por categoría y porcentaje de recargo, con vigencia. | RF-09 |
| Horarios | Asignación con validaciones, consulta, reasignación, aceptación fuera de disponibilidad, ofertas, toma y aprobación, vencimiento. | RF-10 a RF-17 |
| Asistencia | Marcas desde el celular, turnos no cubiertos, consulta semanal de cobertura, regularización. | RF-18 a RF-21 |
| Máquinas y reservas | Consulta de disponibilidad, reserva, cancelación, presentación, liberación automática, fuera de servicio, reparación, métricas, catálogo. | RF-22 a RF-30 |
| Liquidación | Cierre mensual, archivo para Becas, horas sobre el tope, constancia de corrección. | RF-31 a RF-34 |
| Transversal | Inicio de sesión con el Directorio, roles por laboratorio, avisos en la app y por correo. | RF-01, RF-02, RF-35 |

### 1.3.2 Lo que NO entra (exclusiones del enunciado)

| Exclusión | Qué significa en el diseño | Lo que sí queda dentro |
| --- | --- | --- |
| **Asignación de becas y sus requisitos** | No hay reglas para decidir quién merece beca, ni cálculo de categoría o tope, ni consulta a sistemas de Becas. | El coordinador de soporte **registra** categoría y tope, y los corrige si Becas los cambia. El sistema solo los **usa**. |
| **El pago propiamente dicho** | No hay transferencias, banco, pasarela, comprobantes ni seguimiento de si se pagó. | El **cálculo** mensual y el **archivo** que se entrega a Becas/Planilla. |
| **Inventario de hardware** | No hay especificaciones, número de serie, software instalado, garantías ni historial técnico de reparaciones. | Qué máquinas hay en cada laboratorio (identificador) y si están **en servicio o no**, con fechas, solo para la métrica semanal. |

Consecuencias de lo anterior (decisiones del equipo, no exclusiones del enunciado):
- Un mes cerrado no se corrige dentro del sistema; solo se anota la constancia (RN-25).
- El archivo no se envía automáticamente a Becas: el coordinador de soporte lo descarga y lo entrega (ADR-0007).
- No se monta infraestructura de alta disponibilidad empresarial; basta Docker Compose con reinicio automático y respaldos (ADR-0004).

### 1.3.3 Núcleo ejecutable (lo que se programa en esta entrega)

| Código | Funcionalidad prioritaria | Caso de uso | Requerimientos | Medida de aceptación |
| --- | --- | --- | --- | --- |
| **FP-1** | Asignar un turno a un asistente, con todas sus reglas | CU-06 | RF-10, RF-11 | Una prueba por poscondición del contrato y una por extensión; todas pasan. |
| **FP-2** | Reservar una máquina, con todas sus reglas | CU-11 | RF-22, RF-23 | Ídem. |
| **FP-3** | Cerrar el mes, calcular el pago de cada asistente y generar el archivo para Becas | CU-14 | RF-31 a RF-33 | Ídem, más casos de cálculo: recargo nocturno, fin de semana, exceso de tope, cambio de tarifa a mitad de mes. |

Además, según el enunciado:

| Pieza | Mínimo exigido | Cómo se cumple |
| --- | --- | --- |
| Pantallas | Front-end con criterios UX/UI; no necesita base de datos. | Las tres pantallas de 1.3.4, con datos simulados o contra la API. |
| Clases de dominio | Invariantes verificadas en el constructor y atributos privados; nada de modelo anémico. | `Turno`, `Reserva`, `CierreMensual`, etc. con campos `#privados` y fábricas que validan. |
| Dependencias externas | Interfaces inyectadas; sin red, archivos ni reloj en el dominio. | Puertos en `07-componentes.md` (`Reloj`, repositorios, `Notificador`, `GeneradorArchivoBecas`). |
| Pruebas | Una por poscondición y una por extensión, con dobles. | Vitest con dobles escritos a mano (fakes en memoria). |
| Funciones de aptitud | Al menos dos que fallen el build, cada una con su prueba que planta una violación. | FA-1 y FA-2 en `05-arquitectura.md`. |
| README | Instalar y correr pruebas en ≤ 10 líneas. | `README.md` de la raíz. |

Fuera del núcleo ejecutable (se diseña, no se programa): todo lo demás de 1.3.1, incluidos el Directorio real, el correo real y el reloj programado. En el núcleo se sustituyen por dobles detrás de los mismos puertos. La persistencia en PostgreSQL sí se implementó (etapa de persistencia de la implementación, `05-arquitectura.md` 5.11), aunque las pruebas exigidas por el curso siguen corriendo sin base de datos.

### 1.3.4 Pantallas mínimas del núcleo ejecutable

| Pantalla | Usuario | Contenido mínimo | CU |
| --- | --- | --- | --- |
| Horario del laboratorio | Coordinador de laboratorio | Semana del laboratorio en cuadrícula; formulario para asignar turno (asistente, fecha, inicio, fin); mensaje claro por cada regla que falla (traslape con el turno X, tope de N h superado, asistente inactivo, fuera de disponibilidad → queda pendiente). | CU-06 |
| Reservar máquina | Estudiante | Selección de laboratorio y día; franjas abiertas; máquinas libres y fuera de servicio; formulario de reserva; mensajes por cada regla (más de 2 h, ya tiene una activa, superaría 6 h, laboratorio cerrado en esa franja). | CU-11 |
| Cierre mensual | Coordinador de soporte | Mes a cerrar; resultado por asistente (horas normales, con recargo, no pagadas y monto); horas sobre el tope destacadas; descarga del CSV. | CU-14 |

La navegación por rol, las rutas y el flujo de cada una de estas pantallas están en `14-diseno-ux-ui.md`; el prototipo navegable está en `docs/prototipo/` y la aplicación, en `frontend/` (14.10).

### 1.3.5 Supuestos de interpretación

Donde el enunciado es ambiguo se adopta el supuesto de la tabla para poder avanzar. **Estado: adoptados por el equipo, pendientes de validar con el profesor.** Si alguno cambia, se actualizan las reglas que lo citan.

| ID | Ambigüedad | Supuesto adoptado | Afecta |
| --- | --- | --- | --- |
| SUP-01 | "No existen turnos sin asistente", pero el coordinador consulta "turnos sin asignar" y una baja deja turnos "sin cubrir". | La invariante aplica al **crear** un turno. Si el asistente deja de estar activo, el turno pasa a **vacante** hasta que se reasigne; eso es lo que se lista como "sin asignar". | RN-04, RN-05 |
| SUP-02 | El enunciado dice que el archivo va a "Becas" y también "a Planilla". | Es el mismo receptor: Planilla de la Oficina de Becas. | RF-32 |
| SUP-03 | No se define el formato del "archivo que Becas acepta". | CSV UTF-8 separado por comas con encabezado: `mes,carne,nombre,categoria,horas_normales,horas_con_recargo,horas_no_pagadas,monto_colones`. | RF-32 |
| SUP-04 | No se define el protocolo del Directorio. | LDAP u OIDC detrás del puerto `DirectorioInstitucional`; se confirma con el Centro de Cómputo. | RF-01 |
| SUP-05 | No se define "semana" ni qué pasa con la semana que cruza dos meses. | Semana de lunes 00:00 a domingo 23:59. El exceso se calcula sobre la semana completa en orden cronológico: las primeras horas hasta el tope se pagan, las siguientes no. Cada hora se liquida en el mes en que se trabajó. | RN-07, RN-24 |
| SUP-06 | Recargo nocturno: "turnos que empiezan a las 6 p. m. o después". | Se usa la hora de inicio **programada** del turno; un turno de 16:00 a 20:00 no lleva recargo. Nocturno y fin de semana no se acumulan. | RN-23 |
| SUP-07 | Se paga "lo que estuvo de verdad": ¿y si llega antes o se queda después? | Horas trabajadas = intersección de las marcas con la franja del turno. Llegar tarde descuenta; quedarse de más no suma. | RN-12 |
| SUP-08 | Qué pasa si marca entrada y no marca salida. | El turno queda con **marca incompleta**; el coordinador lo regulariza antes del cierre. Si no se regulariza, esas horas no se pagan y el cierre las reporta. | RF-21, CU-14 |
| SUP-09 | El turno es "no cubierto" recién al terminar, pero quien reservó necesita saberlo antes. | Aviso temprano al coordinador a los 15 minutos sin entrada; el estado "no cubierto" se asigna al terminar. | RN-13 |
| SUP-10 | Una oferta tomada pero no aprobada cuando faltan menos de 24 h. | No vence mientras espera aprobación. Si al iniciar el turno no se aprobó, el turno sigue con quien lo ofreció. | RN-11 |
| SUP-11 | Al aprobar una toma, ¿se valida la disponibilidad declarada? | No: quien toma la oferta la acepta voluntariamente. Solo se revalidan actividad, traslape y tope. | RN-10 |
| SUP-12 | Qué son "los asistentes del mismo laboratorio". | Asistentes activos que tienen al menos un turno en ese laboratorio en el semestre o que lo declararon en su postulación. | RN-10 |
| SUP-13 | Cómo se registra que el estudiante "se presentó". | El estudiante confirma presentación desde su celular en el laboratorio, o lo confirma el asistente de turno. | RF-25, RN-18 |
| SUP-14 | Cómo se comprueba que el asistente marca "en la puerta del laboratorio". | Con un código del laboratorio (por ejemplo QR) detrás del puerto `VerificadorPresencia`. El mecanismo concreto será un ADR. | RF-18 |
| SUP-15 | Con cuánta anticipación se reserva y qué cuenta para las 6 h. | Para hoy o para alguno de los 6 días siguientes (7 días contando hoy, como los ofrece la pantalla de reserva). Cuentan reservas activas, en uso, finalizadas y liberadas por no presentación; no cuentan las canceladas. | RN-16, RN-17 |
| SUP-16 | Qué es "cuánto se usaron" las máquinas. | Horas de reserva con presentación ÷ (horas con el laboratorio abierto × máquinas en servicio), por laboratorio y semana. | RF-29 |
| SUP-17 | Cambio de tarifa o recargo a mitad de mes. | Se aplica el valor vigente en la fecha del turno; el cierre guarda una copia de los valores aplicados. | RN-22, RN-23 |
| SUP-18 | Quién crea laboratorios, máquinas y asigna coordinadores. | El coordinador de soporte. | RF-02, RF-30 |
| SUP-19 | Cómo sabe el sistema que alguien es estudiante de la Escuela. | Por atributos del Directorio (carrera y condición); a confirmar con el Centro de Cómputo. | RF-01 |
| SUP-20 | Un usuario con varios roles. | Se permite (un asistente también reserva como estudiante), pero nadie aprueba una operación propia. | 1.2.3 |
| SUP-21 | ¿Un turno puede cruzar la medianoche? | No: inicio y fin el mismo día. | RN-05 |
| SUP-22 | ¿Puede un laboratorio tener dos turnos al mismo tiempo? | No: un responsable por franja y laboratorio. | RN-09 |
| SUP-23 | Desde cuándo se puede marcar entrada. | Desde 15 minutos antes del inicio hasta el fin del turno. | RN-12 |
| SUP-24 | Qué pasa con las reservas de un turno que queda vacante. | Se cancelan de inmediato y se avisa; si el turno se reasigna, el estudiante puede volver a reservar. | RN-19 |
| SUP-25 | Redondeo de montos. | Céntimos enteros; redondeo al céntimo por línea, mitad hacia arriba. | RN-27 |
| SUP-26 | Quién aparece en el archivo de Becas. | Todo asistente con horas trabajadas en el mes (pagadas o no pagadas). | CU-14 |
| SUP-27 | ¿Qué pasa si el día 1 el cierre automático no corre? | El coordinador de soporte puede dispararlo; como el cierre es único (RN-26), no hay riesgo de duplicarlo. | RF-31 |
| SUP-28 | ¿Qué pasa con un turno pendiente de aceptación cuando llega su hora de inicio? | Se descarta y se avisa al coordinador: un turno que nadie aceptó no abre el laboratorio. | RN-08, `09-comportamiento.md` |

### 1.3.6 Riesgos conocidos

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| PostgreSQL 14 sin soporte comunitario desde noviembre de 2026 | Sin parches de seguridad nuevos | Condición del cliente; registrado en ADR-0006. |
| Protocolo del Directorio desconocido (SUP-04) | Retraso en el inicio de sesión real | Puerto con adaptador intercambiable; en el núcleo se usa un doble. |
| Formato de Becas desconocido (SUP-03) | Rechazo del archivo | Adaptador `GeneradorArchivoBecas` aislado: cambiar formato toca un solo archivo. |
| Supuestos no validados (1.3.5) | Retrabajo en reglas | Cada regla cita su supuesto; validar antes de cerrar la implementación. |
