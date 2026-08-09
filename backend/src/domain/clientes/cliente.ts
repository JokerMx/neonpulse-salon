import { NombreCompleto } from '../shared/value-objects/nombre-completo';
import { Telefono } from '../shared/value-objects/telefono';
import { Email } from '../shared/value-objects/email';
import { TipoCliente } from '../shared/value-objects/tipo-cliente';
import { Precio } from '../shared/value-objects/precio';

export class Cliente {
  private constructor(
    private readonly _id: number,
    private _nombre: NombreCompleto,
    private _telefono: Telefono,
    private readonly _email: Email,
    private _tipo: TipoCliente
  ) {}

  static crear(id: number, nombre: NombreCompleto, telefono: Telefono, email: Email, tipo: TipoCliente): Cliente {
    return new Cliente(id, nombre, telefono, email, tipo);
  }

  get id(): number {
    return this._id;
  }

  get nombre(): NombreCompleto {
    return this._nombre;
  }

  get telefono(): Telefono {
    return this._telefono;
  }

  get email(): Email {
    return this._email;
  }

  get tipo(): TipoCliente {
    return this._tipo;
  }

  actualizarTipo(nuevoTipo: TipoCliente): void {
    this._tipo = nuevoTipo;
  }

  aplicarDescuento(precioBase: Precio): Precio {
    const porcentaje = this._tipo.descuentoPorcentaje();
    const descuento = precioBase.valor * (porcentaje / 100);
    return Precio.crear(precioBase.valor - descuento);
  }
}
