
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import config from './config';
import productRouter from './routes/product';
import errorHandler from './middlewares/error-handler';
import path from 'path';
import notFound from './middlewares/not-found';
import { errors } from 'celebrate';
import orderRouter from './routes/order';
import { requestLogger, errorLogger } from './middlewares/logger';

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/product', productRouter);
app.use('/api/order', orderRouter);
app.use(notFound);
app.use(errorLogger);
app.use(errors());
app.use(errorHandler);

mongoose.connect(config.DB_ADDRESS)
  .then(() => {
    console.log('Connected to MongoDB');

    app.listen(config.PORT, () => {
      console.log(`Server started on port ${config.PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });

export default app;
