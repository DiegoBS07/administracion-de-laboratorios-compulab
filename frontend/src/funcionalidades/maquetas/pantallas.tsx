// Pantallas fuera del núcleo ejecutable (docs/diseno-ux-ui.md, 15.4 y 15.10), portadas del prototipo.
// Muestran la versión final con datos de ejemplo y no tienen funcionalidad: no llaman a la API (FF-5)
// y no comparten estado con las pantallas del núcleo.
import { type ReactNode, useMemo } from "react";
import { Link, useParams } from "react-router";
import { rolPrincipal, tieneRol } from "../../app/navegacion";
import { useSesion } from "../../app/sesion";
import { Vacio } from "../../compartido/ui/componentes";
import { dinero, fechaLarga, hora, horas, lunesDe, MESES, mayuscula, sumarDias } from "../../compartido/ui/formato";
import { BotonConfirmar, BotonMaqueta, Barras, Cuadricula, Etiqueta, NavegacionDeSemana, PaginaDeMaqueta, PlanoDeMaqueta, SeccionDeMaqueta } from "./componentes";
import { crearDatosDeMaqueta, type DatosDeMaqueta, type LaboratorioDeMaqueta } from "./datos";
import {
  asistenteDe,
  codigoDeMaquina,
  cuandoEmpieza,
  ESTADO_DE_POSTULACION,
  fechaCorta,
  filasDeUso,
  laboratorioDe,
  minutosDeBloques,
  minutosEnLaSemana,
  misTurnos,
  nombreDe,
  revisarToma,
  textoDeFranja,
  topeVigente,
  turnoDe,
  turnoDeHoy,
  turnosFuturos
} from "./presentador";

function useDatos(): DatosDeMaqueta {
  const { hoy } = useSesion();
  const fecha = hoy();
  return useMemo(() => crearDatosDeMaqueta(fecha), [fecha]);
}

