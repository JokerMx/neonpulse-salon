import pool from '../../../../config/database';
import { ClienteRepository } from '../../../../domain/clientes/repositories/cliente.repository';
import { ClienteMapper } from '../mappers/cliente.mapper';
import { Cliente } from '../../../../domain/clientes/cliente';

export class ClienteRepositoryImpl implements ClienteRepository {
  async buscarPorEmail(email: string): Promise<Cliente | null> {
    const [rows] = await pool.execute('SELECT * FROM clientes WHERE email = ?', [email]);
    const row = (rows as Record<string, unknown>[])[0];
    if (!row) return null;
    return ClienteMapper.toEntity(row);
  }

  async buscarPorId(id: number): Promise<Cliente | null> {
    const [rows] = await pool.execute('SELECT * FROM clientes WHERE id = ?', [id]);
    const row = (rows as Record<string, unknown>[])[0];
    if (!row) return null;
    return ClienteMapper.toEntity(row);
  }

  async guardar(cliente: Cliente): Promise<Cliente> {
    const [result] = await pool.execute(
      'INSERT INTO clientes (nombre, telefono, email, tipo) VALUES (?, ?, ?, ?)',
      [cliente.nombre.valor, cliente.telefono.valor, cliente.email.valor, cliente.tipo.valor]
    );
    const insertId = (result as { insertId: number }).insertId;
    return this.buscarPorId(insertId) as Promise<Cliente>;
  }
}
