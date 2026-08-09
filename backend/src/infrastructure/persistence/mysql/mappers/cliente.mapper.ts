import { NombreCompleto } from '../../../../domain/shared/value-objects/nombre-completo';
import { Telefono } from '../../../../domain/shared/value-objects/telefono';
import { Email } from '../../../../domain/shared/value-objects/email';
import { TipoCliente } from '../../../../domain/shared/value-objects/tipo-cliente';
import { Cliente } from '../../../../domain/clientes/cliente';

export class ClienteMapper {
  static toEntity(row: Record<string, unknown>): Cliente {
    return Cliente.crear(
      row.id as number,
      NombreCompleto.crear(row.nombre as string),
      Telefono.crear(row.telefono as string),
      Email.crear(row.email as string),
      TipoCliente.crear(row.tipo as string)
    );
  }

  static toResponse(entity: Cliente): Record<string, unknown> {
    return {
      id: entity.id,
      nombre: entity.nombre.valor,
      telefono: entity.telefono.valor,
      email: entity.email.valor,
      tipo: entity.tipo.valor
    };
  }
}
