import { EstadoReserva } from '../shared/value-objects/estado-reserva';

export class Reserva {
  private constructor(
    private readonly _id: number,
    private readonly _clienteId: number,
    private readonly _servicioId: number,
    private readonly _profesionalId: number,
    private readonly _fecha: string,
    private readonly _hora: string,
    private _estado: EstadoReserva
  ) {}

  static crear(id: number, clienteId: number, servicioId: number, profesionalId: number, fecha: string, hora: string, estado: EstadoReserva): Reserva {
    return new Reserva(id, clienteId, servicioId, profesionalId, fecha, hora, estado);
  }

  get id(): number {
    return this._id;
  }

  get clienteId(): number {
    return this._clienteId;
  }

  get servicioId(): number {
    return this._servicioId;
  }

  get profesionalId(): number {
    return this._profesionalId;
  }

  get fecha(): string {
    return this._fecha;
  }

  get hora(): string {
    return this._hora;
  }

  get estado(): EstadoReserva {
    return this._estado;
  }

  confirmar(): void {
    const nuevo = EstadoReserva.crear('CONFIRMADA');
    if (!this._estado.puedeTransicionarA(nuevo)) {
      throw new Error(`No se puede transicionar de ${this._estado.valor} a CONFIRMADA`);
    }
    this._estado = nuevo;
  }

  cancelar(): void {
    const nuevo = EstadoReserva.crear('CANCELADA');
    if (!this._estado.puedeTransicionarA(nuevo)) {
      throw new Error(`No se puede transicionar de ${this._estado.valor} a CANCELADA`);
    }
    this._estado = nuevo;
  }

  iniciar(): void {
    const nuevo = EstadoReserva.crear('EN_PROGRESO');
    if (!this._estado.puedeTransicionarA(nuevo)) {
      throw new Error(`No se puede transicionar de ${this._estado.valor} a EN_PROGRESO`);
    }
    this._estado = nuevo;
  }

  completar(): void {
    const nuevo = EstadoReserva.crear('COMPLETADA');
    if (!this._estado.puedeTransicionarA(nuevo)) {
      throw new Error(`No se puede transicionar de ${this._estado.valor} a COMPLETADA`);
    }
    this._estado = nuevo;
  }

  puedeSerModificada(): boolean {
    return !this._estado.esFinal();
  }
}
