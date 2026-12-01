// Presentador de las maquetas (pantallas fuera del núcleo). Calcula lo que se muestra a partir de los
// datos de ejemplo, con las mismas reglas que tendrá la versión final para prevenir errores (N-7):
// por ejemplo, "Tomar este turno" se deshabilita si el asistente pasaría su tope. No ejecuta acciones.
import { diaDelMes, duracion, fechaDe, fechaLarga, hora, horas, lunesDe, mayuscula, minutosDe, nombreDelMes, sumarDias } from "../../compartido/ui/formato";
import type { AsistenteDeMaqueta, DatosDeMaqueta, LaboratorioDeMaqueta, TurnoDeMaqueta } from "./datos";

export const asistenteDe = (d: DatosDeMaqueta, id: string | null): AsistenteDeMaqueta | undefined => d.asistentes.find((a) => a.id === id);
export const laboratorioDe = (d: DatosDeMaqueta, id: string): LaboratorioDeMaqueta | undefined => d.laboratorios.find((l) => l.id === id);
export const turnoDe = (d: DatosDeMaqueta, id: string): TurnoDeMaqueta | undefined => d.turnos.find((t) => t.id === id);
export const nombreDe = (d: DatosDeMaqueta, id: string | null) => asistenteDe(d, id)?.nombre ?? "Sin responsable";
export const codigoDeMaquina = (l: LaboratorioDeMaqueta, n: number) => `${l.prefijo}-${String(n).padStart(2, "0")}`;
export const fechaCorta = (f: string) => `${diaDelMes(f)} de ${nombreDelMes(f)}`;

/** "Miércoles 9 de diciembre, de 11:00 a 15:00". */
export const textoDeFranja = (t: { fecha: string; ini: number; fin: number }) => mayuscula(`${fechaLarga(t.fecha)}, de ${hora(t.ini)} a ${hora(t.fin)}`);

/** Tope vigente en una fecha: el de la vigencia más reciente que ya empezó (RF-07). */
export function topeVigente(a: AsistenteDeMaqueta, fecha: string): number {
  const vigentes = a.topes.filter((t) => t.desde <= fecha);
  return (vigentes[vigentes.length - 1] ?? a.topes[0])?.minutos ?? 0;
}

/** Minutos que ya cuentan para el tope en la semana de esa fecha: todos los turnos salvo vacantes (RN-07). */
export function minutosEnLaSemana(d: DatosDeMaqueta, idAsistente: string, fecha: string): number {
  const lunes = lunesDe(fecha);
  const domingo = sumarDias(lunes, 6);
  return d.turnos
    .filter((t) => t.asistente === idAsistente && t.fecha >= lunes && t.fecha <= domingo && t.estado !== "VACANTE")
    .reduce((s, t) => s + t.fin - t.ini, 0);
}

export interface RevisionDeToma {
  puede: boolean;
  /** Lo que pasaría, dicho de la persona que toma el turno (tercera persona). */
  texto: string;
  /** Lo mismo, dicho a quien toma el turno (segunda persona). */
  textoParaQuienToma: string;
}

/** Revisión previa de tomar un turno ofrecido: traslape (RN-06) y tope semanal (RN-07). */
export function revisarToma(d: DatosDeMaqueta, idAsistente: string, turno: TurnoDeMaqueta): RevisionDeToma {
  const a = asistenteDe(d, idAsistente);
  if (!a) return { puede: false, texto: "El asistente no existe.", textoParaQuienToma: "No puedes tomar este turno." };
  const choque = d.turnos.find((t) => t.asistente === a.id && t.fecha === turno.fecha && t.estado !== "VACANTE" && t.ini < turno.fin && turno.ini < t.fin);
  if (choque) {
    const franja = `de ${hora(choque.ini)} a ${hora(choque.fin)}`;
    return { puede: false, texto: `${a.nombre} ya tiene un turno ${franja} ese día.`, textoParaQuienToma: `Ya tienes un turno ${franja} ese día.` };
  }
  const tope = topeVigente(a, turno.fecha);
  const total = minutosEnLaSemana(d, a.id, turno.fecha) + turno.fin - turno.ini;
  if (total > tope) {
    return {
      puede: false,
      texto: `${a.nombre} llegaría a ${horas(total)} esa semana y su tope es de ${horas(tope)}.`,
      textoParaQuienToma: `Te dejaría en ${horas(total)} esa semana y tu tope es de ${horas(tope)}: no se podría aprobar.`
    };
  }
  return {
    puede: true,
    texto: `${a.nombre} quedaría con ${horas(total)} de sus ${horas(tope)} esa semana y no tiene otro turno a esa hora.`,
    textoParaQuienToma: `Quedarías con ${horas(total)} de tus ${horas(tope)} esa semana.`
  };
}

const minutosHasta = (ahora: string, fecha: string, minutos: number) =>
  Math.round((Date.parse(`${fecha}T12:00:00Z`) - Date.parse(`${fechaDe(ahora)}T12:00:00Z`)) / 86_400_000) * 1440 + minutos - minutosDe(ahora);

export type EstadoDeMiTurno = "en-curso" | "cubierto" | "ofrecido" | "pendiente" | "menos-de-24-h" | "ofrecible";

