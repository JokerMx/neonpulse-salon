import { ServicioRepository } from '../../domain/catalogo/repositories/servicio.repository';
import { ServicioMapper } from '../../infrastructure/persistence/mysql/mappers/servicio.mapper';

export interface ObtenerServiciosOutput {
  success: true;
  data: Record<string, unknown>[];
  message: string;
}

export class ObtenerServiciosUseCase {
  private constructor(private readonly servicioRepository: ServicioRepository) {}

  static create(servicioRepository: ServicioRepository) {
    return new ObtenerServiciosUseCase(servicioRepository);
  }

  async execute(): Promise<ObtenerServiciosOutput> {
    const servicios = await this.servicioRepository.buscarTodos();
    return {
      success: true,
      data: servicios.map((s) => ServicioMapper.toResponse(s)),
      message: 'Servicios obtenidos correctamente'
    };
  }
}
