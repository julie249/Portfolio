import { connectDB, disconnectDB } from '../config/db.js';
import { seedDatabase } from './seedData.js';

async function runSeed() {
  try {
    await connectDB();
    const forceReset = process.argv.includes('--reset');
    await seedDatabase({ forceReset });
    await disconnectDB();
    process.exit(0);
  } catch (error) {
    console.error('[Seed] Failed:', error);
    process.exit(1);
  }
}

runSeed();
