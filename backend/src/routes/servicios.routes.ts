// backend/src/routes/servicios.routes.ts
import { Router } from 'express';
import { ServicioController } from '../presentation/controllers/servicio.controller';

export function createServiciosRoutes(controller: ServicioController) {
  const router = Router();
  router.get('/', (req, res) => controller.getAll(req, res));
  router.get('/:id', (req, res) => controller.getById(req, res));
  return router;
}
