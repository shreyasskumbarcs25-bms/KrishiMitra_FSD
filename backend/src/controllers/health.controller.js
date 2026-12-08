import { isDatabaseConnected } from '../config/database.js';

export const healthCheck = (req, res) => {
  const database = isDatabaseConnected() ? 'connected' : 'disconnected';
  res.status(database === 'connected' ? 200 : 503).json({
    status: database === 'connected' ? 'healthy' : 'degraded',
    service: 'KrishiMitra AI backend',
    database,
    timestamp: new Date().toISOString(),
  });
};
