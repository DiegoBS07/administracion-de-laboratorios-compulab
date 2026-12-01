import type { Instante } from "./instante.js";

/**
 * Puerto Reloj.
 * Devuelve la hora oficial: la del servidor del backend sincronizado,
 * en America/Costa_Rica. Es la única fuente de tiempo del dominio y de la aplicación;
 * la hora del celular nunca se usa.
 */
export interface Reloj {
  ahora(): Instante;
}
