export class NombreCompleto {
  private constructor(private readonly _valor: string) {}

  static crear(valor: string): NombreCompleto {
    const limpio = valor.trim();
    if (limpio.length < 3) {
      throw new Error(`Nombre completo debe tener al menos 3 caracteres: ${valor}`);
    }
    return new NombreCompleto(limpio);
  }

  get valor(): string {
    return this._valor;
  }

  nombre(): string {
    const partes = this._valor.split(' ');
    return partes[0] || '';
  }

  apellido(): string {
    const partes = this._valor.split(' ');
    if (partes.length <= 1) return '';
    return partes.slice(1).join(' ');
  }

  equals(other: NombreCompleto): boolean {
    return this._valor === other._valor;
  }
}
