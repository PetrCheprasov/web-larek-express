import { ErrorRequestHandler } from 'express';
import { Error as MongooseError } from 'mongoose';
import ConflictError from '../errors/conflict-error';

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  let statusCode: number | undefined;
  let { message } = err;

  if (err instanceof MongooseError.ValidationError) {
    statusCode = 400;
    message = err.message;
  } else if (err instanceof MongooseError.CastError) {
    statusCode = 400;
    message = 'Некорректный идентификатор';
  } else if (err instanceof ConflictError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (
    err instanceof Error
    && (err.message.includes('E11000') || (err as { code?: number }).code === 11000)
  ) {
    const duplicateError = new ConflictError('Переданный заголовок уже занят');
    statusCode = duplicateError.statusCode;
    message = duplicateError.message;
  }

  if (statusCode === undefined && 'statusCode' in err && typeof (err as { statusCode: number }).statusCode === 'number') {
    statusCode = (err as { statusCode: number }).statusCode;
  }

  if (statusCode === undefined) {
    statusCode = 500;
  }

  if (statusCode === 500) {
    message = 'На сервере произошла ошибка';
  }

  res.status(statusCode).json({ message });
};

export default errorHandler;
