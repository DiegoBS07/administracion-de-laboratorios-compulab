// Presentador de las maquetas: las reglas de prevención que mostrarán las pantallas fuera del núcleo.
import { describe, expect, it } from "vitest";
import { crearDatosDeMaqueta } from "./datos";
import { cuandoEmpieza, filasDeUso, minutosEnLaSemana, misTurnos, revisarToma, topeVigente, turnoDe, turnoDeHoy, turnosFuturos } from "./presentador";

// Lunes 30 de noviembre de 2026, 9:00: Diego está en su turno de 7:00 a 11:00.
const AHORA = "2026-11-30T09:00:00-06:00";
const d = crearDatosDeMaqueta("2026-11-30");
const turno = (id: string) => {
  const t = turnoDe(d, id);
  if (!t) throw new Error(id);
  return t;
};

describe("datos de las maquetas", () => {
  it("se arman alrededor de hoy: la semana siguiente tiene la oferta, los cambios y el turno pendiente", () => {
    expect(d.turnos.find((t) => t.id === "pendiente-diego")?.fecha).toBe("2026-12-12");
    expect(turno(d.ofrecido).fecha).toBe("2026-12-08");
    expect(d.turnos.find((t) => t.estado === "VACANTE")?.fecha).toBe("2026-12-10");
  });

  it("el tope vigente respeta el historial (RF-07)", () => {
    const jose = d.asistentes.find((a) => a.id === "a3");
    expect(jose && topeVigente(jose, "2026-09-28")).toBe(1200);
    expect(jose && topeVigente(jose, "2026-11-30")).toBe(900);
  });
});

describe("revisión previa al tomar un turno (N-7)", () => {
  it("cuenta todos los turnos de la semana salvo vacantes, también los pendientes de aceptar", () => {
    // Diego la semana del 7: lunes a jueves de 7:00 a 11:00 (el viernes lo cedió) y 2 h pendientes del sábado
    expect(minutosEnLaSemana(d, "a1", "2026-12-07")).toBe(16 * 60 + 120);
  });

  it("deja tomar un turno que no choca ni pasa el tope, y bloquea el que lo pasa", () => {
    const [o1, o2] = d.ofertas;
    const pasa = revisarToma(d, "a1", turno(o1?.turno ?? ""));
    const cabe = revisarToma(d, "a1", turno(o2?.turno ?? ""));

    expect(pasa).toMatchObject({ puede: false, textoParaQuienToma: "Te dejaría en 22 h esa semana y tu tope es de 20 h: no se podría aprobar." });
    expect(cabe).toMatchObject({ puede: true, textoParaQuienToma: "Quedarías con 20 h de tus 20 h esa semana." });
  });

  it("explica al coordinador por qué un cambio no se puede aprobar", () => {
    const [k1, k2] = d.cambios;
    expect(revisarToma(d, k1?.toma ?? "", turno(k1?.turno ?? "")).texto).toBe("Laura Méndez Arias quedaría con 8 h de sus 15 h esa semana y no tiene otro turno a esa hora.");
    expect(revisarToma(d, k2?.toma ?? "", turno(k2?.turno ?? "")).texto).toBe("Diego Vargas Solano llegaría a 22 h esa semana y su tope es de 20 h.");
  });

  it("detecta el traslape con otro turno del mismo día", () => {
    const deDiego = turno(d.ofrecido);
    expect(revisarToma(d, "a2", { ...deDiego, ini: 600, fin: 720 })).toMatchObject({ puede: false, textoParaQuienToma: "Ya tienes un turno de 11:00 a 15:00 ese día." });
  });
});

describe("mis turnos y mi turno de hoy", () => {
  it("marca cada turno según lo que se puede hacer con él", () => {
    const [esta, proxima] = misTurnos(d, "a1", AHORA);

    expect(esta?.turnos.map((t) => t.estado)).toEqual(["en-curso", "menos-de-24-h", "ofrecible", "ofrecible", "ofrecible"]);
    expect(proxima?.turnos.map((t) => t.estado)).toEqual(["ofrecible", "ofrecido", "ofrecible", "ofrecible"]);
    expect(proxima?.resumen).toBe("18 h programadas de tus 20 h.");
  });

  it("muestra el turno en curso y, si no hay, el próximo", () => {
    expect(turnoDeHoy(d, "a1", AHORA)).toMatchObject({ enCurso: true, turno: { fecha: "2026-11-30", ini: 420 } });
    const tarde = turnoDeHoy(d, "a1", "2026-11-30T12:00:00-06:00");
    expect(tarde).toMatchObject({ enCurso: false, turno: { fecha: "2026-12-01" } });
    expect(cuandoEmpieza(tarde?.faltan ?? 0, "2026-12-01", "2026-11-30T12:00:00-06:00")).toBe("mañana");
  });

  it("cuenta los turnos que quedarían vacantes con una baja", () => {
    // María: de lunes a viernes de 11:00 a 15:00, esta semana (hoy aún no empieza) y la siguiente
    expect(turnosFuturos(d, "a2", AHORA)).toBe(10);
  });
});

describe("tablero de uso (CU-17)", () => {
  it("da el porcentaje y su cambio, y dice 'sin datos' en lugar de un 0 engañoso", () => {
    expect(filasDeUso(d).map((f) => [f.id, f.porcentaje, f.diferencia])).toEqual([
      ["c1", 62, "+4 puntos"],
      ["c2", 48, "+4 puntos"],
      ["sj1", null, null]
    ]);
  });
});
