// Interfaces requeridas del módulo identidad.
import type { RolAsignado } from "../dominio/sesion.js";
import type { Sesion } from "../dominio/sesion.js";

/** Identidad traducida al vocabulario de CompuLab (capa anticorrupción del Directorio). */
export interface Identidad {
  idUsuario: string;
  carne: string | null;
  nombre: string;
  correo: string;
  esEstudianteDeLaEscuela: boolean;
}

export interface DirectorioInstitucional {
  /** Lanza CredencialesInvalidas o DirectorioNoDisponible. */
  autenticar(usuario: string, secreto: string): Promise<Identidad>;
}

/** Roles internos de CompuLab: no vienen del Directorio. */
export interface RepositorioRoles {
  de(idUsuario: string): Promise<RolAsignado[]>;
}

export interface RepositorioSesiones {
  guardar(sesion: Sesion): Promise<void>;
  porToken(token: string): Promise<Sesion | null>;
  eliminar(token: string): Promise<void>;
}

export interface GeneradorDeTokens {
  /** Token aleatorio de al menos 32 caracteres, imposible de adivinar. */
  nuevo(): string;
}
