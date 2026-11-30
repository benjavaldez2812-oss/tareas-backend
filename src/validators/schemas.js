import { z } from 'zod';
const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'ID invalido');

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Nombre muy corto').max(60),
  email: z.string().trim().email('Email invalido'),
  password: z.string().min(8, 'La contrasena debe tener al menos 8 caracteres').max(72),
});
export const loginSchema = z.object({
  email: z.string().trim().email('Email invalido'),
  password: z.string().min(1, 'Contrasena requerida'),
});
export const categorySchema = z.object({
  name: z.string().trim().min(1, 'Nombre requerido').max(40),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Color invalido').optional(),
});
export const taskSchema = z.object({
  title: z.string().trim().min(1, 'Titulo requerido').max(120),
  description: z.string().max(1000).optional(),
  status: z.enum(['pending', 'in_progress', 'done']).optional(),
  dueDate: z.string().min(1).nullable().optional(),
  category: objectId.nullable().optional(),
});
export const taskUpdateSchema = taskSchema.partial();
