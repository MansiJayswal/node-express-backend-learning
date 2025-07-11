import mongoose from 'mongoose';
import { envConfig } from './env';

export const mongoInit = async () => {
  try {
    const conn = await mongoose.connect(envConfig.MONGO_URI!);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  }
};
