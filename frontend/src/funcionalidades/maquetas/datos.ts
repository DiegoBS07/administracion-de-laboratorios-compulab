// Datos de ejemplo de las pantallas fuera del núcleo ejecutable. Usan los mismos nombres que los datos
// de demostración del backend y se arman alrededor de "hoy" para que las fechas siempre tengan sentido.
// Solo se muestran: ninguna pantalla los cambia ni los envía a la API.
import { lunesDe, sumarDias } from "../../compartido/ui/formato";

/** Minutos desde la medianoche. */
export interface Bloque {
  dia: number;
  ini: number;
  fin: number;
}

export interface LaboratorioDeMaqueta {
  id: string;
  nombre: string;
  campus: string;
  prefijo: string;
  maquinas: number;
  fueraDeServicio: Record<number, { reporto: string; fecha: string; motivo: string }>;
  coordinacion: string | null;
}

export interface AsistenteDeMaqueta {
  id: string;
  nombre: string;
  carne: string;
  categoria: string;
  activo: boolean;
  topes: { desde: string; minutos: number }[];
  disponibilidad: Bloque[];
  laboratorios: string[];
}

export interface TurnoDeMaqueta {
  id: string;
  lab: string;
  asistente: string | null;
  fecha: string;
  ini: number;
  fin: number;
  estado: "ASIGNADO" | "PENDIENTE_ACEPTACION" | "VACANTE" | "CUBIERTO" | "NO_CUBIERTO" | "MARCA_INCOMPLETA";
}

export interface DatosDeMaqueta {
  hoy: string;
  laboratorios: LaboratorioDeMaqueta[];
  asistentes: AsistenteDeMaqueta[];
  turnos: TurnoDeMaqueta[];
  /** Turno que Diego ofreció y nadie ha tomado (RF-14). */
  ofrecido: string;
  ofertas: { id: string; turno: string; de: string }[];
  cambios: { id: string; turno: string; de: string; toma: string; tomado: string }[];
  incompletas: { turno: string; entrada: number }[];
  convocatoria: { semestre: string; abre: string; cierra: string };
  postulaciones: {
    id: string;
    nombre: string;
    carne: string;
    correo: string;
    enviada: string;
    laboratorios: string[];
    estado: "POR_EVALUAR" | "ENTREVISTA" | "ADMITIDA" | "RECHAZADA";
    bloques: Bloque[];
    entrevista?: { fecha: string; hora: string; con: string };
    categoria?: string;
    topeMin?: number;
  }[];
  tarifas: { desde: string; hasta: string | null; porHora: Record<string, number>; recargo: number }[];
  /** Uso por laboratorio (SUP-16) de la semana cerrada y de la anterior; undefined = sin datos. */
  uso: { semana: string; anterior: string; valores: Record<string, number | undefined>; previos: Record<string, number | undefined> };
}

const h = (horas: number, minutos = 0) => horas * 60 + minutos;
const dias = (lista: number[], ini: number, fin: number): Bloque[] => lista.map((dia) => ({ dia, ini, fin }));
const LUNES_A_VIERNES = [1, 2, 3, 4, 5];

/** Horario semanal del Laboratorio 1 y el 2, como en los datos de demostración del backend. */
const PLAN: [string, string, number[], number, number][] = [
  ["c1", "a1", LUNES_A_VIERNES, h(7), h(11)],
  ["c1", "a2", LUNES_A_VIERNES, h(11), h(15)],
  ["c1", "a4", [2, 4], h(15), h(17)],
  ["c1", "a3", LUNES_A_VIERNES, h(17), h(21)],
  ["c1", "a4", [6], h(8), h(12)],
  ["c2", "a5", [1, 3, 5], h(8), h(12)]
];

