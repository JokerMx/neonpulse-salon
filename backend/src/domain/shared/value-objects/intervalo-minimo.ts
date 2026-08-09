export class IntervaloMinimo {
  private constructor(private readonly _minutos: number) {}

  static crear(minutos: number): IntervaloMinimo {
    if (!Number.isFinite(minutos) || minutos < 15) {
      throw new Error(`Intervalo mínimo debe ser >= 15 minutos: ${minutos}`);
    }
    return new IntervaloMinimo(minutos);
  }

  get minutos(): number {
    return this._minutos;
  }

  siguienteFranjaDisponible(hora: string): string {
    const [horas, minutos] = hora.split(':').map(Number);
    const totalMinutos = horas * 60 + minutos + this._minutos;
    const nuevaHora = Math.floor(totalMinutos / 60);
    const nuevoMinuto = totalMinutos % 60;
    return `${String(nuevaHora).padStart(2, '0')}:${String(nuevoMinuto).padStart(2, '0')}`;
  }

  equals(other: IntervaloMinimo): boolean {
    return this._minutos === other._minutos;
  }
}
