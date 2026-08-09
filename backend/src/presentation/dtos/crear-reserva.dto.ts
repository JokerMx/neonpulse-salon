export interface CrearReservaDto {
  nombre_cliente: string;
  email: string;
  telefono: string;
  servicio_id: number;
  profesional_id: number;
  fecha: string;
  hora: string;
}

export function validarCrearReservaDto(body: unknown): CrearReservaDto {
  if (!body || typeof body !== 'object') {
    throw new Error('El cuerpo de la petición es requerido');
  }

  const b = body as Record<string, unknown>;

  if (typeof b.nombre_cliente !== 'string' || b.nombre_cliente.trim().length < 3) {
    throw new Error('nombre_cliente debe ser un string de al menos 3 caracteres');
  }
  if (typeof b.email !== 'string' || !b.email.includes('@')) {
    throw new Error('email es requerido y debe ser válido');
  }
  if (typeof b.telefono !== 'string' || b.telefono.trim().length < 7) {
    throw new Error('telefono es requerido');
  }
  if (typeof b.servicio_id !== 'number' || b.servicio_id <= 0) {
    throw new Error('servicio_id debe ser un número positivo');
  }
  if (typeof b.profesional_id !== 'number' || b.profesional_id <= 0) {
    throw new Error('profesional_id debe ser un número positivo');
  }
  if (typeof b.fecha !== 'string' || !b.fecha) {
    throw new Error('fecha es requerida');
  }
  if (typeof b.hora !== 'string' || !b.hora) {
    throw new Error('hora es requerida');
  }

  return {
    nombre_cliente: b.nombre_cliente as string,
    email: b.email as string,
    telefono: b.telefono as string,
    servicio_id: b.servicio_id as number,
    profesional_id: b.profesional_id as number,
    fecha: b.fecha as string,
    hora: b.hora as string
  };
}

export interface ActualizarEstadoDto {
  estado: string;
}

export function validarActualizarEstadoDto(body: unknown): ActualizarEstadoDto {
  if (!body || typeof body !== 'object') {
    throw new Error('El cuerpo de la petición es requerido');
  }

  const b = body as Record<string, unknown>;

  if (typeof b.estado !== 'string' || b.estado.trim().length === 0) {
    throw new Error('estado es requerido');
  }

  return {
    estado: b.estado as string
  };
}
