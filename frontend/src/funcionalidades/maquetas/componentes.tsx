// Piezas de las maquetas. Ninguna llama a la API (FF-5): los botones solo avisan que la pantalla es una
// vista de diseño, y los de acciones irreversibles muestran la confirmación que tendrá la versión final.
import { createContext, type ReactNode, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Pagina } from "../../app/Pagina";
import { Hoja, Icono } from "../../compartido/ui/componentes";
import { DIAS, DIAS_CORTOS, hora } from "../../compartido/ui/formato";
import type { Bloque, LaboratorioDeMaqueta } from "./datos";
import { codigoDeMaquina, type FilaDeUso } from "./presentador";

const AVISO = "Vista de diseño: esta acción no se ejecuta en esta versión.";

interface Confirmacion {
  titulo: string;
  cuerpo: string;
  confirmar: string;
}

interface ContextoDeMaqueta {
  avisar: () => void;
  pedirConfirmacion: (c: Confirmacion) => void;
}

const Contexto = createContext<ContextoDeMaqueta>({ avisar: () => undefined, pedirConfirmacion: () => undefined });

/** Aviso flotante (toast) y confirmación de las acciones de una maqueta. */
function ProveedorDeMaqueta({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [confirmacion, setConfirmacion] = useState<Confirmacion | null>(null);
  const temporizador = useRef<number | undefined>(undefined);
  const avisar = useCallback(() => {
    setVisible(true);
    window.clearTimeout(temporizador.current);
    temporizador.current = window.setTimeout(() => setVisible(false), 2800);
  }, []);
  useEffect(() => () => window.clearTimeout(temporizador.current), []);
  const cerrar = useCallback(() => setConfirmacion(null), []);

  return (
    <Contexto.Provider value={{ avisar, pedirConfirmacion: setConfirmacion }}>
      {/* .maqueta limita los estilos de formulario de las maquetas a esta parte de la página */}
      <div className="maqueta">{children}</div>
      {confirmacion && (
        <Hoja titulo={confirmacion.titulo} alCerrar={cerrar}>
          <div className="pila">
            <p>{confirmacion.cuerpo}</p>
            <p className="medidor__texto">Vista de diseño: confirmar no ejecuta la acción.</p>
            <div className="acciones">
              <button className="boton boton--secundario" onClick={cerrar}>
                Volver
              </button>
              <button
                className="boton"
                onClick={() => {
                  cerrar();
                  avisar();
                }}
              >
                {confirmacion.confirmar}
              </button>
            </div>
          </div>
        </Hoja>
      )}
      <div className="aviso-flotante" role="status" hidden={!visible}>
        {AVISO}
      </div>
    </Contexto.Provider>
  );
}

export function AvisoDeMaqueta() {
  return (
    <div className="mensaje mensaje--pendiente" role="note">
      <p>
        <strong>Vista de diseño.</strong> Esta pantalla está fuera del núcleo ejecutable: muestra cómo se verá en la versión final, pero sus botones no
        ejecutan acciones.
      </p>
    </div>
  );
}

/** Página de una maqueta: el esqueleto común, el aviso de vista de diseño al inicio y su contenido. */
export function PaginaDeMaqueta({ titulo, migas, children }: { titulo: string; migas?: ReactNode; children: ReactNode }) {
  return (
    <Pagina titulo={titulo} migas={migas}>
      <ProveedorDeMaqueta>
        <div className="pila-l">
          <AvisoDeMaqueta />
          {children}
        </div>
      </ProveedorDeMaqueta>
    </Pagina>
  );
}

/** Sección de maqueta dentro de una pantalla que sí funciona (por ejemplo, la administración en Laboratorios). */
export function SeccionDeMaqueta({ children }: { children: ReactNode }) {
  return <ProveedorDeMaqueta>{children}</ProveedorDeMaqueta>;
}

type Variante = "primario" | "secundario" | "texto" | "peligro";
const CLASE: Record<Variante, string> = { primario: "boton", secundario: "boton boton--secundario", texto: "boton boton--texto", peligro: "boton boton--peligro" };

export function BotonMaqueta({ children, variante = "primario", deshabilitado = false }: { children: ReactNode; variante?: Variante; deshabilitado?: boolean }) {
  const { avisar } = useContext(Contexto);
  return (
    <button className={CLASE[variante]} disabled={deshabilitado} onClick={avisar}>
      {children}
    </button>
  );
}

/** Acción irreversible: abre la confirmación (N-9); confirmar tampoco ejecuta nada. */
export function BotonConfirmar({ children, variante = "secundario", confirmacion }: { children: ReactNode; variante?: Variante; confirmacion: Confirmacion }) {
  const { pedirConfirmacion } = useContext(Contexto);
  return (
    <button className={CLASE[variante]} onClick={() => pedirConfirmacion(confirmacion)}>
      {children}
    </button>
  );
}

export function NavegacionDeSemana({ titulo }: { titulo: string }) {
  const { avisar } = useContext(Contexto);
  return (
    <div className="barra-semana__nav">
      <button className="icono-boton" aria-label="Semana anterior" title="Semana anterior" onClick={avisar}>
        <Icono nombre="atras" />
      </button>
      <strong>{titulo}</strong>
      <button className="icono-boton" aria-label="Semana siguiente" title="Semana siguiente" onClick={avisar}>
        <Icono nombre="adelante" />
      </button>
    </div>
  );
}

/** Estado en texto y forma, no solo en color (WCAG 2.2). */
export function Etiqueta({ children, tipo = "" }: { children: ReactNode; tipo?: "alerta" | "suave" | "" }) {
  return <span className={`etiqueta${tipo ? ` etiqueta--${tipo}` : ""}`}>{children}</span>;
}

/** Cuadrícula de disponibilidad, de lunes a sábado y de 7:00 a 21:00 (RF-04). */
export function Cuadricula({ bloques, nombre }: { bloques: Bloque[]; nombre: string }) {
  const { avisar } = useContext(Contexto);
  const horasDelDia = Array.from({ length: 14 }, (_, i) => 7 + i);
  const diasDeLaSemana = [1, 2, 3, 4, 5, 6];
  return (
    <div className="cuadricula-marco">
      <div className="cuadricula" role="group" aria-label={nombre}>
        <span />
        {diasDeLaSemana.map((d) => (
          <span key={d} className="cuadricula__cabeza">
            {DIAS_CORTOS[d]}
          </span>
        ))}
        {horasDelDia.map((h) => (
          <span key={h} style={{ display: "contents" }}>
            <span className="cuadricula__hora">{hora(h * 60)}</span>
            {diasDeLaSemana.map((d) => {
              const marcado = bloques.some((b) => b.dia === d && b.ini <= h * 60 && h * 60 < b.fin);
              return <button key={d} aria-pressed={marcado} aria-label={`${DIAS[d]} de ${hora(h * 60)} a ${hora((h + 1) * 60)}`} onClick={avisar} />;
            })}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Barras horizontales desde cero (guía de reportes: barras, no pastel; un solo color con propósito). */
export function Barras({ filas }: { filas: FilaDeUso[] }) {
  return (
    <div className="barras">
      {filas.map((f) => (
        <div key={f.id} className="barra">
          <span className="barra__nombre">
            {f.laboratorio}
            <small>Sede {f.campus}</small>
          </span>
          {f.porcentaje === null ? (
            <>
              <span className="medidor__texto">Sin datos esta semana</span>
              <span />
            </>
          ) : (
            <>
              <span className="barra__pista" role="img" aria-label={`${f.porcentaje} por ciento de uso`}>
                <span className="barra__valor" style={{ width: `${f.porcentaje}%` }} />
              </span>
              <span className="barra__cifra">
                {f.porcentaje} %{f.diferencia && <small>{f.diferencia}</small>}
              </span>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

/** Plano del laboratorio en filas de 4 (dos puestos, pasillo, dos puestos). */
export function PlanoDeMaqueta({ laboratorio, elegida }: { laboratorio: LaboratorioDeMaqueta; elegida: number | null }) {
  const { avisar } = useContext(Contexto);
  const numeros = Array.from({ length: laboratorio.maquinas }, (_, i) => i + 1);
  const filas: number[][] = [];
  for (let i = 0; i < numeros.length; i += 4) filas.push(numeros.slice(i, i + 4));
  return (
    <div className="plano">
      <div className="plano__frente">Pizarra y puerta</div>
      <div className="plano__filas">
        {filas.map((fila, i) => (
          <div className="plano__fila" key={i}>
            {[0, 1, null, 2, 3].map((posicion) => {
              if (posicion === null) return <span key="pasillo" className="plano__pasillo" aria-hidden="true" />;
              const n = fila[posicion];
              if (n === undefined) return <span key={posicion} />;
              const danada = n in laboratorio.fueraDeServicio;
              const codigo = codigoDeMaquina(laboratorio, n);
              return (
                <button key={n} className={`puesto${danada ? " puesto--danado" : ""}`} disabled={danada} aria-pressed={n === elegida} aria-label={`${codigo}, ${danada ? "fuera de servicio" : "en servicio"}`} onClick={avisar}>
                  <span className="cinta">{codigo}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
