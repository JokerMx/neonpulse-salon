import { Request, Response } from 'express';
import { CrearReservaUseCase } from '../../application/use-cases/crear-reserva.usecase';
import { ObtenerReservasUseCase } from '../../application/use-cases/obtener-reservas.usecase';
import { ActualizarEstadoReservaUseCase } from '../../application/use-cases/actualizar-estado-reserva.usecase';
import { validarCrearReservaDto, validarActualizarEstadoDto } from '../dtos/crear-reserva.dto';

export class ReservaController {
  constructor(
    private readonly crearReservaUseCase: CrearReservaUseCase,
    private readonly obtenerReservasUseCase: ObtenerReservasUseCase,
    private readonly actualizarEstadoReservaUseCase: ActualizarEstadoReservaUseCase
  ) {}

  static create(crearReservaUseCase: CrearReservaUseCase, obtenerReservasUseCase: ObtenerReservasUseCase, actualizarEstadoReservaUseCase: ActualizarEstadoReservaUseCase) {
    return new ReservaController(crearReservaUseCase, obtenerReservasUseCase, actualizarEstadoReservaUseCase);
  }

  async getAll(req: Request, res: Response) {
    try {
      const result = await this.obtenerReservasUseCase.execute();
      res.json(result);
    } catch (error) {
      console.error('Error al obtener reservas:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener las reservas'
      });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const dto = validarCrearReservaDto(req.body);
      const result = await this.crearReservaUseCase.execute({
        nombreCliente: dto.nombre_cliente,
        email: dto.email,
        telefono: dto.telefono,
        servicioId: dto.servicio_id,
        profesionalId: dto.profesional_id,
        fecha: dto.fecha,
        hora: dto.hora
      });
      res.status(201).json(result);
    } catch (error) {
      console.error('Error al crear reserva:', error);
      const message = error instanceof Error ? error.message : 'Error al crear la reserva';
      const statusCode = message.includes('intervalo mínimo') || message.includes('horario') ? 409 : 500;
      res.status(statusCode).json({
        success: false,
        message
      });
    }
  }

  async updateEstado(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const dto = validarActualizarEstadoDto(req.body);
      const result = await this.actualizarEstadoReservaUseCase.execute({
        id: Number(id),
        estado: dto.estado
      });
      res.json(result);
    } catch (error) {
      console.error('Error al actualizar estado:', error);
      const message = error instanceof Error ? error.message : 'Error al actualizar el estado';
      const statusCode = message.includes('no válido') || message.includes('transicionar') || message.includes('no encontrada') ? 400 : 500;
      res.status(statusCode).json({
        success: false,
        message
      });
    }
  }
}
