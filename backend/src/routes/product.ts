
import { Router } from 'express';
import { celebrate, Segments } from 'celebrate';
import { getProducts, createProduct } from '../controllers/product';
import { productValidationSchema } from '../utils/validation';

const router = Router();

router.get('/', getProducts);

router.post(
  '/',
  celebrate({
    [Segments.BODY]: productValidationSchema,
  }),
  createProduct,
);

export default router;
