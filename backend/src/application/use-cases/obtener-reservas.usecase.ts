import { ReservaRepository } from '../../domain/agendamiento/repositories/reserva.repository';

export interface ObtenerReservasOutput {
  success: true;
  data: Record<string, unknown>[];
  message: string;
}

export class ObtenerReservasUseCase {
  private constructor(private readonly reservaRepository: ReservaRepository) {}

  static create(reservaRepository: ReservaRepository) {
    return new ObtenerReservasUseCase(reservaRepository);
  }

  async execute(): Promise<ObtenerReservasOutput> {
    const reservas = await this.reservaRepository.buscarTodosConDetalles();
    return {
      success: true,
      data: reservas,
      message: 'Reservas obtenidas correctamente'
    };
  }
}