export interface SemanaDeMisTurnos {
  titulo: string;
  resumen: string;
  turnos: { id: string; franja: string; laboratorio: string; estado: EstadoDeMiTurno }[];
}

/** Turnos del asistente en la semana actual y la siguiente, con lo que puede hacer con cada uno (CU-07). */
export function misTurnos(d: DatosDeMaqueta, idAsistente: string, ahora: string): SemanaDeMisTurnos[] {
  const a = asistenteDe(d, idAsistente);
  const lunes = lunesDe(fechaDe(ahora));
  return [lunes, sumarDias(lunes, 7)].map((inicio) => {
    const fin = sumarDias(inicio, 6);
    const turnos = d.turnos
      .filter((t) => t.asistente === idAsistente && t.fecha >= inicio && t.fecha <= fin && t.estado !== "PENDIENTE_ACEPTACION")
      .sort((x, y) => x.fecha.localeCompare(y.fecha) || x.ini - y.ini)
      .map((t) => {
        const antesDeEmpezar = minutosHasta(ahora, t.fecha, t.ini);
        const antesDeTerminar = minutosHasta(ahora, t.fecha, t.fin);
        let estado: EstadoDeMiTurno = "ofrecible";
        if (antesDeTerminar <= 0) estado = "cubierto";
        else if (antesDeEmpezar <= 0) estado = "en-curso";
        else if (t.id === d.ofrecido) estado = "ofrecido";
        else if (antesDeEmpezar < 1440) estado = "menos-de-24-h"; // RN-11: no se ofrece con menos de 24 h
        return { id: t.id, franja: textoDeFranja(t), laboratorio: laboratorioDe(d, t.lab)?.nombre ?? t.lab, estado };
      });
    const tope = a ? topeVigente(a, inicio) : 0;
    return {
      titulo: `Semana del ${fechaCorta(inicio)}`,
      resumen: `${horas(minutosEnLaSemana(d, idAsistente, inicio))} programadas de tus ${horas(tope)}.`,
      turnos
    };
  });
}

/** El turno en curso del asistente o, si no hay, el próximo (pantalla Mi turno). */
export function turnoDeHoy(d: DatosDeMaqueta, idAsistente: string, ahora: string): { turno: TurnoDeMaqueta; enCurso: boolean; faltan: number } | null {
  const futuros = d.turnos
    .filter((t) => t.asistente === idAsistente && t.estado !== "PENDIENTE_ACEPTACION" && minutosHasta(ahora, t.fecha, t.fin) > 0)
    .sort((x, y) => x.fecha.localeCompare(y.fecha) || x.ini - y.ini);
  const turno = futuros[0];
  if (!turno) return null;
  const faltan = minutosHasta(ahora, turno.fecha, turno.ini);
  return { turno, enCurso: faltan <= 0, faltan };
}

/** "en 2 h 30 min", "mañana", "el jueves 3 de diciembre". */
export function cuandoEmpieza(faltan: number, fecha: string, ahora: string): string {
  if (fecha === fechaDe(ahora)) return `en ${duracion(Math.max(0, faltan))}`;
  if (fecha === sumarDias(fechaDe(ahora), 1)) return "mañana";
  return `el ${fechaLarga(fecha)}`;
}

export interface FilaDeUso {
  id: string;
  laboratorio: string;
  campus: string;
  /** null = sin datos: se dice así, no se muestra un 0 engañoso. */
  porcentaje: number | null;
  diferencia: string | null;
}

/** Tablero de uso por laboratorio (CU-17, SUP-16): un porcentaje y su cambio contra la semana anterior. */
export function filasDeUso(d: DatosDeMaqueta): FilaDeUso[] {
  return d.laboratorios.map((l) => {
    const valor = d.uso.valores[l.id];
    const previo = d.uso.previos[l.id];
    if (valor === undefined) return { id: l.id, laboratorio: l.nombre, campus: l.campus, porcentaje: null, diferencia: null };
    const porcentaje = Math.round(valor * 100);
    const dif = previo === undefined ? null : porcentaje - Math.round(previo * 100);
    return {
      id: l.id,
      laboratorio: l.nombre,
      campus: l.campus,
      porcentaje,
      diferencia: dif === null ? null : `${dif >= 0 ? "+" : ""}${dif} ${Math.abs(dif) === 1 ? "punto" : "puntos"}`
    };
  });
}

export const ESTADO_DE_POSTULACION: Record<string, { texto: string; tipo: "alerta" | "suave" | "" }> = {
  POR_EVALUAR: { texto: "Por evaluar", tipo: "alerta" },
  ENTREVISTA: { texto: "Entrevista agendada", tipo: "" },
  ADMITIDA: { texto: "Admitida", tipo: "suave" },
  RECHAZADA: { texto: "Rechazada", tipo: "suave" }
};

export const minutosDeBloques = (bloques: { ini: number; fin: number }[]) => bloques.reduce((s, b) => s + b.fin - b.ini, 0);

/** Turnos futuros de un asistente: los que quedarían vacantes si se le da de baja (CU-05). */
export const turnosFuturos = (d: DatosDeMaqueta, idAsistente: string, ahora: string) =>
  d.turnos.filter((t) => t.asistente === idAsistente && minutosHasta(ahora, t.fecha, t.ini) > 0).length;
