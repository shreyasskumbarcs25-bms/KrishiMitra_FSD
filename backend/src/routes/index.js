import { Router } from 'express';
import { healthCheck } from '../controllers/health.controller.js';
import cropRecommendationRouter from './cropRecommendation.routes.js';
const router = Router();

router.get('/health', healthCheck);
router.use('/crop-recommendation', cropRecommendationRouter);
export default router;
