import multer from 'multer';
import { randomUUID } from 'crypto';
import path from 'path';
import fs from 'fs/promises';
import { ML_SERVICE_URL } from '../config/env.js';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const UPLOAD_DIR = path.join(process.cwd(), 'uploads', 'temp');

const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    try {
      await fs.mkdir(UPLOAD_DIR, { recursive: true });
      cb(null, UPLOAD_DIR);
    } catch (err) {
      cb(err);
    }
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname) || '.jpg';
    cb(null, `${randomUUID()}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  if (ALLOWED_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`Unsupported file type: ${file.mimetype}. Supported: JPEG, PNG, WebP`), false);
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE }
});

export const detectDisease = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided',
        data: null
      });
    }

    const filePath = req.file.path;
    const fileName = req.file.originalname;

    try {
      const fileBuffer = await fs.readFile(filePath);
      
      const formData = new FormData();
      const blob = new Blob([fileBuffer], { type: req.file.mimetype });
      formData.append('file', blob, fileName);

      const mlResponse = await fetch(`${ML_SERVICE_URL}/predict`, {
        method: 'POST',
        body: formData
      });

      if (!mlResponse.ok) {
        const errorText = await mlResponse.text();
        throw new Error(`ML service error: ${mlResponse.status} - ${errorText}`);
      }

      const mlResult = await mlResponse.json();

      return res.json({
        success: true,
        message: mlResult.message,
        data: mlResult.data
      });
    } finally {
      try {
        await fs.unlink(filePath);
      } catch (cleanupErr) {
        console.warn(`Failed to cleanup temp file ${filePath}:`, cleanupErr.message);
      }
    }
  } catch (err) {
    next(err);
  }
};

export const getDiseaseInfo = async (req, res, next) => {
  try {
    const response = await fetch(`${ML_SERVICE_URL}/classes`);
    if (!response.ok) {
      throw new Error('Failed to fetch disease classes');
    }
    const data = await response.json();
    res.json({
      success: true,
      message: 'Supported disease classes retrieved',
      data
    });
  } catch (err) {
    next(err);
  }
};

export const checkMLHealth = async (req, res, next) => {
  try {
    const response = await fetch(`${ML_SERVICE_URL}/health`);
    if (!response.ok) {
      return res.status(503).json({
        success: false,
        message: 'ML service unavailable',
        data: { ml_service: 'unreachable' }
      });
    }
    const data = await response.json();
    res.json({
      success: true,
      message: 'ML service health check completed',
      data
    });
  } catch (err) {
    res.status(503).json({
      success: false,
      message: 'ML service unreachable',
      data: { error: err.message }
    });
  }
};