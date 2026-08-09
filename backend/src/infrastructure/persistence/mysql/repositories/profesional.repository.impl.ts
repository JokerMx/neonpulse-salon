import pool from '../../../../config/database';
import { ProfesionalRepository } from '../../../../domain/catalogo/repositories/profesional.repository';
import { ProfesionalMapper } from '../mappers/profesional.mapper';
import { Profesional } from '../../../../domain/catalogo/profesional';

export class ProfesionalRepositoryImpl implements ProfesionalRepository {
  async buscarTodos(): Promise<Profesional[]> {
    const [rows] = await pool.execute('SELECT * FROM profesionales WHERE activo = true');
    return (rows as Record<string, unknown>[]).map((row) => ProfesionalMapper.toEntity(row));
  }

  async buscarPorId(id: number): Promise<Profesional | null> {
    const [rows] = await pool.execute('SELECT * FROM profesionales WHERE id = ? AND activo = true', [id]);
    const row = (rows as Record<string, unknown>[])[0];
    if (!row) return null;
    return ProfesionalMapper.toEntity(row);
  }

  async guardar(profesional: Profesional): Promise<Profesional> {
    const [result] = await pool.execute(
      'INSERT INTO profesionales (nombre, especialidad, horario, activo) VALUES (?, ?, ?, ?)',
      [profesional.nombre, profesional.especialidad.valor, profesional.horario, profesional.activo]
    );
    const insertId = (result as { insertId: number }).insertId;
    return this.buscarPorId(insertId) as Promise<Profesional>;
  }
}
