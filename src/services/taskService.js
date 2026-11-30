import * as repo from '../repositories/taskRepository.js';
import * as categories from '../repositories/categoryRepository.js';
import AppError from '../utils/AppError.js';

async function checkCategory(category, user) {
  if (category && !(await categories.findOne(category, user))) throw new AppError('Categoria inexistente', 400);
}
const normalize = (d) => ({
  ...d,
  ...(d.dueDate !== undefined && { dueDate: d.dueDate ? new Date(d.dueDate) : null }),
});

export function list(user, { status, category, q }) {
  const filter = { user };
  if (status) filter.status = status;
  if (category) filter.category = category;
  if (q) filter.title = { $regex: String(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  return repo.findAll(filter);
}
export async function get(id, user) {
  const t = await repo.findOne(id, user);
  if (!t) throw new AppError('Tarea no encontrada', 404);
  return t;
}
export async function create(user, data) {
  await checkCategory(data.category, user);
  return repo.create({ ...normalize(data), user });
}
export async function update(id, user, data) {
  await checkCategory(data.category, user);
  const t = await repo.update(id, user, normalize(data));
  if (!t) throw new AppError('Tarea no encontrada', 404);
  return t;
}
export async function remove(id, user) {
  if (!(await repo.remove(id, user))) throw new AppError('Tarea no encontrada', 404);
}
