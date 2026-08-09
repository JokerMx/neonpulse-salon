import { EspecialidadProfesional } from '../../../../domain/shared/value-objects/especialidad-profesional';
import { Profesional } from '../../../../domain/catalogo/profesional';

export class ProfesionalMapper {
  static toEntity(row: Record<string, unknown>): Profesional {
    return Profesional.crear(
      row.id as number,
      row.nombre as string,
      EspecialidadProfesional.crear(row.especialidad as string),
      row.horario as string,
      Boolean(row.activo)
    );
  }

  static toResponse(entity: Profesional): Record<string, unknown> {
    return {
      id: entity.id,
      nombre: entity.nombre,
      especialidad: entity.especialidad.valor,
      horario: entity.horario,
      activo: entity.activo
    };
  }
}
