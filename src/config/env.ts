import dotenv from 'dotenv';

dotenv.config();

const env = {
  port: parseInt(process.env.PORT ?? '3004', 10),
  mongoUri: process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/bookshelf-pro',
  corsOrigin: process.env.CORS_ORIGIN ?? '*',
};

export default env;
