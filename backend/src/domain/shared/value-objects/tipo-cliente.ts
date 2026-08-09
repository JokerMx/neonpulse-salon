export enum TipoClienteEnum {
  NUEVO = 'NUEVO',
  REGULAR = 'REGULAR',
  VIP = 'VIP'
}

export class TipoCliente {
  private constructor(private readonly _valor: TipoClienteEnum) {}

  static crear(valor: string): TipoCliente {
    const normalizado = valor.trim().toUpperCase() as TipoClienteEnum;
    if (!Object.values(TipoClienteEnum).includes(normalizado)) {
      throw new Error(`Tipo de cliente no válido: ${valor}`);
    }
    return new TipoCliente(normalizado);
  }

  get valor(): TipoClienteEnum {
    return this._valor;
  }

  descuentoPorcentaje(): number {
    switch (this._valor) {
      case TipoClienteEnum.VIP:
        return 15;
      case TipoClienteEnum.REGULAR:
        return 5;
      default:
        return 0;
    }
  }

  equals(other: TipoCliente): boolean {
    return this._valor === other._valor;
  }
}
