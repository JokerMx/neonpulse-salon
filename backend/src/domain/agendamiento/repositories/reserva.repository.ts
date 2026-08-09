import { Reserva } from '../../agendamiento/reserva';

export interface ReservaRepository {
  guardar(reserva: Reserva): Promise<Reserva>;
  buscarPorId(id: number): Promise<Reserva | null>;
  buscarPorProfesionalYFecha(profesionalId: number, fecha: string): Promise<Reserva[]>;
  existeConflictoHorario(profesionalId: number, fecha: string, hora: string, intervaloMinimo: number, excluirId?: number): Promise<boolean>;
  buscarTodos(): Promise<Reserva[]>;
  buscarTodosConDetalles(): Promise<Record<string, unknown>[]>;
  buscarCreadaConDetalles(insertId: number): Promise<Record<string, unknown> | null>;
}
