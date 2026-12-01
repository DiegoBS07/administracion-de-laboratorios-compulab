import { randomUUID } from "node:crypto";

export class GeneradorDeIdsAleatorio {
  readonly #prefijo: string;

  constructor(prefijo: string) {
    this.#prefijo = prefijo;
  }

  nuevo(): string {
    return `${this.#prefijo}-${randomUUID()}`;
  }
}
