import axios from 'axios';

export const analyzeImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded.' });
    }

    console.log('✅ Image received! Sending to Plant.id...');

    const base64Image = req.file.buffer.toString('base64');

    // 1. We ask for BOTH health and identification
const requestData = {
  images: [base64Image],
  health: 'all',
  details: ['description', 'treatment', 'common_names']  // <-- Add this line
};

    const response = await axios.post(
      'https://plant.id/api/v3/health_assessment', 
      requestData,
      {
        headers: {
          'Api-Key': process.env.PLANT_ID_API_KEY,
          'Content-Type': 'application/json',
        },
      }
    );

    const result = response.data.result;

    // --- NEW: Extract Plant Species Name ---
    let plantName = "Unknown Plant";
    if (result.classification && result.classification.suggestions.length > 0) {
      plantName = result.classification.suggestions[0].name;
    }

    // --- Handle Healthy Plants ---
    if (result.is_healthy.binary) {
      return res.status(200).json({
        plantName: plantName, // Send this to frontend
        disease: 'Healthy Plant',
        confidence: (result.is_healthy.probability * 100).toFixed(2) + '%',
        symptoms: 'No obvious diseases detected.',
        steps: 'Continue maintaining good care practices.',
        note: 'Powered by Plant.id AI'
      });
    }

    // --- Handle Diseased Plants ---
    const topDisease = result.disease.suggestions[0];
    
    if (!topDisease) {
        return res.status(200).json({
            plantName: plantName,
            disease: 'Unknown Issue',
            confidence: 'N/A',
            symptoms: 'Unable to identify a specific disease.',
            steps: 'Please consult a local agricultural expert.',
            note: 'Powered by Plant.id AI'
        });
    }

    res.status(200).json({
      plantName: plantName, // Send this to frontend
      disease: topDisease.name,
      confidence: (topDisease.probability * 100).toFixed(2) + '%',
      symptoms: topDisease.details?.description || 'No description available.',
      steps: topDisease.details?.treatment || 'No treatment information available.',
      note: 'Powered by Plant.id AI',
    });

  } catch (error) {
    console.error('Plant.id API Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to analyze image via AI service.' });
  }
};