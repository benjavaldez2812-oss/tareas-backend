import { Router } from 'express';
import * as c from '../controllers/authController.js';
import { validate } from '../middlewares/validate.js';
import auth from '../middlewares/auth.js';
import { registerSchema, loginSchema } from '../validators/schemas.js';

const r = Router();
r.post('/register', validate(registerSchema), c.register);
r.get('/verify-email', c.verifyEmail);
r.post('/login', validate(loginSchema), c.login);
r.get('/me', auth, c.me);
export default r;
