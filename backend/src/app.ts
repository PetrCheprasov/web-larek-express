import 'dotenv/config';
import { errors } from 'celebrate';
import cors from 'cors';
import express, { json } from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { DB_ADDRESS, PORT } from './config';
import errorHandler from './middlewares/error-handler';
import { errorLogger, requestLogger } from './middlewares/logger';
import routes from './routes';

const app = express();

app.use(cors());
app.use(json());
app.use(requestLogger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(routes);
app.use(errorLogger);
app.use(errors());
app.use(errorHandler);

mongoose
  .connect(DB_ADDRESS)
  .then(() => {
    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Сервер запущен на порту ${PORT}`);
    });
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error('Ошибка подключения к MongoDB', err);
    process.exit(1);
  });
