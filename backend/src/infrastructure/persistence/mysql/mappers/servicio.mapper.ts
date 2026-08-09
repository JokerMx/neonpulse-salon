import { Precio } from '../../../../domain/shared/value-objects/precio';
import { Duracion } from '../../../../domain/shared/value-objects/duracion';
import { CategoriaServicio } from '../../../../domain/shared/value-objects/categoria-servicio';
import { Servicio } from '../../../../domain/catalogo/servicio';

export class ServicioMapper {
  static toEntity(row: Record<string, unknown>): Servicio {
    return Servicio.crear(
      row.id as number,
      row.nombre as string,
      row.descripcion as string,
      Precio.crear(Number(row.precio)),
      Duracion.crear(row.duracion as number),
      CategoriaServicio.crear(row.categoria as string),
      Boolean(row.activo)
    );
  }

  static toResponse(entity: Servicio): Record<string, unknown> {
    return {
      id: entity.id,
      nombre: entity.nombre,
      descripcion: entity.descripcion,
      precio: entity.precio.valor,
      duracion: entity.duracion.minutos,
      categoria: entity.categoria.valor,
      activo: entity.activo
    };
  }
}
