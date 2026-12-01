// Rutas de la aplicación (docs/diseno-ux-ui.md, 15.5). Cada ruta verifica el rol antes de mostrarse
// (nivel 2 de protección); el backend vuelve a verificar el permiso en cada operación (nivel 3).
import type { ReactElement } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import type { Rol } from "../compartido/api/tipos";
import { PantallaCierreDelMes, PantallaCierres } from "../funcionalidades/cierre-mensual/pantallas";
import { PantallaHorario } from "../funcionalidades/horario-laboratorio/pantallas";
import {
  PantallaAsistente,
  PantallaAsistentes,
  PantallaAvisos,
  PantallaCambios,
  PantallaCobertura,
  PantallaDePostulacion,
  PantallaMaquinasDelLaboratorio,
  PantallaMisTurnos,
  PantallaMiTurno,
  PantallaOfertas,
  PantallaPendientesDelLaboratorio,
  PantallaPostulacion,
  PantallaRegistrarReparacion,
  PantallaReportarMaquina,
  PantallaSeleccion,
  PantallaTarifas,
  PantallaUsoDeMaquinas
} from "../funcionalidades/maquetas/pantallas";
import { PantallaMisReservas, PantallaReservar, PantallaReservarLaboratorio } from "../funcionalidades/reservar-maquina/pantallas";
import { Ingresar } from "./Ingresar";
import { ProveedorDeSesion } from "./sesion";
import { Inicio, ListaDeLaboratorios, Mas, Panel, Protegida, SinPermiso } from "./vistas-generales";

const ESTUDIANTES: Rol[] = ["ESTUDIANTE", "ASISTENTE"];
const COORDINACION: Rol[] = ["COORDINADOR_LABORATORIO", "COORDINADOR_SOPORTE"];
const SOPORTE: Rol[] = ["COORDINADOR_SOPORTE"];

const ASISTENTES: Rol[] = ["ASISTENTE"];

/**
 * Pantallas fuera del núcleo ejecutable (maquetas, src/funcionalidades/maquetas): muestran la versión
 * final con datos de ejemplo, sin llamar a la API. Se protegen con los mismos roles que tendrán.
 */
const MAQUETAS: [string, Rol[], ReactElement][] = [
  ["/postulacion", ["ESTUDIANTE"], <PantallaPostulacion />],
  ["/mi-turno", ASISTENTES, <PantallaMiTurno />],
  ["/mi-turno/reportar", ASISTENTES, <PantallaReportarMaquina />],
  ["/mi-turno/reparar", ASISTENTES, <PantallaRegistrarReparacion />],
  ["/mis-turnos", ASISTENTES, <PantallaMisTurnos />],
  ["/ofertas", ASISTENTES, <PantallaOfertas />],
  ["/seleccion", SOPORTE, <PantallaSeleccion />],
  ["/seleccion/postulaciones/:id", SOPORTE, <PantallaDePostulacion />],
  ["/asistentes", SOPORTE, <PantallaAsistentes />],
  ["/asistentes/:id", SOPORTE, <PantallaAsistente />],
  ["/tarifas", SOPORTE, <PantallaTarifas />],
  ["/uso-de-maquinas", SOPORTE, <PantallaUsoDeMaquinas />]
];

const MAQUETAS_DEL_LABORATORIO: [string, ReactElement][] = [
  ["pendientes", <PantallaPendientesDelLaboratorio />],
  ["cambios", <PantallaCambios />],
  ["cobertura", <PantallaCobertura />],
  ["maquinas", <PantallaMaquinasDelLaboratorio />]
];

export function App() {
  return (
    <BrowserRouter>
      <ProveedorDeSesion>
        <Routes>
          <Route path="/ingresar" element={<Ingresar />} />
          <Route path="/" element={<Inicio />} />

          <Route path="/reservar" element={<Protegida roles={ESTUDIANTES}><PantallaReservar /></Protegida>} />
          <Route path="/reservar/:idLaboratorio" element={<Protegida roles={ESTUDIANTES}><PantallaReservarLaboratorio /></Protegida>} />
          <Route path="/mis-reservas" element={<Protegida roles={ESTUDIANTES}><PantallaMisReservas /></Protegida>} />

          <Route path="/laboratorios" element={<Protegida roles={SOPORTE}><ListaDeLaboratorios /></Protegida>} />
          <Route path="/laboratorios/:idLaboratorio/horario" element={<Protegida roles={COORDINACION} porLaboratorio><PantallaHorario /></Protegida>} />
          {MAQUETAS_DEL_LABORATORIO.map(([seccion, pantalla]) => (
            <Route key={seccion} path={`/laboratorios/:idLaboratorio/${seccion}`} element={<Protegida roles={COORDINACION} porLaboratorio>{pantalla}</Protegida>} />
          ))}

          <Route path="/panel" element={<Protegida roles={SOPORTE}><Panel /></Protegida>} />
          <Route path="/cierres" element={<Protegida roles={SOPORTE}><PantallaCierres /></Protegida>} />
          <Route path="/cierres/:anio/:mes" element={<Protegida roles={SOPORTE}><PantallaCierreDelMes /></Protegida>} />

          {MAQUETAS.map(([ruta, roles, pantalla]) => (
            <Route key={ruta} path={ruta} element={<Protegida roles={roles}>{pantalla}</Protegida>} />
          ))}

          <Route path="/avisos" element={<Protegida roles={null}><PantallaAvisos /></Protegida>} />
          <Route path="/mas" element={<Protegida roles={null}><Mas /></Protegida>} />
          <Route path="/sin-permiso" element={<Protegida roles={null}><SinPermiso /></Protegida>} />
          <Route path="*" element={<Inicio />} />
        </Routes>
      </ProveedorDeSesion>
    </BrowserRouter>
  );
}
