import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'path';
import { errors } from 'celebrate';
import config from './config';
import productRouter from './routes/product';
import errorHandler from './middlewares/error-handler';
import notFound from './middlewares/not-found';
import orderRouter from './routes/order';
import { requestLogger, errorLogger } from './middlewares/logger';

const app = express();

app.use(cors({
  origin: config.ORIGIN_ALLOW,
}));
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
