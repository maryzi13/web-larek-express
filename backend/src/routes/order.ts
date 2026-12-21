
import { Router } from 'express';
import { celebrate, Segments } from 'celebrate';
import { orderValidationSchema } from '../utils/validation';
import { createOrder } from '../controllers/order';

const router = Router();

router.post(
  '/',
  celebrate({
    [Segments.BODY]: orderValidationSchema,
  }),
  createOrder,
);

export default router;