export function crearDatosDeMaqueta(hoy: string): DatosDeMaqueta {
  const esta = lunesDe(hoy);
  const proxima = sumarDias(esta, 7);
  const anterior = sumarDias(esta, -7);
  const mes = Number(hoy.slice(5, 7));
  const inicioMesAnterior = mes === 1 ? `${Number(hoy.slice(0, 4)) - 1}-12-01` : `${hoy.slice(0, 4)}-${String(mes - 1).padStart(2, "0")}-01`;
  const id = (lab: string, fecha: string, ini: number) => `${lab}-${fecha}-${ini}`;

  const turnos: TurnoDeMaqueta[] = [];
  for (const lunes of [anterior, esta, proxima]) {
    for (const [lab, asistente, diasDelPlan, ini, fin] of PLAN) {
      for (const d of diasDelPlan) {
        const fecha = sumarDias(lunes, d - 1);
        turnos.push({ id: id(lab, fecha, ini), lab, asistente, fecha, ini, fin, estado: fecha < hoy ? "CUBIERTO" : "ASIGNADO" });
      }
    }
  }
  const turno = (lab: string, fecha: string, ini: number) => {
    const t = turnos.find((x) => x.id === id(lab, fecha, ini));
    if (!t) throw new Error(`Turno de maqueta inexistente: ${lab} ${fecha} ${ini}`);
    return t;
  };

  // Excepciones que muestran cada pantalla
  turno("c1", sumarDias(proxima, 4), h(7)).asistente = "a7"; // Diego cedió su viernes: Laura lo tomó (cambio aprobado)
  const vacante = turno("c1", sumarDias(proxima, 3), h(15)); // Andrés dejó su jueves
  vacante.asistente = null;
  vacante.estado = "VACANTE";
  turno("c1", anterior, h(11)).estado = "NO_CUBIERTO"; // María no marcó entrada el lunes pasado
  turno("c1", sumarDias(anterior, 1), h(7)).estado = "MARCA_INCOMPLETA"; // Diego no marcó salida el martes pasado
  turnos.push({ id: "pendiente-diego", lab: "c1", asistente: "a1", fecha: sumarDias(proxima, 5), ini: h(12), fin: h(14), estado: "PENDIENTE_ACEPTACION" });

  return {
    hoy,
    laboratorios: [
      {
        id: "c1",
        nombre: "Laboratorio 1 · Edificio B3",
        campus: "Cartago",
        prefijo: "C1",
        maquinas: 8,
        fueraDeServicio: { 8: { reporto: "Diego Vargas Solano", fecha: sumarDias(esta, -3), motivo: "El monitor no enciende." } },
        coordinacion: "Marta Jiménez Rojas"
      },
      {
        id: "c2",
        nombre: "Laboratorio 2 · Edificio B3",
        campus: "Cartago",
        prefijo: "C2",
        maquinas: 6,
        fueraDeServicio: { 6: { reporto: "Sofía Chaves León", fecha: sumarDias(esta, -5), motivo: "Varias teclas del teclado no responden." } },
        coordinacion: null
      },
      { id: "sj1", nombre: "Laboratorio San José", campus: "San José", prefijo: "SJ1", maquinas: 4, fueraDeServicio: {}, coordinacion: null }
    ],
    asistentes: [
      { id: "a1", nombre: "Diego Vargas Solano", carne: "2022100001", categoria: "B", activo: true, topes: [{ desde: "2026-08-03", minutos: h(20) }], disponibilidad: dias(LUNES_A_VIERNES, h(7), h(13)), laboratorios: ["c1"] },
      { id: "a2", nombre: "María Solano Ureña", carne: "2022100002", categoria: "A", activo: true, topes: [{ desde: "2026-08-03", minutos: h(20) }], disponibilidad: dias(LUNES_A_VIERNES, h(11), h(18)), laboratorios: ["c1"] },
      {
        id: "a3",
        nombre: "José Brenes Castro",
        carne: "2021100003",
        categoria: "A",
        activo: true,
        // Como en los datos del backend: el tope bajó a 15 h al iniciar el mes anterior y sus turnos de 20 h quedan sobre el tope
        topes: [{ desde: "2026-08-03", minutos: h(20) }, { desde: inicioMesAnterior, minutos: h(15) }],
        disponibilidad: [...dias(LUNES_A_VIERNES, h(16), h(21)), ...dias([6], h(8), h(12))],
        laboratorios: ["c1"]
      },
      { id: "a4", nombre: "Andrés Mora Quirós", carne: "2023100004", categoria: "A", activo: true, topes: [{ desde: "2026-08-03", minutos: h(10) }], disponibilidad: [...dias([2, 4], h(13), h(17)), ...dias([6], h(8), h(14))], laboratorios: ["c1", "c2"] },
      { id: "a5", nombre: "Sofía Chaves León", carne: "2023100005", categoria: "B", activo: true, topes: [{ desde: "2026-08-03", minutos: h(12) }], disponibilidad: dias([1, 3, 5], h(7), h(13)), laboratorios: ["c2"] },
      { id: "a6", nombre: "Pablo Castro Vega", carne: "2020100006", categoria: "A", activo: false, topes: [{ desde: "2026-08-03", minutos: h(10) }], disponibilidad: dias(LUNES_A_VIERNES, h(7), h(12)), laboratorios: ["c1"] },
      { id: "a7", nombre: "Laura Méndez Arias", carne: "2024100007", categoria: "A", activo: true, topes: [{ desde: "2026-08-03", minutos: h(15) }], disponibilidad: dias(LUNES_A_VIERNES, h(7), h(21)), laboratorios: ["c1", "c2"] }
    ],
    turnos,
    ofrecido: id("c1", sumarDias(proxima, 1), h(7)),
    ofertas: [
      { id: "o1", turno: id("c1", sumarDias(proxima, 2), h(11)), de: "a2" },
      { id: "o2", turno: id("c1", sumarDias(proxima, 1), h(15)), de: "a4" }
    ],
    cambios: [
      { id: "k1", turno: id("c1", proxima, h(17)), de: "a3", toma: "a7", tomado: sumarDias(hoy, -1) },
      { id: "k2", turno: id("c1", sumarDias(proxima, 1), h(17)), de: "a3", toma: "a1", tomado: hoy }
    ],
    incompletas: [{ turno: id("c1", sumarDias(anterior, 1), h(7)), entrada: h(7, 3) }],
    convocatoria: { semestre: "I semestre 2027", abre: sumarDias(hoy, -14), cierra: sumarDias(hoy, 4) },
    postulaciones: [
      { id: "p1", nombre: "Isabel Arias Montero", carne: "2024034512", correo: "iarias@estudiantec.cr", enviada: sumarDias(hoy, -12), laboratorios: ["c1", "c2"], estado: "POR_EVALUAR",
        bloques: [...dias([1, 3, 5], h(7), h(12)), { dia: 2, ini: h(13), fin: h(17) }] },
      { id: "p2", nombre: "Kevin Rojas Salas", carne: "2023091187", correo: "krojas@estudiantec.cr", enviada: sumarDias(hoy, -13), laboratorios: ["sj1"], estado: "ENTREVISTA",
        entrevista: { fecha: sumarDias(hoy, 2), hora: "10:00", con: "Carlos Quesada Araya" }, bloques: dias([1, 2, 4], h(13), h(21)) },
      { id: "p3", nombre: "Daniela Campos Ureña", carne: "2024010022", correo: "dcampos@estudiantec.cr", enviada: sumarDias(hoy, -14), laboratorios: ["c1"], estado: "ADMITIDA", categoria: "A", topeMin: h(10),
        bloques: [...dias([2, 4], h(7), h(13)), { dia: 6, ini: h(8), fin: h(14) }] },
      { id: "p4", nombre: "Esteban Mora Vindas", carne: "2022145678", correo: "emora@estudiantec.cr", enviada: sumarDias(hoy, -10), laboratorios: ["c2"], estado: "RECHAZADA", bloques: dias([6], h(8), h(12)) }
    ],
    tarifas: [
      { desde: "2025-01-01", hasta: null, porHora: { A: 215000, B: 260000 }, recargo: 25 },
      { desde: "2024-02-05", hasta: "2024-12-31", porHora: { A: 200000, B: 245000 }, recargo: 20 }
    ],
    uso: { semana: anterior, anterior: sumarDias(anterior, -7), valores: { c1: 0.62, c2: 0.48, sj1: undefined }, previos: { c1: 0.58, c2: 0.44, sj1: undefined } }
  };
}
