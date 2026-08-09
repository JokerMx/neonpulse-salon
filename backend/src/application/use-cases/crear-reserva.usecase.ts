import { ClienteRepository } from '../../domain/clientes/repositories/cliente.repository';
import { ReservaRepository } from '../../domain/agendamiento/repositories/reserva.repository';
import { IntervaloMinimo } from '../../domain/shared/value-objects/intervalo-minimo';
import { EstadoReserva } from '../../domain/shared/value-objects/estado-reserva';
import { NombreCompleto } from '../../domain/shared/value-objects/nombre-completo';
import { Telefono } from '../../domain/shared/value-objects/telefono';
import { Email } from '../../domain/shared/value-objects/email';
import { TipoCliente } from '../../domain/shared/value-objects/tipo-cliente';
import { Cliente } from '../../domain/clientes/cliente';
import { Reserva } from '../../domain/agendamiento/reserva';

export interface CrearReservaInput {
  nombreCliente: string;
  email: string;
  telefono: string;
  servicioId: number;
  profesionalId: number;
  fecha: string;
  hora: string;
}

export interface CrearReservaOutput {
  success: true;
  data: Record<string, unknown>;
  message: string;
}

export class CrearReservaUseCase {
  private constructor(
    private readonly clienteRepository: ClienteRepository,
    private readonly reservaRepository: ReservaRepository,
    private readonly intervaloMinimo: IntervaloMinimo
  ) {}

  static create(clienteRepository: ClienteRepository, reservaRepository: ReservaRepository, intervaloMinimo: IntervaloMinimo) {
    return new CrearReservaUseCase(clienteRepository, reservaRepository, intervaloMinimo);
  }

  async execute(input: CrearReservaInput): Promise<CrearReservaOutput> {
    const clienteExistente = await this.clienteRepository.buscarPorEmail(input.email);
    let cliente: Cliente;
    if (clienteExistente) {
      cliente = clienteExistente;
    } else {
      cliente = Cliente.crear(
        0,
        NombreCompleto.crear(input.nombreCliente),
        Telefono.crear(input.telefono),
        Email.crear(input.email),
        TipoCliente.crear('NUEVO')
      );
      cliente = await this.clienteRepository.guardar(cliente);
    }

    const conflicto = await this.reservaRepository.existeConflictoHorario(
      input.profesionalId,
      input.fecha,
      input.hora,
      this.intervaloMinimo.minutos
    );
    if (conflicto) {
      throw new Error(`El profesional ya tiene una reserva en este horario. El intervalo mínimo es de ${this.intervaloMinimo.minutos} minutos.`);
    }

    const estado = EstadoReserva.crear('PENDIENTE');
    const reserva = Reserva.crear(0, cliente.id, input.servicioId, input.profesionalId, input.fecha, input.hora, estado);
    const reservaGuardada = await this.reservaRepository.guardar(reserva);
    const reservaConDetalles = await this.reservaRepository.buscarCreadaConDetalles(reservaGuardada.id);

    if (!reservaConDetalles) {
      throw new Error('Error al obtener la reserva creada');
    }

    return {
      success: true,
      data: reservaConDetalles,
      message: 'Reserva creada exitosamente'
    };
  }
}
