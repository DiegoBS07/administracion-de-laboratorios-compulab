// Medición de tiempos de respuesta (QA-1) contra una instancia en marcha con los datos de demostración.
// Uso: node scripts/medir-tiempos.mjs [url] [concurrencia] [solicitudes por escenario]
// Ejemplo: node scripts/medir-tiempos.mjs http://localhost:8080 100 1000
// Las reservas y asignaciones que pasan las reglas se guardan; las demás responden con su error de regla,
// que también cuenta como respuesta válida. Conviene correrlo contra una base de pruebas, no la de uso real.
import { randomUUID } from "node:crypto";

const [url = "http://localhost:8080", concurrenciaTexto = "100", totalTexto = "1000"] = process.argv.slice(2);
const concurrencia = Number(concurrenciaTexto);
const total = Number(totalTexto);

async function entrar(usuario) {
  const respuesta = await fetch(`${url}/api/v1/sesion`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ usuario, secreto: "demo" })
  });
  if (!respuesta.ok) throw new Error(`No se pudo entrar como ${usuario}: ${respuesta.status}`);
  return respuesta.headers.get("set-cookie").split(";")[0];
}

const sumarDias = (fecha, dias) => {
  const d = new Date(`${fecha}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
};
const lunesDe = (fecha) => sumarDias(fecha, -((new Date(`${fecha}T12:00:00Z`).getUTCDay() + 6) % 7));
const azar = (lista) => lista[Math.floor(Math.random() * lista.length)];
const dos = (n) => String(n).padStart(2, "0");

async function medir(nombre, crearSolicitud) {
  const tiempos = [];
  const estados = new Map();
  let siguiente = 0;
  async function trabajador() {
    while (siguiente < total) {
      siguiente += 1;
      const { ruta, opciones } = crearSolicitud();
      const inicio = performance.now();
      const respuesta = await fetch(`${url}${ruta}`, opciones);
      await respuesta.arrayBuffer();
      tiempos.push(performance.now() - inicio);
      estados.set(respuesta.status, (estados.get(respuesta.status) ?? 0) + 1);
    }
  }
  const inicio = performance.now();
  await Promise.all(Array.from({ length: concurrencia }, trabajador));
  const segundos = (performance.now() - inicio) / 1000;
  tiempos.sort((a, b) => a - b);
  const percentil = (p) => tiempos[Math.min(tiempos.length - 1, Math.ceil((p / 100) * tiempos.length) - 1)].toFixed(0);
  const resumenEstados = [...estados].sort().map(([estado, n]) => `${estado}: ${n}`).join(", ");
  console.log(`| ${nombre} | ${tiempos.length} | ${percentil(50)} | ${percentil(95)} | ${percentil(99)} | ${tiempos.at(-1).toFixed(0)} | ${(tiempos.length / segundos).toFixed(0)} | ${resumenEstados} |`);
}

const { ahora } = await (await fetch(`${url}/api/v1/hora`)).json();
const manana = sumarDias(ahora.slice(0, 10), 1);
const estudiantes = await Promise.all(["ana.estudiante", "luis.estudiante", "diego.asistente"].map(entrar));
const coordinadora = await entrar("marta.coordinadora");
const conCookie = (cookie, extra = {}) => ({ headers: { cookie, ...extra } });
const json = (cookie, cuerpo) => ({
  method: "POST",
  headers: { cookie, "content-type": "application/json", "idempotency-key": randomUUID() },
  body: JSON.stringify(cuerpo)
});

console.log(`Medición contra ${url}: ${concurrencia} solicitudes a la vez, ${total} por escenario.\n`);
console.log("| Escenario | Solicitudes | p50 (ms) | p95 (ms) | p99 (ms) | Máximo (ms) | Por segundo | Respuestas |");
console.log("| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |");
await medir("Consultar disponibilidad", () => ({
  ruta: `/api/v1/laboratorios/c1/disponibilidad?fecha=${manana}`,
  opciones: conCookie(azar(estudiantes))
}));
await medir("Consultar el horario", () => ({
  ruta: `/api/v1/laboratorios/c1/turnos?semana=${lunesDe(manana)}`,
  opciones: conCookie(coordinadora)
}));
await medir("Reservar una máquina", () => {
  const hora = 7 + Math.floor(Math.random() * 12);
  return {
    ruta: "/api/v1/reservas",
    opciones: json(azar(estudiantes), {
      idMaquina: `m-c1-0${1 + Math.floor(Math.random() * 7)}`,
      inicio: `${manana}T${dos(hora)}:00:00-06:00`,
      fin: `${manana}T${dos(hora + 1)}:00:00-06:00`
    })
  };
});
await medir("Asignar un turno", () => {
  const hora = 7 + Math.floor(Math.random() * 12);
  return {
    ruta: "/api/v1/laboratorios/c1/turnos",
    opciones: json(coordinadora, {
      idAsistente: azar(["a1", "a2", "a3", "a4", "a7"]),
      fecha: sumarDias(manana, Math.floor(Math.random() * 5)),
      horaInicio: `${dos(hora)}:00`,
      horaFin: `${dos(hora + 2)}:00`
    })
  };
});
