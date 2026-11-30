import { Router } from 'express';
import * as c from '../controllers/categoryController.js';
import { validate } from '../middlewares/validate.js';
import auth from '../middlewares/auth.js';
import { categorySchema } from '../validators/schemas.js';

const r = Router();
r.use(auth);
r.get('/', c.list);
r.get('/:id', c.get);
r.post('/', validate(categorySchema), c.create);
r.put('/:id', validate(categorySchema.partial()), c.update);
r.delete('/:id', c.remove);
export default r;
