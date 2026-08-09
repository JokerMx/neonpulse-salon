import { Request, Response } from 'express';
import { ObtenerServiciosUseCase } from '../../application/use-cases/obtener-servicios.usecase';
import { ServicioRepository } from '../../domain/catalogo/repositories/servicio.repository';
import { ServicioMapper } from '../../infrastructure/persistence/mysql/mappers/servicio.mapper';

export class ServicioController {
  constructor(private readonly obtenerServiciosUseCase: ObtenerServiciosUseCase, private readonly servicioRepository: ServicioRepository) {}

  static create(obtenerServiciosUseCase: ObtenerServiciosUseCase, servicioRepository: ServicioRepository) {
    return new ServicioController(obtenerServiciosUseCase, servicioRepository);
  }

  async getAll(req: Request, res: Response) {
    try {
      const result = await this.obtenerServiciosUseCase.execute();
      res.json(result);
    } catch (error) {
      console.error('Error al obtener servicios:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener los servicios',
        error: process.env.NODE_ENV === 'development' ? (error as Error).message : undefined
      });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const servicio = await this.servicioRepository.buscarPorId(Number(id));
      if (!servicio) {
        return res.status(404).json({
          success: false,
          message: 'Servicio no encontrado'
        });
      }
      res.json({
        success: true,
        data: ServicioMapper.toResponse(servicio)
      });
    } catch (error) {
      console.error('Error al obtener servicio:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener el servicio'
      });
    }
  }
}
