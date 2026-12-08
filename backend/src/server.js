import app from './app.js';
import { PORT, NODE_ENV } from './config/env.js';
import { connectToDatabase } from './config/database.js';

const startServer = async () => {
  await connectToDatabase();
  app.listen(PORT, () => {
    console.log(`KrishiMitra backend running on port ${PORT} in ${NODE_ENV} mode`);
  });
};

startServer();
