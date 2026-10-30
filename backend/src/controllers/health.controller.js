export const healthCheck = (req, res) => {
  res.json({ status: 'healthy', service: 'KrishiMitra AI backend', timestamp: new Date().toISOString() });
};