function ListaDeDanos({ laboratorio, conBoton }: { laboratorio: LaboratorioDeMaqueta; conBoton: boolean }) {
  const danos = Object.entries(laboratorio.fueraDeServicio);
  if (danos.length === 0) return <p className="subtitulo">Todas las máquinas están en servicio.</p>;
  return (
    <ul className="lista">
      {danos.map(([n, d]) => {
        const codigo = codigoDeMaquina(laboratorio, Number(n));
        return (
          <li key={n}>
            <strong>{codigo}</strong>
            <small>
              {d.motivo} Reportada por {d.reporto} el {fechaLarga(d.fecha)}.
            </small>
            {conBoton && (
              <div className="acciones" style={{ marginTop: 10 }}>
                <BotonMaqueta variante="secundario">Registrar la reparación de {codigo}</BotonMaqueta>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

// ---------- Estudiante (CU-02) ----------

export function PantallaPostulacion() {
  const d = useDatos();
  const ejemplo = [
    { dia: 2, ini: 780, fin: 1020 },
    { dia: 4, ini: 780, fin: 1020 },
    { dia: 6, ini: 480, fin: 720 }
  ];
  return (
    <PaginaDeMaqueta titulo="Postulación">
      <div className="mensaje">
        <p>
          <strong>Convocatoria del {d.convocatoria.semestre} abierta.</strong>
        </p>
        <p>Recibe postulaciones hasta el {fechaLarga(d.convocatoria.cierra)}. Se puede enviar una sola por convocatoria.</p>
      </div>
      <section className="pila">
        <h2>¿Cuándo puedes trabajar?</h2>
        <p className="subtitulo">Marca las horas en que podrías cubrir turnos durante el semestre.</p>
        <Cuadricula bloques={ejemplo} nombre="Disponibilidad semanal" />
        <p className="medidor__texto">
          Marcaste {horas(minutosDeBloques(ejemplo))} por semana en {ejemplo.length} bloques.
        </p>
      </section>
      <section className="pila">
        <h2>¿En qué laboratorios te interesa trabajar?</h2>
        <p className="subtitulo">Elige al menos uno.</p>
        <ul className="personas">
          {d.laboratorios.map((l) => (
            <li key={l.id}>
              <label className="persona">
                <input type="checkbox" defaultChecked={l.id === "c1"} />
                <span className="persona__nombre">{l.nombre}</span>
                <span className="medidor__texto">Sede {l.campus}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>
      <div className="acciones">
        <BotonMaqueta>Enviar postulación</BotonMaqueta>
      </div>
      <section className="pila">
        <h2>Después de enviarla</h2>
        <ol className="pasos">
          <li>La Coordinación de Soporte revisa tu postulación.</li>
          <li>Si te preseleccionan, te avisamos la fecha de la entrevista.</li>
          <li>Te avisamos el resultado. Si te admiten, verás tu categoría y tu tope de horas por semana.</li>
        </ol>
      </section>
    </PaginaDeMaqueta>
  );
}

// ---------- Asistente (CU-07, CU-08, CU-10, CU-12, CU-13) ----------

const idDelAsistente = (idUsuario: string | undefined, d: DatosDeMaqueta) => (asistenteDe(d, idUsuario ?? null) ? (idUsuario as string) : "a1");

export function PantallaMiTurno() {
  const d = useDatos();
  const { sesion, ahora } = useSesion();
  const id = idDelAsistente(sesion?.id, d);
  const actual = turnoDeHoy(d, id, ahora());
  const lab = actual ? laboratorioDe(d, actual.turno.lab) : undefined;
  return (
    <PaginaDeMaqueta titulo="Mi turno">
      {!actual ? (
        <Vacio titulo="No tienes turnos programados." acciones={<Link className="boton" to="/mis-turnos">Ver mis turnos</Link>} />
      ) : (
        <div className="reloj">
          <p className="subtitulo">
            {lab?.nombre}, {actual.enCurso ? "ahora" : cuandoEmpieza(actual.faltan, actual.turno.fecha, ahora())}
          </p>
          <p className="reloj__hora">
            {hora(actual.turno.ini)} a {hora(actual.turno.fin)}
          </p>
          {actual.enCurso ? (
            <>
              <p>Entrada marcada a las {hora(actual.turno.ini - 2)}.</p>
              <BotonMaqueta>Marcar salida</BotonMaqueta>
            </>
          ) : (
            <>
              <p className="medidor__texto">La entrada se puede marcar desde 15 minutos antes de empezar, en el laboratorio.</p>
              <BotonMaqueta deshabilitado>Marcar entrada</BotonMaqueta>
            </>
          )}
        </div>
      )}
      <section className="pila">
        <h2>En el laboratorio</h2>
        <ul className="lista">
          <li>
            <Link to="/mi-turno/reportar">Reportar una máquina dañada</Link>
            <small>Las reservas futuras de esa máquina se cancelan y se avisa a los estudiantes.</small>
          </li>
          <li>
            <Link to="/mi-turno/reparar">Registrar que una máquina se reparó</Link>
            <small>La máquina vuelve a ofrecerse para reservar.</small>
          </li>
        </ul>
      </section>
    </PaginaDeMaqueta>
  );
}

const migasMiTurno = (actual: string) => (
  <>
    <Link to="/mi-turno">Mi turno</Link> › <span aria-current="page">{actual}</span>
  </>
);

export function PantallaReportarMaquina() {
  const d = useDatos();
  const l = d.laboratorios[0] as LaboratorioDeMaqueta;
  const codigo = codigoDeMaquina(l, 3);
  return (
    <PaginaDeMaqueta titulo="Reportar una máquina dañada" migas={migasMiTurno("Reportar una máquina")}>
      <p className="subtitulo">{l.nombre}, durante tu turno. Solo se pueden reportar máquinas del laboratorio de tu turno en curso.</p>
      <section className="pila">
        <h2>¿Cuál máquina?</h2>
        <PlanoDeMaqueta laboratorio={l} elegida={3} />
      </section>
      <section className="pila">
        <h2>¿Qué le pasa?</h2>
        <div className="campo">
          <label htmlFor="m-motivo">Descripción del daño</label>
          <textarea id="m-motivo" defaultValue="Se reinicia sola a los pocos minutos de encenderla." />
        </div>
      </section>
      <div className="mensaje mensaje--pendiente">
        <p>
          <strong>{codigo} tiene 2 reservas en los próximos días.</strong>
        </p>
        <p>Al marcarla fuera de servicio, esas reservas se cancelan y se avisa a cada estudiante.</p>
      </div>
      <div className="acciones">
        <BotonConfirmar
          variante="primario"
          confirmacion={{
            titulo: `¿Marcar ${codigo} fuera de servicio?`,
            cuerpo: "Se cancelarán sus 2 reservas de los próximos días y se avisará a cada estudiante. La máquina vuelve a ofrecerse cuando se registre su reparación.",
            confirmar: "Marcar fuera de servicio"
          }}
        >
          Marcar {codigo} fuera de servicio
        </BotonConfirmar>
        <Link className="boton boton--secundario" to="/mi-turno">
          Volver
        </Link>
      </div>
    </PaginaDeMaqueta>
  );
}

export function PantallaRegistrarReparacion() {
  const d = useDatos();
  const l = d.laboratorios[0] as LaboratorioDeMaqueta;
  return (
    <PaginaDeMaqueta titulo="Registrar una reparación" migas={migasMiTurno("Registrar una reparación")}>
      <p className="subtitulo">Máquinas fuera de servicio en el {l.nombre}. Al registrar la reparación, la máquina se vuelve a ofrecer para reservar.</p>
      <ListaDeDanos laboratorio={l} conBoton />
    </PaginaDeMaqueta>
  );
}

const TEXTO_DE_ESTADO = {
  "en-curso": "En curso",
  cubierto: "Cubierto",
  ofrecido: "Ofrecido: nadie lo ha tomado",
  pendiente: "Pendiente de aceptar",
  "menos-de-24-h": "",
  ofrecible: ""
};

export function PantallaMisTurnos() {
  const d = useDatos();
  const { sesion, ahora } = useSesion();
  const id = idDelAsistente(sesion?.id, d);
  const pendiente = d.turnos.find((t) => t.asistente === id && t.estado === "PENDIENTE_ACEPTACION");
  return (
    <PaginaDeMaqueta titulo="Mis turnos">
      {pendiente && (
        <section className="pila">
          <h2>Por aceptar</h2>
          <ul className="lista">
            <li>
              <strong>{textoDeFranja(pendiente)}</strong>
              <small>{laboratorioDe(d, pendiente.lab)?.nombre}. Te lo asignaron fuera de la disponibilidad que declaraste; si no lo aceptas antes de que empiece, se descarta.</small>
              <div className="acciones" style={{ marginTop: 10 }}>
                <BotonMaqueta>Aceptar</BotonMaqueta>
                <BotonConfirmar
                  confirmacion={{
                    titulo: "¿Rechazar este turno?",
                    cuerpo: "El turno se descarta y la coordinación del laboratorio tendrá que asignarlo a otra persona. No se puede deshacer.",
                    confirmar: "Rechazar el turno"
                  }}
                >
                  Rechazar
                </BotonConfirmar>
              </div>
            </li>
          </ul>
        </section>
      )}
      {misTurnos(d, id, ahora()).map((semana) => (
        <section className="pila" key={semana.titulo}>
          <h2>{semana.titulo}</h2>
          <p className="medidor__texto">{semana.resumen}</p>
          <ul className="lista">
            {semana.turnos.map((t) => (
              <li key={t.id}>
                <strong>{t.franja}</strong>
                <small>{t.laboratorio}</small>
                {TEXTO_DE_ESTADO[t.estado] && <Etiqueta tipo={t.estado === "cubierto" ? "suave" : ""}>{TEXTO_DE_ESTADO[t.estado]}</Etiqueta>}
                {t.estado === "menos-de-24-h" && <small>Ya no se puede ofrecer: faltan menos de 24 horas.</small>}
                {(t.estado === "ofrecible" || t.estado === "ofrecido") && (
                  <div className="acciones" style={{ marginTop: 10 }}>
                    <BotonMaqueta variante="secundario">{t.estado === "ofrecido" ? "Retirar la oferta" : "Ofrecer a otro asistente"}</BotonMaqueta>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </PaginaDeMaqueta>
  );
}

export function PantallaOfertas() {
  const d = useDatos();
  const { sesion } = useSesion();
  const id = idDelAsistente(sesion?.id, d);
  return (
    <PaginaDeMaqueta titulo="Ofertas">
      <p className="subtitulo">Turnos que otros asistentes de tus laboratorios ofrecen. Quien toma primero una oferta queda como candidato, y la coordinación del laboratorio la aprueba.</p>
      <ul className="lista">
        {d.ofertas.map((o) => {
          const t = turnoDe(d, o.turno);
          if (!t) return null;
          const revision = revisarToma(d, id, t);
          return (
            <li key={o.id}>
              <strong>{textoDeFranja(t)}</strong>
              <small>
                {laboratorioDe(d, t.lab)?.nombre}. La ofrece {nombreDe(d, o.de)}; vence el {fechaLarga(sumarDias(t.fecha, -1))} a las {hora(t.ini)}.
              </small>
              <p className={`persona__estado persona__estado--${revision.puede ? "bien" : "mal"}`}>{revision.textoParaQuienToma}</p>
              <div className="acciones" style={{ marginTop: 10 }}>
                <BotonMaqueta variante="secundario" deshabilitado={!revision.puede}>
                  Tomar este turno
                </BotonMaqueta>
              </div>
            </li>
          );
        })}
      </ul>
    </PaginaDeMaqueta>
  );
}

// ---------- Coordinación de laboratorio (CU-09, CU-16, CU-13) ----------

const SECCIONES = [
  ["horario", "Horario"],
  ["cambios", "Cambios por aprobar"],
  ["cobertura", "Cobertura"],
  ["maquinas", "Máquinas"]
] as const;

/** Título, migas y, para la coordinación de soporte, las pestañas de las secciones del laboratorio. */
function PaginaDelLaboratorio({ seccion, children }: { seccion: string; children: (l: LaboratorioDeMaqueta, d: DatosDeMaqueta, base: string) => ReactNode }) {
  const d = useDatos();
  const { sesion } = useSesion();
  const { idLaboratorio = "" } = useParams();
  // Los enlaces usan el id de la ruta; si no es de los datos de ejemplo, se muestra el primer laboratorio de ejemplo.
  const l = laboratorioDe(d, idLaboratorio) ?? (d.laboratorios[0] as LaboratorioDeMaqueta);
  const base = `/laboratorios/${idLaboratorio}`;
  const esSoporte = sesion ? tieneRol(sesion, "COORDINADOR_SOPORTE") : false;
  const nombre = SECCIONES.find(([s]) => s === seccion)?.[1] ?? "Pendientes";
  const migas = esSoporte ? (
    <>
      <Link to="/laboratorios">Laboratorios</Link> › Sede {l.campus} › {l.nombre} › <span aria-current="page">{nombre}</span>
    </>
  ) : (
    <>
      {l.nombre} › <span aria-current="page">{nombre}</span>
    </>
  );
  return (
    <PaginaDeMaqueta titulo={esSoporte ? l.nombre : nombre} migas={migas}>
      {esSoporte && (
        <nav className="segmentado" aria-label="Secciones del laboratorio">
          {SECCIONES.map(([s, texto]) => (
            <Link key={s} to={`${base}/${s}`} aria-current={s === seccion ? "page" : undefined}>
              {texto}
            </Link>
          ))}
        </nav>
      )}
      {children(l, d, base)}
    </PaginaDeMaqueta>
  );
}

export function PantallaPendientesDelLaboratorio() {
  return (
    <PaginaDelLaboratorio seccion="pendientes">
      {(l, d, base) => {
        const proxima = sumarDias(lunesDe(d.hoy), 7);
        const vacantes = d.turnos.filter((t) => t.lab === l.id && t.estado === "VACANTE");
        const pendientes = d.turnos.filter((t) => t.lab === l.id && t.estado === "PENDIENTE_ACEPTACION");
        const cambios = d.cambios.filter((k) => turnoDe(d, k.turno)?.lab === l.id);
        const incompletas = d.incompletas.filter((m) => turnoDe(d, m.turno)?.lab === l.id);
        const vacio = vacantes.length + pendientes.length + cambios.length + incompletas.length === 0;
        return (
          <>
            <section className="pila">
              <h2>Requiere atención</h2>
              {vacio ? (
                <Vacio titulo="No hay nada pendiente.">
                  <p>Cuando haya turnos vacantes, cambios por aprobar o marcas por regularizar, aparecerán aquí.</p>
                </Vacio>
              ) : (
                <ul className="lista">
                  {vacantes.map((t) => (
                    <li key={t.id}>
                      <Link to={`${base}/horario?semana=${proxima}`}>{textoDeFranja(t)}: no hay responsable</Link>
                      <small>El laboratorio quedaría cerrado en esa franja. Asigna un turno.</small>
                    </li>
                  ))}
                  {pendientes.map((t) => (
                    <li key={t.id}>
                      <Link to={`${base}/horario?semana=${lunesDe(t.fecha)}`}>
                        {nombreDe(d, t.asistente)} no ha aceptado su turno del {fechaLarga(t.fecha)}
                      </Link>
                      <small>Se le asignó fuera de su disponibilidad.</small>
                    </li>
                  ))}
                  {cambios.length > 0 && (
                    <li>
                      <Link to={`${base}/cambios`}>
                        {cambios.length} {cambios.length === 1 ? "cambio de turno por aprobar" : "cambios de turno por aprobar"}
                      </Link>
                      <small>Tomas de ofertas que esperan tu decisión.</small>
                    </li>
                  )}
                  {incompletas.length > 0 && (
                    <li>
                      <Link to={`${base}/cobertura`}>
                        {incompletas.length} {incompletas.length === 1 ? "marca incompleta" : "marcas incompletas"} por regularizar
                      </Link>
                      <small>Si no se regularizan antes del cierre del mes, esas horas no se pagan.</small>
                    </li>
                  )}
                </ul>
              )}
            </section>
            <section className="pila">
              <h2>Máquinas fuera de servicio</h2>
              <ListaDeDanos laboratorio={l} conBoton={false} />
            </section>
          </>
        );
      }}
    </PaginaDelLaboratorio>
  );
}

export function PantallaCambios() {
  return (
    <PaginaDelLaboratorio seccion="cambios">
      {(l, d) => {
        const cambios = d.cambios.filter((k) => turnoDe(d, k.turno)?.lab === l.id);
        if (cambios.length === 0) return <Vacio titulo="No hay cambios por aprobar.">Cuando un asistente tome una oferta de turno, aparecerá aquí para tu decisión.</Vacio>;
        return (
          <>
            <p className="subtitulo">Al aprobar, el turno pasa a quien lo tomó. Antes se revisa otra vez que no choque con sus otros turnos ni pase su tope.</p>
            <ul className="lista">
              {cambios.map((k) => {
                const t = turnoDe(d, k.turno);
                if (!t) return null;
                const revision = revisarToma(d, k.toma, t);
                return (
                  <li key={k.id}>
                    <strong>
                      {nombreDe(d, k.toma)} tomó el turno de {nombreDe(d, k.de)}
                    </strong>
                    <small>
                      {textoDeFranja(t)}. Lo tomó el {fechaLarga(k.tomado)}.
                    </small>
                    {revision.puede ? (
                      <p className="persona__estado persona__estado--bien">{revision.texto}</p>
                    ) : (
                      <div className="mensaje mensaje--error" style={{ marginTop: 10 }}>
                        <p>No se puede aprobar: {revision.texto}</p>
                      </div>
                    )}
                    <div className="acciones" style={{ marginTop: 10 }}>
                      <BotonMaqueta variante="secundario" deshabilitado={!revision.puede}>
                        Aprobar
                      </BotonMaqueta>
                      <BotonMaqueta variante="secundario">Rechazar</BotonMaqueta>
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        );
      }}
    </PaginaDelLaboratorio>
  );
}

export function PantallaCobertura() {
  return (
    <PaginaDelLaboratorio seccion="cobertura">
      {(l, d, base) => {
        const anterior = sumarDias(lunesDe(d.hoy), -7);
        const delLab = d.turnos.filter((t) => t.lab === l.id);
        const vacantes = delLab.filter((t) => t.estado === "VACANTE");
        const noCubiertos = delLab.filter((t) => t.estado === "NO_CUBIERTO");
        const incompletas = d.incompletas.filter((m) => turnoDe(d, m.turno)?.lab === l.id);
        return (
          <>
            <NavegacionDeSemana titulo={`Semana del ${fechaCorta(anterior)} al ${fechaCorta(sumarDias(anterior, 6))}`} />
            <section className="pila">
              <h2>Turnos no cubiertos</h2>
              {noCubiertos.length === 0 ? (
                <p className="subtitulo">Todos los turnos de la semana se cubrieron.</p>
              ) : (
                <ul className="lista">
                  {noCubiertos.map((t) => (
                    <li key={t.id}>
                      <strong>{textoDeFranja(t)}</strong>
                      <small>{nombreDe(d, t.asistente)}. Terminó sin marca de entrada; se avisó a los estudiantes con reserva en esa franja.</small>
                    </li>
                  ))}
                </ul>
              )}
            </section>
            <section className="pila">
              <h2>Marcas incompletas por regularizar</h2>
              {incompletas.length === 0 ? (
                <p className="subtitulo">No hay marcas incompletas.</p>
              ) : (
                <ul className="lista">
                  {incompletas.map((m) => {
                    const t = turnoDe(d, m.turno);
                    if (!t) return null;
                    return (
                      <li key={m.turno}>
                        <strong>
                          {nombreDe(d, t.asistente)}, {fechaLarga(t.fecha)} de {hora(t.ini)} a {hora(t.fin)}
                        </strong>
                        <small>Marcó entrada a las {hora(m.entrada)} y no marcó salida. Si no se regulariza antes del cierre del mes, esas horas no se pagan.</small>
                        <div className="campos" style={{ marginTop: 12 }}>
                          <div className="campo">
                            <label htmlFor={`salida-${m.turno}`}>Hora real de salida</label>
                            <select id={`salida-${m.turno}`} defaultValue={hora(t.fin)}>
                              {[t.fin, t.fin - 30, t.fin - 60].map((x) => (
                                <option key={x}>{hora(x)}</option>
                              ))}
                            </select>
                          </div>
                          <div className="campo campo--ancho">
                            <label htmlFor={`motivo-${m.turno}`}>Justificación</label>
                            <textarea id={`motivo-${m.turno}`} defaultValue="Olvidó marcar la salida; la bitácora del laboratorio registra la hora en que salió." />
                          </div>
                        </div>
                        <div className="acciones" style={{ marginTop: 10 }}>
                          <BotonMaqueta>Regularizar la marca</BotonMaqueta>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
            <section className="pila">
              <h2>Próximos turnos vacantes</h2>
              {vacantes.length === 0 ? (
                <p className="subtitulo">No hay turnos vacantes.</p>
              ) : (
                <ul className="lista">
                  {vacantes.map((t) => (
                    <li key={t.id}>
                      <strong>{textoDeFranja(t)}</strong>
                      <small>Quien lo tenía renunció. El laboratorio quedaría cerrado en esa franja.</small>
                      <div className="acciones" style={{ marginTop: 10 }}>
                        <Link className="boton boton--secundario" to={`${base}/horario?semana=${lunesDe(t.fecha)}`}>
                          Asignar en el horario
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </>
        );
      }}
    </PaginaDelLaboratorio>
  );
}

export function PantallaMaquinasDelLaboratorio() {
  return (
    <PaginaDelLaboratorio seccion="maquinas">
      {(l) => (
        <>
          <div className="barra-semana">
            <p className="subtitulo">
              {l.maquinas - Object.keys(l.fueraDeServicio).length} de {l.maquinas} máquinas en servicio.
            </p>
            <BotonMaqueta variante="secundario">Marcar una máquina fuera de servicio</BotonMaqueta>
          </div>
          <PlanoDeMaqueta laboratorio={l} elegida={null} />
          <div className="leyenda">
            <span>
              <i />
              En servicio
            </span>
            <span>
              <i className="danado" />
              Fuera de servicio
            </span>
          </div>
          <section className="pila">
            <h2>Fuera de servicio</h2>
            <ListaDeDanos laboratorio={l} conBoton />
          </section>
        </>
      )}
    </PaginaDelLaboratorio>
  );
}

// ---------- Coordinación de soporte (RF-02, RF-30, CU-01, CU-03, CU-04, CU-05, CU-15, CU-17) ----------

/** Administración de laboratorios y coordinación: maqueta dentro de la pantalla Laboratorios. */
export function AdministracionDeLaboratorios() {
  const d = useDatos();
  return (
    <SeccionDeMaqueta>
      <section className="pila">
        <div className="barra-semana">
          <h2>Administración</h2>
          <div className="acciones">
            <BotonMaqueta variante="secundario">Agregar laboratorio</BotonMaqueta>
            <BotonMaqueta variante="secundario">Asignar coordinación</BotonMaqueta>
          </div>
        </div>
        <p className="medidor__texto">Vista de diseño: los botones de esta sección no ejecutan acciones.</p>
        <div className="tabla-marco">
          <table>
            <caption className="visualmente-oculto">Laboratorios, coordinación y máquinas</caption>
            <thead>
              <tr>
                <th scope="col">Laboratorio</th>
                <th scope="col">Sede</th>
                <th scope="col">Coordinación</th>
                <th scope="col" className="num">
                  Máquinas en servicio
                </th>
                <th scope="col">
                  <span className="visualmente-oculto">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {d.laboratorios.map((l) => (
                <tr key={l.id}>
                  <td>
                    <strong>{l.nombre}</strong>
                  </td>
                  <td>{l.campus}</td>
                  <td>{l.coordinacion ?? <Etiqueta tipo="alerta">Sin coordinación</Etiqueta>}</td>
                  <td className="num">
                    {l.maquinas - Object.keys(l.fueraDeServicio).length} de {l.maquinas}
                  </td>
                  <td>
                    <BotonMaqueta variante="texto">Editar</BotonMaqueta>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </SeccionDeMaqueta>
  );
}

export function PantallaSeleccion() {
  const d = useDatos();
  const c = d.convocatoria;
  return (
    <PaginaDeMaqueta titulo="Selección de asistentes">
      <div className="barra-semana">
        <div>
          <h2>Convocatoria del {c.semestre}</h2>
          <p className="subtitulo">
            Abierta del {fechaCorta(c.abre)} al {fechaCorta(c.cierra)}. {d.postulaciones.length} postulaciones recibidas.
          </p>
        </div>
        <BotonConfirmar
          confirmacion={{
            titulo: "¿Cerrar la convocatoria?",
            cuerpo: `Ya no se recibirán postulaciones para el ${c.semestre}. Las que ya llegaron se siguen evaluando.`,
            confirmar: "Cerrar la convocatoria"
          }}
        >
          Cerrar la convocatoria
        </BotonConfirmar>
      </div>
      <div className="tabla-marco">
        <table>
          <caption className="visualmente-oculto">Postulaciones</caption>
          <thead>
            <tr>
              <th scope="col">Postulante</th>
              <th scope="col">Laboratorios</th>
              <th scope="col" className="num">
                Disponibilidad por semana
              </th>
              <th scope="col">Enviada</th>
              <th scope="col">Estado</th>
            </tr>
          </thead>
          <tbody>
            {d.postulaciones.map((p) => {
              const e = ESTADO_DE_POSTULACION[p.estado] ?? { texto: p.estado, tipo: "" as const };
              return (
                <tr key={p.id}>
                  <td>
                    <Link to={`/seleccion/postulaciones/${p.id}`}>
                      <strong>{p.nombre}</strong>
                    </Link>
                    <span className="carne">Carné {p.carne}</span>
                  </td>
                  <td>{p.laboratorios.map((id) => laboratorioDe(d, id)?.nombre).join(", ")}</td>
                  <td className="num">{horas(minutosDeBloques(p.bloques))}</td>
                  <td>{fechaCorta(p.enviada)}</td>
                  <td>
                    <Etiqueta tipo={e.tipo}>{e.texto}</Etiqueta>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </PaginaDeMaqueta>
  );
}

export function PantallaDePostulacion() {
  const d = useDatos();
  const { id = "" } = useParams();
  const p = d.postulaciones.find((x) => x.id === id);
  const migas = (nombre: string) => (
    <>
      <Link to="/seleccion">Selección de asistentes</Link> › <span aria-current="page">{nombre}</span>
    </>
  );
  if (!p) {
    return (
      <PaginaDeMaqueta titulo="Postulación" migas={migas("Postulación")}>
        <Vacio titulo="No existe esa postulación." acciones={<Link className="boton" to="/seleccion">Volver a la selección</Link>} />
      </PaginaDeMaqueta>
    );
  }
  const e = ESTADO_DE_POSTULACION[p.estado] ?? { texto: p.estado, tipo: "" as const };
  const resuelta = p.estado === "ADMITIDA" || p.estado === "RECHAZADA";
  const entrevista = p.entrevista ?? { fecha: sumarDias(d.hoy, 3), hora: "09:00", con: "Carlos Quesada Araya" };
  const nombreCorto = p.nombre.split(" ")[0];
  return (
    <PaginaDeMaqueta titulo={p.nombre} migas={migas(p.nombre)}>
      <div className="barra-semana">
        <dl className="detalle">
          <dt>Carné</dt>
          <dd>{p.carne}</dd>
          <dt>Correo</dt>
          <dd>{p.correo}</dd>
          <dt>Enviada</dt>
          <dd>{fechaLarga(p.enviada)}</dd>
          <dt>Laboratorios</dt>
          <dd>{p.laboratorios.map((x) => laboratorioDe(d, x)?.nombre).join(", ")}</dd>
        </dl>
        <Etiqueta tipo={e.tipo}>{e.texto}</Etiqueta>
      </div>
      <section className="pila">
        <h2>Disponibilidad declarada</h2>
        <p className="medidor__texto">{horas(minutosDeBloques(p.bloques))} por semana.</p>
        <Cuadricula bloques={p.bloques} nombre={`Disponibilidad de ${p.nombre}`} />
      </section>
      <section className="pila">
        <h2>Entrevista</h2>
        <div className="campos">
          <div className="campo">
            <label htmlFor="e-fecha">Fecha</label>
            <input id="e-fecha" type="date" defaultValue={entrevista.fecha} disabled={resuelta} />
          </div>
          <div className="campo">
            <label htmlFor="e-hora">Hora</label>
            <input id="e-hora" type="time" defaultValue={entrevista.hora} disabled={resuelta} />
          </div>
          <div className="campo campo--ancho">
            <label htmlFor="e-con">Entrevistador</label>
            <input id="e-con" defaultValue={entrevista.con} disabled={resuelta} />
          </div>
          <div className="campo campo--ancho">
            <label htmlFor="e-notas">Notas</label>
            <textarea id="e-notas" defaultValue={resuelta ? "Entrevista realizada." : ""} disabled={resuelta} />
          </div>
        </div>
        {!resuelta && (
          <div className="acciones">
            <BotonMaqueta variante="secundario">Guardar la entrevista</BotonMaqueta>
          </div>
        )}
      </section>
      <section className="pila">
        <h2>Decisión</h2>
        {resuelta ? (
          <div className="mensaje">
            <p>
              <strong>Postulación resuelta: {e.texto.toLowerCase()}.</strong>
            </p>
            <p>
              {p.estado === "ADMITIDA"
                ? `Categoría ${p.categoria ?? ""}, tope de ${horas(p.topeMin ?? 0)} por semana. Ya aparece en Asistentes.`
                : "Puede volver a postularse en la próxima convocatoria."}
            </p>
          </div>
        ) : (
          <div className="dos-columnas">
            <div className="tarjeta">
              <h3>Admitir</h3>
              <fieldset className="campo" style={{ border: 0, padding: 0, margin: 0 }}>
                <legend>Categoría</legend>
                <div className="acciones">
                  <label className="opcion">
                    <input type="radio" name="categoria" defaultChecked /> A
                  </label>
                  <label className="opcion">
                    <input type="radio" name="categoria" /> B
                  </label>
                </div>
              </fieldset>
              <div className="campo">
                <label htmlFor="d-tope">Tope semanal (horas)</label>
                <input id="d-tope" type="number" min={1} defaultValue={10} />
              </div>
              <BotonMaqueta>Admitir a {nombreCorto}</BotonMaqueta>
            </div>
            <div className="tarjeta">
              <h3>Rechazar</h3>
              <div className="campo">
                <label htmlFor="d-motivo">Motivo (lo verá el postulante)</label>
                <textarea id="d-motivo" defaultValue="No hay cupo en los laboratorios elegidos para este semestre." />
              </div>
              <BotonConfirmar
                confirmacion={{
                  titulo: `¿Rechazar la postulación de ${p.nombre}?`,
                  cuerpo: "Se le avisará con el motivo escrito. Podrá postularse de nuevo en la próxima convocatoria.",
                  confirmar: "Rechazar la postulación"
                }}
              >
                Rechazar la postulación
              </BotonConfirmar>
            </div>
          </div>
        )}
      </section>
    </PaginaDeMaqueta>
  );
}

export function PantallaAsistentes() {
  const d = useDatos();
  return (
    <PaginaDeMaqueta titulo="Asistentes">
      <p className="subtitulo">Asistentes del semestre. Las horas de esta semana incluyen los turnos pendientes de aceptar.</p>
      <div className="tabla-marco">
        <table>
          <caption className="visualmente-oculto">Asistentes del semestre</caption>
          <thead>
            <tr>
              <th scope="col">Asistente</th>
              <th scope="col">Categoría</th>
              <th scope="col" className="num">
                Tope semanal
              </th>
              <th scope="col" className="num">
                Esta semana
              </th>
              <th scope="col">Laboratorios</th>
              <th scope="col">Estado</th>
            </tr>
          </thead>
          <tbody>
            {d.asistentes.map((a) => (
              <tr key={a.id}>
                <td>
                  <Link to={`/asistentes/${a.id}`}>
                    <strong>{a.nombre}</strong>
                  </Link>
                  <span className="carne">Carné {a.carne}</span>
                </td>
                <td>{a.categoria}</td>
                <td className="num">{horas(topeVigente(a, d.hoy))}</td>
                <td className="num">{a.activo ? horas(minutosEnLaSemana(d, a.id, d.hoy)) : "—"}</td>
                <td>{a.laboratorios.map((id) => laboratorioDe(d, id)?.nombre).join(", ")}</td>
                <td>
                  {a.activo ? <Etiqueta tipo="suave">Activo</Etiqueta> : <Etiqueta>Inactivo</Etiqueta>}{" "}
                  {a.activo && minutosEnLaSemana(d, a.id, d.hoy) > topeVigente(a, d.hoy) && <Etiqueta tipo="alerta">Sobre el tope</Etiqueta>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PaginaDeMaqueta>
  );
}

export function PantallaAsistente() {
  const d = useDatos();
  const { ahora } = useSesion();
  const { id = "" } = useParams();
  const a = asistenteDe(d, id);
  const migas = (nombre: string) => (
    <>
      <Link to="/asistentes">Asistentes</Link> › <span aria-current="page">{nombre}</span>
    </>
  );
  if (!a) {
    return (
      <PaginaDeMaqueta titulo="Asistente" migas={migas("Asistente")}>
        <Vacio titulo="No existe ese asistente." acciones={<Link className="boton" to="/asistentes">Volver a Asistentes</Link>} />
      </PaginaDeMaqueta>
    );
  }
  const futuros = turnosFuturos(d, a.id, ahora());
  const tope = topeVigente(a, d.hoy);
  const programadas = minutosEnLaSemana(d, a.id, d.hoy);
  const ultimoTope = a.topes[a.topes.length - 1];
  return (
    <PaginaDeMaqueta titulo={a.nombre} migas={migas(a.nombre)}>
      <dl className="detalle">
        <dt>Carné</dt>
        <dd>{a.carne}</dd>
        <dt>Categoría</dt>
        <dd>{a.categoria}</dd>
        <dt>Tope actual</dt>
        <dd>{horas(tope)} por semana</dd>
        <dt>Esta semana</dt>
        <dd>{horas(programadas)} programadas</dd>
        <dt>Laboratorios</dt>
        <dd>{a.laboratorios.map((x) => laboratorioDe(d, x)?.nombre).join(", ")}</dd>
      </dl>
      {a.activo && programadas > tope && (
        <div className="mensaje mensaje--pendiente">
          <p>
            <strong>
              Esta semana tiene {horas(programadas)} programadas y su tope es de {horas(tope)}
              {ultimoTope && a.topes.length > 1 ? ` desde el ${fechaLarga(ultimoTope.desde)}` : ""}.
            </strong>
          </p>
          <p>Las horas sobre el tope no se pagan en el cierre del mes. Reasigna turnos en el horario del laboratorio o corrige el tope si Becas lo cambió.</p>
        </div>
      )}
      <section className="pila">
        <h2>Historial de topes</h2>
        <div className="tabla-marco">
          <table>
            <thead>
              <tr>
                <th scope="col">Vigente desde</th>
                <th scope="col" className="num">
                  Tope semanal
                </th>
              </tr>
            </thead>
            <tbody>
              {[...a.topes].reverse().map((t, i) => (
                <tr key={t.desde}>
                  <td>
                    {fechaLarga(t.desde)} {i === 0 && <Etiqueta tipo="suave">Vigente</Etiqueta>}
                  </td>
                  <td className="num">{horas(t.minutos)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {a.activo && (
        <>
          <section className="pila">
            <h2>Corregir el tope</h2>
            <p className="subtitulo">Úsalo cuando Becas fije un tope distinto. El historial se conserva.</p>
            <div className="campos">
              <div className="campo">
                <label htmlFor="t-horas">Nuevo tope (horas por semana)</label>
                <input id="t-horas" type="number" min={1} defaultValue={tope / 60} />
              </div>
              <div className="campo">
                <label htmlFor="t-desde">Vigente desde</label>
                <input id="t-desde" type="date" defaultValue={sumarDias(lunesDe(d.hoy), 7)} />
              </div>
            </div>
            <div className="mensaje mensaje--pendiente">
              <p>Si el nuevo tope deja semanas futuras con más horas programadas, se avisa a la coordinación con los turnos afectados.</p>
            </div>
            <div className="acciones">
              <BotonMaqueta>Guardar el nuevo tope</BotonMaqueta>
            </div>
          </section>
          <section className="pila zona-peligro">
            <h2>Terminar la asistencia</h2>
            <p>
              {a.nombre} tiene {futuros} turnos futuros. Al darle de baja, esos turnos quedan vacantes, se avisa a la coordinación de cada laboratorio y se cancelan las reservas de esas franjas.
            </p>
            <div className="acciones">
              <BotonConfirmar
                variante="peligro"
                confirmacion={{
                  titulo: `¿Dar de baja a ${a.nombre}?`,
                  cuerpo: `Sus ${futuros} turnos futuros quedarán vacantes y se cancelarán las reservas de esas franjas. No se puede deshacer.`,
                  confirmar: "Dar de baja"
                }}
              >
                Dar de baja
              </BotonConfirmar>
            </div>
          </section>
        </>
      )}
    </PaginaDeMaqueta>
  );
}

export function PantallaTarifas() {
  const d = useDatos();
  const categorias = [...new Set(d.tarifas.flatMap((t) => Object.keys(t.porHora)))].sort();
  const vigencia = (t: (typeof d.tarifas)[number]) =>
    t.hasta ? `Del ${fechaCorta(t.desde)} de ${t.desde.slice(0, 4)} al ${fechaCorta(t.hasta)} de ${t.hasta.slice(0, 4)}` : `Desde el ${fechaCorta(t.desde)} de ${t.desde.slice(0, 4)}`;
  return (
    <PaginaDeMaqueta titulo="Tarifas">
      <section className="pila">
        <h2>Tarifas por hora</h2>
        <div className="tabla-marco">
          <table>
            <caption className="visualmente-oculto">Vigencias de tarifas</caption>
            <thead>
              <tr>
                <th scope="col">Vigencia</th>
                {categorias.map((c) => (
                  <th key={c} scope="col" className="num">
                    Categoría {c}
                  </th>
                ))}
                <th scope="col" className="num">
                  Recargo
                </th>
              </tr>
            </thead>
            <tbody>
              {d.tarifas.map((t, i) => (
                <tr key={t.desde}>
                  <td>
                    {vigencia(t)} {i === 0 && <Etiqueta tipo="suave">Vigente</Etiqueta>}
                  </td>
                  {categorias.map((c) => (
                    <td key={c} className="num">
                      {t.porHora[c] === undefined ? "—" : dinero(t.porHora[c] ?? 0)}
                    </td>
                  ))}
                  <td className="num">{t.recargo} %</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="subtitulo">El recargo aplica a los turnos que empiezan a las 18:00 o después y a los de sábado y domingo. Los meses cerrados conservan las tarifas que usaron.</p>
      </section>
      <section className="pila">
        <h2>Nueva vigencia</h2>
        <div className="campos">
          <div className="campo campo--ancho">
            <label htmlFor="v-desde">Vigente desde</label>
            <input id="v-desde" type="date" defaultValue="2027-02-08" />
          </div>
          {categorias.map((c, i) => (
            <div className="campo" key={c}>
              <label htmlFor={`v-${c}`}>Categoría {c}, por hora (₡)</label>
              <input id={`v-${c}`} type="number" min={0} step={50} defaultValue={i === 0 ? 2250 : 2700} />
            </div>
          ))}
          <div className="campo">
            <label htmlFor="v-recargo">Recargo (%)</label>
            <input id="v-recargo" type="number" min={0} defaultValue={25} />
          </div>
        </div>
        <div className="mensaje mensaje--pendiente">
          <p>La vigencia actual terminará el día anterior. Una vigencia no puede empezar dentro de un mes ya cerrado.</p>
        </div>
        <div className="acciones">
          <BotonMaqueta>Guardar la vigencia</BotonMaqueta>
        </div>
      </section>
    </PaginaDeMaqueta>
  );
}

export function PantallaUsoDeMaquinas() {
  const d = useDatos();
  const inicio = d.uso.semana;
  const fin = sumarDias(inicio, 6);
  return (
    <PaginaDeMaqueta titulo="Uso de máquinas">
      <NavegacionDeSemana titulo={`Semana del ${fechaCorta(inicio)} al ${fechaCorta(fin)}`} />
      <section className="pila">
        <h2>Uso por laboratorio</h2>
        <p className="subtitulo">
          Horas reservadas en que el estudiante se presentó, entre las horas que el laboratorio estuvo abierto por sus máquinas en servicio. Debajo de cada porcentaje, la diferencia con la semana anterior.
        </p>
        <Barras filas={filasDeUso(d)} />
        <p className="medidor__texto">Datos al cierre del {fechaLarga(fin)}. Fuente: reservas en que el estudiante confirmó su presentación.</p>
      </section>
      <section className="pila">
        <h2>Máquinas fuera de servicio</h2>
        <div className="tabla-marco">
          <table>
            <thead>
              <tr>
                <th scope="col">Laboratorio</th>
                <th scope="col" className="num">
                  En servicio
                </th>
                <th scope="col">Fuera de servicio</th>
              </tr>
            </thead>
            <tbody>
              {d.laboratorios.map((l) => {
                const fuera = Object.keys(l.fueraDeServicio).map((n) => codigoDeMaquina(l, Number(n)));
                return (
                  <tr key={l.id}>
                    <td>{l.nombre}</td>
                    <td className="num">{l.maquinas - fuera.length}</td>
                    <td>{fuera.length ? fuera.join(", ") : "Ninguna"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </PaginaDeMaqueta>
  );
}

// ---------- Avisos (RF-35) ----------

export function PantallaAvisos() {
  const d = useDatos();
  const { sesion } = useSesion();
  const rol = sesion ? rolPrincipal(sesion) : undefined;
  const mesAnterior = Number(d.hoy.slice(5, 7)) === 1 ? 12 : Number(d.hoy.slice(5, 7)) - 1;
  const anioDelMes = mesAnterior === 12 ? Number(d.hoy.slice(0, 4)) - 1 : Number(d.hoy.slice(0, 4));
  const pendiente = d.turnos.find((t) => t.estado === "PENDIENTE_ACEPTACION");
  const oferta = d.ofertas[0] ? turnoDe(d, d.ofertas[0].turno) : undefined;
  const avisos: { texto: string; detalle: string; ruta: string }[] =
    rol === "COORDINADOR_SOPORTE"
      ? [
          { texto: `${mayuscula(MESES[mesAnterior - 1] ?? "")} de ${anioDelMes}: el cierre del mes está listo para revisar.`, detalle: "Revisa las horas sobre el tope antes de enviar el archivo a Becas.", ruta: "/cierres" },
          { texto: "1 postulación por evaluar.", detalle: `Convocatoria del ${d.convocatoria.semestre}.`, ruta: "/seleccion" }
        ]
      : rol === "COORDINADOR_LABORATORIO"
        ? [
            { texto: `${nombreDe(d, pendiente?.asistente ?? null)} no ha aceptado un turno.`, detalle: "Se le asignó fuera de su disponibilidad.", ruta: "/" },
            { texto: `${d.cambios.length} cambios de turno por aprobar.`, detalle: "Tomas de ofertas que esperan tu decisión.", ruta: "/" }
          ]
        : rol === "ASISTENTE"
          ? [
              { texto: "Te asignaron un turno fuera de tu disponibilidad.", detalle: pendiente ? textoDeFranja(pendiente) : "", ruta: "/mis-turnos" },
              { texto: `${nombreDe(d, d.ofertas[0]?.de ?? null)} ofrece un turno.`, detalle: oferta ? textoDeFranja(oferta) : "", ruta: "/ofertas" }
            ]
          : [
              { texto: `La convocatoria del ${d.convocatoria.semestre} está abierta.`, detalle: `Recibe postulaciones hasta el ${fechaLarga(d.convocatoria.cierra)}.`, ruta: "/postulacion" },
              { texto: "Tu reserva anterior terminó.", detalle: "Puedes ver tus horas de la semana en Mis reservas.", ruta: "/mis-reservas" }
            ];
  return (
    <PaginaDeMaqueta titulo="Avisos">
      <ul className="lista">
        {avisos.map((a) => (
          <li key={a.texto}>
            <Link to={a.ruta}>{a.texto}</Link>
            <small>{a.detalle}</small>
          </li>
        ))}
      </ul>
    </PaginaDeMaqueta>
  );
}
