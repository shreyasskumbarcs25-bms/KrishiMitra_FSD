import mongoose from 'mongoose';

const cropRecommendationHistorySchema = new mongoose.Schema({
  // The frontend creates one random ID per browser. This separates demo
  // histories, but it is not account authentication.
  clientId: { type: String, required: true, match: /^[0-9a-f-]{36}$/i },
  request: {
    location: { type: String, required: true },
    season: { type: String, required: true },
    irrigation: { type: String, required: true },
    nitrogen: { type: Number, default: null },
    phosphorus: { type: Number, default: null },
    potassium: { type: Number, default: null },
    ph: { type: Number, default: null },
  },
  result: {
    soilNutrientStatus: { type: mongoose.Schema.Types.Mixed, default: null },
    soilNutrientStatusSource: { type: mongoose.Schema.Types.Mixed, default: null },
    recommendedCrops: { type: [mongoose.Schema.Types.Mixed], default: [] },
    assessmentNote: { type: String, default: '' },
  },
}, { timestamps: true, versionKey: false });

cropRecommendationHistorySchema.index({ clientId: 1, createdAt: -1 });

export default mongoose.model('CropRecommendationHistory', cropRecommendationHistorySchema);
