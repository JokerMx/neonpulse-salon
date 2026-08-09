import { EstadoReserva } from '../../../../domain/shared/value-objects/estado-reserva';
import { Reserva } from '../../../../domain/agendamiento/reserva';

export class ReservaMapper {
  static toEntity(row: Record<string, unknown>): Reserva {
    return Reserva.crear(
      row.id as number,
      row.cliente_id as number,
      row.servicio_id as number,
      row.profesional_id as number,
      String(row.fecha),
      String(row.hora),
      EstadoReserva.crear(row.estado as string)
    );
  }

  static toResponse(entity: Reserva): Record<string, unknown> {
    return {
      id: entity.id,
      cliente_id: entity.clienteId,
      servicio_id: entity.servicioId,
      profesional_id: entity.profesionalId,
      fecha: entity.fecha,
      hora: entity.hora,
      estado: entity.estado.valor
    };
  }

  static toDetallesResponse(row: Record<string, unknown>): Record<string, unknown> {
    return {
      id: row.id as number,
      cliente_id: row.cliente_id as number,
      servicio_id: row.servicio_id as number,
      profesional_id: row.profesional_id as number,
      fecha: String(row.fecha),
      hora: String(row.hora),
      estado: row.estado as string,
      cliente_nombre: row.cliente_nombre as string,
      servicio_nombre: row.servicio_nombre as string,
      profesional_nombre: row.profesional_nombre as string,
      created_at: row.created_at ? new Date(row.created_at as string).toISOString() : undefined,
      updated_at: row.updated_at ? new Date(row.updated_at as string).toISOString() : undefined
    };
  }
}
