// backend/src/index.ts
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

import { ReservaRepositoryImpl } from './infrastructure/persistence/mysql/repositories/reserva.repository.impl';
import { ServicioRepositoryImpl } from './infrastructure/persistence/mysql/repositories/servicio.repository.impl';
import { ProfesionalRepositoryImpl } from './infrastructure/persistence/mysql/repositories/profesional.repository.impl';
import { ClienteRepositoryImpl } from './infrastructure/persistence/mysql/repositories/cliente.repository.impl';

import { CrearReservaUseCase } from './application/use-cases/crear-reserva.usecase';
import { ObtenerReservasUseCase } from './application/use-cases/obtener-reservas.usecase';
import { ActualizarEstadoReservaUseCase } from './application/use-cases/actualizar-estado-reserva.usecase';
import { ObtenerServiciosUseCase } from './application/use-cases/obtener-servicios.usecase';

import { ReservaController } from './presentation/controllers/reserva.controller';
import { ServicioController } from './presentation/controllers/servicio.controller';
import { createReservasRoutes } from './routes/reservas.routes';
import { createServiciosRoutes } from './routes/servicios.routes';

import { IntervaloMinimo } from './domain/shared/value-objects/intervalo-minimo';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const reservaRepository = new ReservaRepositoryImpl();
const servicioRepository = new ServicioRepositoryImpl();
const profesionalRepository = new ProfesionalRepositoryImpl();
const clienteRepository = new ClienteRepositoryImpl();

const intervaloMinimo = IntervaloMinimo.crear(parseInt(process.env.MIN_INTERVAL_MINUTES || '30', 10));

const crearReservaUseCase = CrearReservaUseCase.create(clienteRepository, reservaRepository, intervaloMinimo);
const obtenerReservasUseCase = ObtenerReservasUseCase.create(reservaRepository);
const actualizarEstadoReservaUseCase = ActualizarEstadoReservaUseCase.create(reservaRepository);
const obtenerServiciosUseCase = ObtenerServiciosUseCase.create(servicioRepository);

const reservaController = ReservaController.create(crearReservaUseCase, obtenerReservasUseCase, actualizarEstadoReservaUseCase);
const servicioController = ServicioController.create(obtenerServiciosUseCase, servicioRepository);

const corsOrigin = process.env.NODE_ENV === 'production'
  ? process.env.FRONTEND_URL || 'https://neonpulse-salon.vercel.app'
  : 'http://localhost:5173';

app.use(helmet());
app.use(cors({
  origin: corsOrigin,
  credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/servicios', createServiciosRoutes(servicioController));
app.use('/api/reservas', createReservasRoutes(reservaController));

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor'
  });
});

export default app;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📚 Documentación API: http://localhost:${PORT}/health`);
  });
}
