import * as service from '../services/authService.js';
import asyncHandler from '../middlewares/asyncHandler.js';

export const register = asyncHandler(async (req, res) => res.status(201).json(await service.register(req.body)));
export const verifyEmail = asyncHandler(async (req, res) => res.json(await service.verifyEmail(req.query.token)));
export const login = asyncHandler(async (req, res) => res.json(await service.login(req.body)));
export const me = asyncHandler(async (req, res) => res.json(await service.me(req.userId)));
