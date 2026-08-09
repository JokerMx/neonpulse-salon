import pool from '../../../../config/database';
import { ServicioRepository } from '../../../../domain/catalogo/repositories/servicio.repository';
import { ServicioMapper } from '../mappers/servicio.mapper';
import { Servicio } from '../../../../domain/catalogo/servicio';

export class ServicioRepositoryImpl implements ServicioRepository {
  async buscarTodos(): Promise<Servicio[]> {
    const [rows] = await pool.execute('SELECT * FROM servicios WHERE activo = true ORDER BY nombre');
    return (rows as Record<string, unknown>[]).map((row) => ServicioMapper.toEntity(row));
  }

  async buscarPorId(id: number): Promise<Servicio | null> {
    const [rows] = await pool.execute('SELECT * FROM servicios WHERE id = ? AND activo = true', [id]);
    const row = (rows as Record<string, unknown>[])[0];
    if (!row) return null;
    return ServicioMapper.toEntity(row);
  }

  async guardar(servicio: Servicio): Promise<Servicio> {
    const [result] = await pool.execute(
      'INSERT INTO servicios (nombre, descripcion, precio, duracion, categoria, activo) VALUES (?, ?, ?, ?, ?, ?)',
      [servicio.nombre, servicio.descripcion, servicio.precio.valor, servicio.duracion.minutos, servicio.categoria.valor, servicio.activo]
    );
    const insertId = (result as { insertId: number }).insertId;
    return this.buscarPorId(insertId) as Promise<Servicio>;
  }
}
