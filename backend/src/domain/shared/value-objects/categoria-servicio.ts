export enum CategoriaServicioEnum {
  CORTE = 'CORTE',
  TINTE = 'TINTE',
  TRATAMIENTO = 'TRATAMIENTO',
  PEINADO = 'PEINADO',
  MAQUILLAJE = 'MAQUILLAJE',
  BARBA = 'BARBA',
  DEPILACION = 'DEPILACION'
}

export class CategoriaServicio {
  private constructor(private readonly _valor: CategoriaServicioEnum) {}

  static crear(valor: string): CategoriaServicio {
    const normalizado = valor.trim().toUpperCase() as CategoriaServicioEnum;
    if (!Object.values(CategoriaServicioEnum).includes(normalizado)) {
      throw new Error(`Categoría no válida: ${valor}`);
    }
    return new CategoriaServicio(normalizado);
  }

  get valor(): CategoriaServicioEnum {
    return this._valor;
  }

  formatear(): string {
    return this._valor.charAt(0) + this._valor.slice(1).toLowerCase();
  }

  equals(other: CategoriaServicio): boolean {
    return this._valor === other._valor;
  }
}
