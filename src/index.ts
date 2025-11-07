import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import env from './config/env';
import bookRoutes from './routes/bookRoutes';
import { errorHandler } from './middleware/errorHandler';

async function bootstrap() {
  await mongoose.connect(env.mongoUri);
  const app = express();

  app.use(cors({ origin: env.corsOrigin }));
  app.use(express.json({ limit: '1mb' }));

  app.get('/', (_req, res) => {
    res.json({ message: 'BookShelf Pro API is running' });
  });

  app.use('/books', bookRoutes);

  app.use(errorHandler);

  app.listen(env.port, () => {
    console.log(`BookShelf Pro API listening on port ${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start server', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled promise rejection', reason);
});
