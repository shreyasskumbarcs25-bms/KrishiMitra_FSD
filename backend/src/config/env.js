import dotenv from 'dotenv';

dotenv.config();

export const PORT = process.env.PORT || 5000;
export const NODE_ENV = process.env.NODE_ENV || 'development';
export const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';
export const MONGODB_URI = process.env.MONGODB_URI || '';
export const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8001';