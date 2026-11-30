import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import * as users from '../repositories/userRepository.js';
import AppError from '../utils/AppError.js';
import { sendVerificationEmail } from '../utils/mailer.js';

const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email });

export async function register({ name, email, password }) {
  if (await users.findByEmail(email.toLowerCase())) throw new AppError('El email ya esta registrado', 409);
  const token = crypto.randomBytes(32).toString('hex');
  const user = await users.create({
    name,
    email,
    password: await bcrypt.hash(password, 10),
    verifyTokenHash: sha256(token),
    verifyTokenExpires: new Date(Date.now() + 24 * 60 * 60 * 1000),
  });
  await sendVerificationEmail(user.email, user.name, token);
  return { message: 'Registro exitoso. Revisa tu correo para verificar la cuenta.' };
}

export async function verifyEmail(token) {
  if (!token) throw new AppError('Token requerido', 400);
  const user = await users.findByVerifyHash(sha256(token));
  if (!user) throw new AppError('Token invalido o vencido', 400);
  user.isVerified = true;
  user.verifyTokenHash = undefined;
  user.verifyTokenExpires = undefined;
  await users.save(user);
  return { message: 'Cuenta verificada. Ya podes iniciar sesion.' };
}

export async function login({ email, password }) {
  const user = await users.findByEmail(email.toLowerCase());
  if (!user || !(await bcrypt.compare(password, user.password))) throw new AppError('Credenciales invalidas', 401);
  if (!user.isVerified) throw new AppError('Debes verificar tu email antes de iniciar sesion', 403);
  const token = jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
  return { token, user: publicUser(user) };
}

export async function me(id) {
  const user = await users.findById(id);
  if (!user) throw new AppError('Usuario no encontrado', 404);
  return publicUser(user);
}
