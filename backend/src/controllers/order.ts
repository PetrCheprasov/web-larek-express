import { randomUUID } from 'node:crypto';
import { NextFunction, Request, Response } from 'express';
import BadRequestError from '../errors/bad-request-error';
import Product from '../models/product';

const createOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { items, total } = req.body as { items: string[]; total: number };
    const products = await Product.find({ _id: { $in: items } });

    if (products.length !== items.length) {
      return next(new BadRequestError('Один или несколько товаров не найдены'));
    }

    const notForSale = products.some((p) => p.price === null || p.price === undefined);
    if (notForSale) {
      return next(new BadRequestError('В заказе указан товар, недоступный для продажи'));
    }

    const sum = products.reduce((acc, p) => acc + Number(p.price), 0);
    if (sum !== total) {
      return next(new BadRequestError('Сумма заказа не совпадает со стоимостью товаров'));
    }

    return res.status(201).json({
      id: randomUUID(),
      total: sum,
    });
  } catch (error) {
    return next(error);
  }
};

export default createOrder;
