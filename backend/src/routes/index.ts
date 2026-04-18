import { Router } from 'express';
import NotFoundError from '../errors/not-found-error';
import orderRouter from './order';
import productRouter from './product';

const router = Router();

router.use(productRouter);
router.use(orderRouter);

router.use((_req, _res, next) => {
  next(new NotFoundError('Маршрут не найден'));
});

export default router;
