// backend/src/routes/reservas.routes.ts
import { Router } from 'express';
import { ReservaController } from '../presentation/controllers/reserva.controller';

export function createReservasRoutes(controller: ReservaController) {
  const router = Router();
  router.get('/', (req, res) => controller.getAll(req, res));
  router.post('/', (req, res) => controller.create(req, res));
  router.patch('/:id/estado', (req, res) => controller.updateEstado(req, res));
  return router;
}
