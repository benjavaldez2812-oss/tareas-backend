import * as service from '../services/categoryService.js';
import asyncHandler from '../middlewares/asyncHandler.js';

export const list = asyncHandler(async (req, res) => res.json(await service.list(req.userId, req.query)));
export const get = asyncHandler(async (req, res) => res.json(await service.get(req.params.id, req.userId)));
export const create = asyncHandler(async (req, res) => res.status(201).json(await service.create(req.userId, req.body)));
export const update = asyncHandler(async (req, res) => res.json(await service.update(req.params.id, req.userId, req.body)));
export const remove = asyncHandler(async (req, res) => {
  await service.remove(req.params.id, req.userId);
  res.status(204).end();
});
