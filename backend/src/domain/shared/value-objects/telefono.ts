export class Telefono {
  private constructor(private readonly _valor: string) {}

  static crear(valor: string): Telefono {
    const normalizado = valor.trim().replace(/\s+/g, ' ');
    if (!/^\+?569\s?\d{4}\s?\d{4}$/.test(normalizado)) {
      throw new Error(`Teléfono inválido: ${valor}. Formato esperado: +569 XXXX XXXX`);
    }
    return new Telefono(normalizado);
  }

  get valor(): string {
    return this._valor;
  }

  normalizar(): string {
    return this._valor.replace(/\s/g, '');
  }

  equals(other: Telefono): boolean {
    return this._valor === other._valor;
  }
}
