import jwt from 'jsonwebtoken';
import AppError from '../utils/AppError.js';

export default function auth(req, _res, next) {
  const [type, token] = (req.headers.authorization || '').split(' ');
  if (type !== 'Bearer' || !token) return next(new AppError('Token requerido', 401));
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).sub;
    next();
  } catch {
    next(new AppError('Token invalido o expirado', 401));
  }
}
