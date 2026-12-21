
import { Request, Response, NextFunction } from 'express';
import Product from '../models/product';
import { ConflictError } from '../errors';

export const getProducts = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  Product.find({})
    .then((products) => {
      res.send({
        items: products,
        total: products.length,
      });
    })
    .catch(next);
};


export const createProduct = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  Product.create(req.body)
    .then((product) => {
      res.status(201).send(product);
    })
    .catch((error) => {
      if (error.code === 11000) {
        next(new ConflictError('Товар с таким названием уже существует'));
        return;
      }

      next(error);
    });
};

