import express from 'express';
import multer from 'multer';
import { analyzeImage } from '../controllers/disease.controller.js';

const router = express.Router();

// Set up multer to store files in memory (good for sending to AI APIs later)
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// 'image' is the key we used in FormData on the frontend
router.post('/analyze', upload.single('image'), analyzeImage);

export default router;