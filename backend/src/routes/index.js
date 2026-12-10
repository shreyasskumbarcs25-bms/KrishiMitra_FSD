import { Router } from 'express';
import { healthCheck } from '../controllers/health.controller.js';
import cropRecommendationRouter from './cropRecommendation.routes.js';
import { upload, detectDisease, getDiseaseInfo, checkMLHealth } from '../controllers/disease.controller.js';

const router = Router();

router.get('/health', healthCheck);
router.use('/crop-recommendation', cropRecommendationRouter);
router.get('/disease/health', checkMLHealth);
router.get('/disease/classes', getDiseaseInfo);
router.post('/disease/detect', upload.single('image'), detectDisease);

export default router;