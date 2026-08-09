import { Servicio } from '../../catalogo/servicio';

export interface ServicioRepository {
  buscarTodos(): Promise<Servicio[]>;
  buscarPorId(id: number): Promise<Servicio | null>;
  guardar(servicio: Servicio): Promise<Servicio>;
}
