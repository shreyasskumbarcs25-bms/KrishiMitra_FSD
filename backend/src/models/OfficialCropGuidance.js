import mongoose from 'mongoose';

const officialCropGuidanceSchema = new mongoose.Schema({
  sourceKey: { type: String, required: true },
  sourceTitle: { type: String, required: true },
  sourceUrl: { type: String, required: true },
  publisher: { type: String, required: true },
  sourceYear: { type: Number, required: true },
  sourcePages: { type: [Number], default: [] },
  state: { type: String, default: 'Karnataka', required: true },
  districts: { type: [String], default: [] }, // empty means the advisory is statewide
  crop: { type: String, required: true },
  pHRange: { type: [Number], default: [] },
  pHSourceTitle: { type: String, default: '' },
  pHSourceUrl: { type: String, default: '' },
  months: { type: [String], default: [] },
  seasons: { type: [String], default: [] },
  irrigation: { type: [String], default: [] },
  irrigationNote: { type: String, default: '' },
  fertilizerDose: { type: String, default: '' },
  recommendation: { type: String, default: '' },
  active: { type: Boolean, default: true },
}, { timestamps: true, versionKey: false });

officialCropGuidanceSchema.index({ sourceKey: 1, crop: 1 }, { unique: true });

export default mongoose.model('OfficialCropGuidance', officialCropGuidanceSchema);
