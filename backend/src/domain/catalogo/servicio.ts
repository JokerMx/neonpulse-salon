import { Precio } from '../shared/value-objects/precio';
import { Duracion } from '../shared/value-objects/duracion';
import { CategoriaServicio } from '../shared/value-objects/categoria-servicio';

export class Servicio {
  private constructor(
    private readonly _id: number,
    private readonly _nombre: string,
    private readonly _descripcion: string,
    private _precio: Precio,
    private _duracion: Duracion,
    private readonly _categoria: CategoriaServicio,
    private _activo: boolean
  ) {}

  static crear(id: number, nombre: string, descripcion: string, precio: Precio, duracion: Duracion, categoria: CategoriaServicio, activo: boolean): Servicio {
    return new Servicio(id, nombre, descripcion, precio, duracion, categoria, activo);
  }

  get id(): number {
    return this._id;
  }

  get nombre(): string {
    return this._nombre;
  }

  get descripcion(): string {
    return this._descripcion;
  }

  get precio(): Precio {
    return this._precio;
  }

  get duracion(): Duracion {
    return this._duracion;
  }

  get categoria(): CategoriaServicio {
    return this._categoria;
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

  actualizarPrecio(nuevo: Precio): void {
    this._precio = nuevo;
  }

  actualizarDuracion(nueva: Duracion): void {
    this._duracion = nueva;
  }
}
