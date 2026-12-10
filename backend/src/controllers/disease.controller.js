// backend/src/controllers/disease.controller.js

export const analyzeImage = async (req, res) => {
  try {
    // req.file is where multer puts the image
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded.' });
    }

    console.log('✅ Image received! File size:', req.file.size, 'bytes');
    console.log('File type:', req.file.mimetype);

    // Dummy response
    const dummyResult = {
      disease: 'Tomato Late Blight (Real Image Received!)',
      confidence: '95%',
      symptoms: 'The backend successfully received your actual image file.',
      steps: 'Next step: Connect this controller to an AI model to analyze the image data.',
    };

    res.status(200).json(dummyResult);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
};