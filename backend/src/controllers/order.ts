import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';
import Product from '../models/product';
import { BadRequestError } from '../errors';

const createOrder = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { items, total } = req.body;

  Product.find({ _id: { $in: items } })
    .then((products) => {
      if (products.length !== items.length) {
        throw new BadRequestError('Некоторые товары не найдены');
      }

      if (products.some((product) => product.price === null)) {
        throw new BadRequestError('Некоторые товары не имеют цены');
      }

      const calculatedTotal = products.reduce(
        (sum, product) => sum + (product.price || 0),
        0,
      );

      if (calculatedTotal !== total) {
        throw new BadRequestError('Сумма заказа указана неверно');
      }

      res.status(200).send({
        id: randomUUID(),
        total: calculatedTotal,
      });
    })
    .catch(next);
};

export default createOrder;
