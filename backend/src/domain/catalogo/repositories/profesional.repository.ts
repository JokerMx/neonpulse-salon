import { Profesional } from '../../catalogo/profesional';

export interface ProfesionalRepository {
  buscarTodos(): Promise<Profesional[]>;
  buscarPorId(id: number): Promise<Profesional | null>;
  guardar(profesional: Profesional): Promise<Profesional>;
}
