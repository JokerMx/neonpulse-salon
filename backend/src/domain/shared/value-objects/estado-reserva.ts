export enum EstadoReservaEnum {
  PENDIENTE = 'PENDIENTE',
  CONFIRMADA = 'CONFIRMADA',
  EN_PROGRESO = 'EN_PROGRESO',
  COMPLETADA = 'COMPLETADA',
  CANCELADA = 'CANCELADA'
}

export class EstadoReserva {
  private constructor(private readonly _valor: EstadoReservaEnum) {}

  static crear(valor: string): EstadoReserva {
    const normalizado = valor.trim().toUpperCase() as EstadoReservaEnum;
    if (!Object.values(EstadoReservaEnum).includes(normalizado)) {
      throw new Error(`Estado no válido: ${valor}`);
    }
    return new EstadoReserva(normalizado);
  }

  get valor(): EstadoReservaEnum {
    return this._valor;
  }

  esFinal(): boolean {
    return this._valor === EstadoReservaEnum.COMPLETADA || this._valor === EstadoReservaEnum.CANCELADA;
  }

  puedeTransicionarA(nuevo: EstadoReserva): boolean {
    const transiciones: Record<EstadoReservaEnum, EstadoReservaEnum[]> = {
      [EstadoReservaEnum.PENDIENTE]: [EstadoReservaEnum.CONFIRMADA, EstadoReservaEnum.CANCELADA],
      [EstadoReservaEnum.CONFIRMADA]: [EstadoReservaEnum.EN_PROGRESO, EstadoReservaEnum.CANCELADA],
      [EstadoReservaEnum.EN_PROGRESO]: [EstadoReservaEnum.COMPLETADA, EstadoReservaEnum.CANCELADA],
      [EstadoReservaEnum.COMPLETADA]: [],
      [EstadoReservaEnum.CANCELADA]: []
    };
    return transiciones[this._valor].includes(nuevo.valor);
  }

  equals(other: EstadoReserva): boolean {
    return this._valor === other._valor;
  }
}
