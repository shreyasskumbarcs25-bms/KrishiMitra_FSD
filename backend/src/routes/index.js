import { Router } from 'express';
import { healthCheck } from '../controllers/health.controller.js';
import cropRecommendationRouter from './cropRecommendation.routes.js';
import diseaseRoutes from './disease.routes.js'; // <-- ADD THIS LINE

const router = Router();

router.get('/health', healthCheck);
router.use('/crop-recommendation', cropRecommendationRouter);
router.use('/disease', diseaseRoutes); // <-- ADD THIS LINE

export default router;