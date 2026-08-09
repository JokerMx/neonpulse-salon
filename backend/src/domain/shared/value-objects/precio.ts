export class Precio {
  private constructor(private readonly _valor: number) {}

  static crear(valor: number): Precio {
    if (!Number.isFinite(valor) || valor <= 0) {
      throw new Error(`El precio debe ser mayor a 0: ${valor}`);
    }
    return new Precio(Math.round(valor * 100) / 100);
  }

  get valor(): number {
    return this._valor;
  }

  formatearCLP(): string {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0
    }).format(this._valor);
  }

  equals(other: Precio): boolean {
    return this._valor === other._valor;
  }
}
