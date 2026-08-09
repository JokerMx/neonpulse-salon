import pool from '../../../../config/database';
import { ReservaRepository } from '../../../../domain/agendamiento/repositories/reserva.repository';
import { ReservaMapper } from '../mappers/reserva.mapper';
import { Reserva } from '../../../../domain/agendamiento/reserva';

export class ReservaRepositoryImpl implements ReservaRepository {
  async guardar(reserva: Reserva): Promise<Reserva> {
    const [result] = await pool.execute(
      'INSERT INTO reservas (cliente_id, servicio_id, profesional_id, fecha, hora, estado) VALUES (?, ?, ?, ?, ?, ?)',
      [reserva.clienteId, reserva.servicioId, reserva.profesionalId, reserva.fecha, reserva.hora, reserva.estado.valor]
    );
    const insertId = (result as { insertId: number }).insertId;
    return this.buscarPorId(insertId) as Promise<Reserva>;
  }

  async buscarPorId(id: number): Promise<Reserva | null> {
    const [rows] = await pool.execute('SELECT * FROM reservas WHERE id = ?', [id]);
    const row = (rows as Record<string, unknown>[])[0];
    if (!row) return null;
    return ReservaMapper.toEntity(row);
  }

  async buscarPorProfesionalYFecha(profesionalId: number, fecha: string): Promise<Reserva[]> {
    const [rows] = await pool.execute(
      'SELECT * FROM reservas WHERE profesional_id = ? AND fecha = ? AND estado != ?',
      [profesionalId, fecha, 'CANCELADA']
    );
    return (rows as Record<string, unknown>[]).map((row) => ReservaMapper.toEntity(row));
  }

  async existeConflictoHorario(profesionalId: number, fecha: string, hora: string, intervaloMinimo: number, excluirId?: number): Promise<boolean> {
    const params: (string | number)[] = [profesionalId, fecha, hora, intervaloMinimo];
    let query = 'SELECT id FROM reservas WHERE profesional_id = ? AND fecha = ? AND estado != ? AND ABS(TIME_TO_SEC(TIMEDIFF(hora, ?))) / 60 < ?';
    if (excluirId) {
      query += ' AND id != ?';
      params.push(excluirId);
    }
    const [rows] = await pool.execute(query, params);
    return (rows as { id: number }[]).length > 0;
  }

  async buscarTodos(): Promise<Reserva[]> {
    const [rows] = await pool.execute('SELECT * FROM reservas ORDER BY fecha DESC, hora DESC');
    return (rows as Record<string, unknown>[]).map((row) => ReservaMapper.toEntity(row));
  }

  async buscarTodosConDetalles() {
    const [rows] = await pool.execute(`
      SELECT 
        r.*,
        c.nombre as cliente_nombre,
        s.nombre as servicio_nombre,
        p.nombre as profesional_nombre
      FROM reservas r
      JOIN clientes c ON r.cliente_id = c.id
      JOIN servicios s ON r.servicio_id = s.id
      JOIN profesionales p ON r.profesional_id = p.id
      ORDER BY r.fecha DESC, r.hora DESC
    `);
    return (rows as Record<string, unknown>[]).map((row) => ReservaMapper.toDetallesResponse(row));
  }

  async buscarCreadaConDetalles(insertId: number) {
    const [rows] = await pool.execute(`
      SELECT 
        r.*,
        c.nombre as cliente_nombre,
        s.nombre as servicio_nombre,
        p.nombre as profesional_nombre
      FROM reservas r
      JOIN clientes c ON r.cliente_id = c.id
      JOIN servicios s ON r.servicio_id = s.id
      JOIN profesionales p ON r.profesional_id = p.id
      WHERE r.id = ?
    `, [insertId]);
    const row = (rows as Record<string, unknown>[])[0];
    if (!row) return null;
    return ReservaMapper.toDetallesResponse(row);
  }
}
