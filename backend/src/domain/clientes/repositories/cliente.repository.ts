import { Cliente } from '../../clientes/cliente';

export interface ClienteRepository {
  buscarPorEmail(email: string): Promise<Cliente | null>;
  buscarPorId(id: number): Promise<Cliente | null>;
  guardar(cliente: Cliente): Promise<Cliente>;
}
