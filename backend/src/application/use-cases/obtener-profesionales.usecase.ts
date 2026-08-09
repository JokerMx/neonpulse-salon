import { ProfesionalRepository } from '../../domain/catalogo/repositories/profesional.repository';
import { ProfesionalMapper } from '../../infrastructure/persistence/mysql/mappers/profesional.mapper';

export interface ObtenerProfesionalesOutput {
  success: true;
  data: Record<string, unknown>[];
  message: string;
}

export class ObtenerProfesionalesUseCase {
  private constructor(private readonly profesionalRepository: ProfesionalRepository) {}

  static create(profesionalRepository: ProfesionalRepository) {
    return new ObtenerProfesionalesUseCase(profesionalRepository);
  }

  async execute(): Promise<ObtenerProfesionalesOutput> {
    const profesionales = await this.profesionalRepository.buscarTodos();
    return {
      success: true,
      data: profesionales.map((p) => ProfesionalMapper.toResponse(p)),
      message: 'Profesionales obtenidos correctamente'
    };
  }
}
