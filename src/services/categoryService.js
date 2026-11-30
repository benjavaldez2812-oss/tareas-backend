import * as repo from '../repositories/categoryRepository.js';
import * as tasks from '../repositories/taskRepository.js';
import AppError from '../utils/AppError.js';

export const list = (user) => repo.findAll(user);
export async function get(id, user) {
  const c = await repo.findOne(id, user);
  if (!c) throw new AppError('Categoria no encontrada', 404);
  return c;
}
export const create = (user, data) => repo.create({ ...data, user });
export async function update(id, user, data) {
  const c = await repo.update(id, user, data);
  if (!c) throw new AppError('Categoria no encontrada', 404);
  return c;
}
export async function remove(id, user) {
  const c = await repo.remove(id, user);
  if (!c) throw new AppError('Categoria no encontrada', 404);
  await tasks.unsetCategory(id, user);
}
