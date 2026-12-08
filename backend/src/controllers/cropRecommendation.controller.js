import { getCropRecommendations, getNutrientStatus } from './cropRecommendation.service.js';
import CropRecommendationHistory from '../models/CropRecommendationHistory.js';
import OfficialCropGuidance from '../models/OfficialCropGuidance.js';
import { SOIL_NPK_GUIDANCE_SOURCE } from './officialCropGuidance.js';
import { isDatabaseConnected } from '../config/database.js';

const seasonValues = new Set(['monsoon', 'winter', 'summer', 'kharif', 'rabi']);
const irrigationValues = new Set(['available', 'limited', 'none', 'unavailable']);
const optionalSoilFields = ['nitrogen', 'phosphorus', 'potassium', 'ph'];

const clientIdPattern = /^[0-9a-f-]{36}$/i;

export const validateCropRecommendation = async (req, res) => {
  const { nitrogen, phosphorus, potassium, ph, location, season, irrigation } = req.body ?? {};
  if (![location, season, irrigation].every((value) => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ success: false, message: 'District, season, and irrigation availability are required.' });
  }
  if (!seasonValues.has(season.trim().toLowerCase())) {
    return res.status(400).json({ success: false, message: 'Season must be Monsoon, Winter, or Summer.' });
  }
  if (!irrigationValues.has(irrigation.trim().toLowerCase())) {
    return res.status(400).json({ success: false, message: 'Irrigation must be Available, Limited, or None.' });
  }

  const values = { nitrogen, phosphorus, potassium, ph };
  for (const field of optionalSoilFields) {
    const value = values[field];
    if (value === undefined || value === null || value === '') continue;
    const number = Number(value);
    if (!Number.isFinite(number) || number < 0 || (field === 'ph' && number > 14)) {
      return res.status(400).json({ success: false, message: field === 'ph' ? 'pH must be a number from 0 to 14.' : field + ' must be a non-negative number.' });
    }
    values[field] = number;
  }

  const hasNpk = ['nitrogen', 'phosphorus', 'potassium'].some((field) => values[field] != null);
  const hasPh = values.ph != null;
  const clientId = req.get('X-Client-Id');
  if (!clientIdPattern.test(clientId ?? '')) {
    return res.status(400).json({ success: false, message: 'This browser session is missing its history ID. Refresh the page and try again.' });
  }
  const soilNutrientStatus = getNutrientStatus(values);
  let guidanceRecords;
  try {
    guidanceRecords = await OfficialCropGuidance.find({ active: true }).lean();
  } catch (error) {
    console.error(`Could not load official crop guidance: ${error.message}`);
    return res.status(503).json({ success: false, message: 'Could not load the official crop guidance database.' });
  }
  if (!guidanceRecords.length) {
    return res.status(503).json({ success: false, message: 'The official crop guidance database is empty. Run the one-time crop guidance seed command in backend.' });
  }
  const recommendedCrops = getCropRecommendations({ location, season, irrigation, ph: values.ph, guidanceRecords });
  const assessmentNotes = [];
  if (hasPh) assessmentNotes.push('pH filters to crops with a published general TNAU pH range that includes this value. The reference is not Karnataka-specific field validation; crops without a published range or outside its range are omitted.');
  if (hasNpk) assessmentNotes.push('NPK readings are recorded and shown using broad Government of India soil classes only if the report uses the standard lab methods. Fertilizer doses shown for crops are application rates, not soil-test limits, so NPK does not filter or rank crops.');
  if (!hasPh && !hasNpk) assessmentNotes.push('Suggestions come from the 2025 ICAR Karnataka advisory. Entries marked Karnataka-wide are not district-specific field recommendations; only entries naming a district are district-scoped. Agro-climatic zones are shown from Karnataka LRI, and districts may span several zones.');
  if (hasPh && !hasNpk) assessmentNotes.push('Suggestions come from the 2025 ICAR Karnataka advisory; pH ranges are general TNAU references, not Karnataka-specific field validation. Karnataka-wide entries are not district-specific.');
  if (hasNpk && !hasPh) assessmentNotes.push('Suggestions come from the 2025 ICAR Karnataka advisory. Karnataka-wide entries are not district-specific. NPK fertilizer rates are not compared to soil-test values.');
  const responseData = {
    nitrogen: values.nitrogen ?? null,
    phosphorus: values.phosphorus ?? null,
    potassium: values.potassium ?? null,
    ph: values.ph ?? null,
    soilNutrientStatus,
    soilNutrientStatusSource: hasNpk ? { title: SOIL_NPK_GUIDANCE_SOURCE.title, publisher: SOIL_NPK_GUIDANCE_SOURCE.publisher, url: SOIL_NPK_GUIDANCE_SOURCE.url } : null,
    location: location.trim(), season: season.trim(), irrigation: irrigation.trim(),
    recommendedCrops,
    assessmentNote: assessmentNotes.join(' '),
  };

  if (!isDatabaseConnected()) {
    return res.status(503).json({ success: false, message: 'MongoDB is not connected, so this recommendation was not saved. Complete the MongoDB setup in backend/.env and try again.' });
  }

  try {
    const historyRecord = await CropRecommendationHistory.create({
      clientId,
      request: {
        location: responseData.location,
        season: responseData.season,
        irrigation: responseData.irrigation,
        nitrogen: responseData.nitrogen,
        phosphorus: responseData.phosphorus,
        potassium: responseData.potassium,
        ph: responseData.ph,
      },
      result: {
        soilNutrientStatus: responseData.soilNutrientStatus,
        soilNutrientStatusSource: responseData.soilNutrientStatusSource,
        recommendedCrops: responseData.recommendedCrops,
        assessmentNote: responseData.assessmentNote,
      },
    });
    responseData.historyId = historyRecord.id;
    responseData.createdAt = historyRecord.createdAt;
  } catch (error) {
    console.error(`Could not save crop recommendation: ${error.message}`);
    return res.status(503).json({ success: false, message: 'The recommendation could not be saved to MongoDB. Check the connection and try again.' });
  }

  return res.status(200).json({
    success: true,
    message: recommendedCrops.length ? 'Crop suggestions generated.' : 'No matching district, season, and irrigation rules were found.',
    data: responseData,
  });
};

export const getCropRecommendationHistory = async (req, res) => {
  const clientId = req.get('X-Client-Id');
  if (!clientIdPattern.test(clientId ?? '')) {
    return res.status(400).json({ success: false, message: 'A valid browser history ID is required.' });
  }
  if (!isDatabaseConnected()) {
    return res.status(503).json({ success: false, message: 'MongoDB is not connected. Configure backend/.env to load saved history.' });
  }
  try {
    const records = await CropRecommendationHistory.find({ clientId })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();
    return res.json({ success: true, data: { records } });
  } catch (error) {
    console.error(`Could not load crop recommendation history: ${error.message}`);
    return res.status(503).json({ success: false, message: 'Could not load saved recommendations. Check the MongoDB connection and try again.' });
  }
};
