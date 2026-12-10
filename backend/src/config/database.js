import mongoose from 'mongoose';
import { MONGODB_URI } from './env.js';

export const isDatabaseConnected = () => mongoose.connection.readyState === 1;

export const connectToDatabase = async () => {
  if (!MONGODB_URI) {
    console.warn('MongoDB is not configured. Set MONGODB_URI in backend/.env to save recommendation history.');
    return false;
  }

  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
    console.log('MongoDB connected');
    return true;
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    return false;
  }
};
