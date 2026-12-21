import dotenv from 'dotenv';

dotenv.config();

const config = {
  PORT: process.env.PORT || 3000,
  DB_ADDRESS: process.env.DB_ADDRESS
    || 'mongodb://127.0.0.1:27017/weblarek',
  ORIGIN_ALLOW: process.env.ORIGIN_ALLOW || 'http://localhost:5173',
};

export default config;
