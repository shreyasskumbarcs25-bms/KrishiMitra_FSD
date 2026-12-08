import { Router } from 'express';
import {
  getCropRecommendationHistory,
  validateCropRecommendation,
} from '../controllers/cropRecommendation.controller.js';

const router = Router();

router.get('/history', getCropRecommendationHistory);
router.post('/', validateCropRecommendation);

export default router;
