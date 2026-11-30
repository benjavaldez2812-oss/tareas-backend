import { ZodError } from 'zod';
import AppError from '../utils/AppError.js';

export const notFound = (req, _res, next) =>
  next(new AppError(`Ruta no encontrada: ${req.method} ${req.originalUrl}`, 404));

export const errorHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: 'Datos invalidos',
      errors: err.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
    });
  }
  if (err.name === 'CastError') return res.status(400).json({ message: 'ID invalido' });
  if (err.code === 11000) return res.status(409).json({ message: 'El registro ya existe' });
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Error interno del servidor' : err.message });
};
