export enum EspecialidadEnum {
  ESTILISTA = 'ESTILISTA',
  COLORISTA = 'COLORISTA',
  MAQUILLADORA = 'MAQUILLADORA',
  BARBERO = 'BARBERO',
  DEPILADORA = 'DEPILADORA'
}

export class EspecialidadProfesional {
  private constructor(private readonly _valor: EspecialidadEnum) {}

  static crear(valor: string): EspecialidadProfesional {
    const normalizado = valor.trim().toUpperCase() as EspecialidadEnum;
    if (!Object.values(EspecialidadEnum).includes(normalizado)) {
      throw new Error(`Especialidad no válida: ${valor}`);
    }
    return new EspecialidadProfesional(normalizado);
  }

  get valor(): EspecialidadEnum {
    return this._valor;
  }

  formatear(): string {
    return this._valor.charAt(0) + this._valor.slice(1).toLowerCase();
  }

  equals(other: EspecialidadProfesional): boolean {
    return this._valor === other._valor;
  }
}
