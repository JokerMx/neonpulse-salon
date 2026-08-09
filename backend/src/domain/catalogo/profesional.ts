import { EspecialidadProfesional } from '../shared/value-objects/especialidad-profesional';

export class Profesional {
  private constructor(
    private readonly _id: number,
    private readonly _nombre: string,
    private readonly _especialidad: EspecialidadProfesional,
    private readonly _horario: string,
    private _activo: boolean
  ) {}

  static crear(id: number, nombre: string, especialidad: EspecialidadProfesional, horario: string, activo: boolean): Profesional {
    return new Profesional(id, nombre, especialidad, horario, activo);
  }

  get id(): number {
    return this._id;
  }

  get nombre(): string {
    return this._nombre;
  }

  get especialidad(): EspecialidadProfesional {
    return this._especialidad;
  }

  get horario(): string {
    return this._horario;
  }

  get activo(): boolean {
    return this._activo;
  }

  activar(): void {
    this._activo = true;
  }

  desactivar(): void {
    this._activo = false;
  }

  estaDisponible(fecha: string, franja: string): boolean {
    if (!this._activo) {
      return false;
    }
    return true;
  }
}
