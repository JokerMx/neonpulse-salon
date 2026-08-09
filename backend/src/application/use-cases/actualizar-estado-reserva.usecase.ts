import { ReservaRepository } from '../../domain/agendamiento/repositories/reserva.repository';
import { EstadoReserva } from '../../domain/shared/value-objects/estado-reserva';
import { Reserva } from '../../domain/agendamiento/reserva';

export interface ActualizarEstadoReservaInput {
  id: number;
  estado: string;
}

export interface ActualizarEstadoReservaOutput {
  success: true;
  message: string;
}

export class ActualizarEstadoReservaUseCase {
  private constructor(private readonly reservaRepository: ReservaRepository) {}

  static create(reservaRepository: ReservaRepository) {
    return new ActualizarEstadoReservaUseCase(reservaRepository);
  }

  async execute(input: ActualizarEstadoReservaInput): Promise<ActualizarEstadoReservaOutput> {
    const reserva = await this.reservaRepository.buscarPorId(input.id);
    if (!reserva) {
      throw new Error('Reserva no encontrada');
    }

    const nuevoEstado = EstadoReserva.crear(input.estado);
    if (!reserva.estado.puedeTransicionarA(nuevoEstado)) {
      throw new Error(`No se puede transicionar de ${reserva.estado.valor} a ${input.estado}`);
    }

    const reservaActualizada = Reserva.crear(
      reserva.id,
      reserva.clienteId,
      reserva.servicioId,
      reserva.profesionalId,
      reserva.fecha,
      reserva.hora,
      nuevoEstado
    );
    await this.reservaRepository.guardar(reservaActualizada);

    return {
      success: true,
      message: 'Estado actualizado correctamente'
    };
  }
}
