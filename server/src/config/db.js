import mongoose from 'mongoose';
import { env } from './env.js';

let memoryServer = null;

/**
 * Connects to MongoDB Atlas / local MongoDB if MONGODB_URI is provided.
 * In development, if MONGODB_URI is empty, spins up an in-memory MongoDB instance
 * so the full-stack app runs out of the box with a single `npm run dev` command.
 */
export async function connectDB() {
  if (env.mongodbUri) {
    await mongoose.connect(env.mongodbUri);
    console.log(`[DB] Connected to MongoDB: ${mongoose.connection.host}`);
    return { isMemory: false };
  }

  if (env.nodeEnv === 'production') {
    throw new Error('MONGODB_URI must be set in production');
  }

  const { MongoMemoryServer } = await import('mongodb-memory-server');
  memoryServer = await MongoMemoryServer.create();
  const uri = memoryServer.getUri();
  await mongoose.connect(uri);
  console.log('[DB] Connected to in-memory MongoDB (development fallback)');
  return { isMemory: true };
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
