export class Duracion {
  private constructor(private readonly _minutos: number) {}

  static crear(minutos: number): Duracion {
    if (!Number.isFinite(minutos) || minutos <= 0) {
      throw new Error(`La duración debe ser mayor a 0 minutos: ${minutos}`);
    }
    return new Duracion(minutos);
  }

  get minutos(): number {
    return this._minutos;
  }

  formatearHoras(): string {
    const horas = Math.floor(this._minutos / 60);
    const mins = this._minutos % 60;
    if (horas > 0 && mins > 0) {
      return `${horas}h ${mins}min`;
    }
    if (horas > 0) {
      return `${horas}h`;
    }
    return `${mins}min`;
  }

  equals(other: Duracion): boolean {
    return this._minutos === other._minutos;
  }
}
