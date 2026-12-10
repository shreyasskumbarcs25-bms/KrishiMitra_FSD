import mongoose from 'mongoose';
import { MONGODB_URI } from '../src/config/env.js';
import OfficialCropGuidance from '../src/models/OfficialCropGuidance.js';
import { OFFICIAL_CROP_GUIDANCE, OFFICIAL_GUIDANCE_SOURCE, OFFICIAL_PH_RANGES } from '../src/controllers/officialCropGuidance.js';

if (!MONGODB_URI) {
  console.error('MONGODB_URI is missing from backend/.env.');
  process.exitCode = 1;
} else {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
    const operations = OFFICIAL_CROP_GUIDANCE.map((row) => ({
      updateOne: {
        filter: { sourceKey: OFFICIAL_GUIDANCE_SOURCE.key, crop: row.crop },
        update: { $set: {
          sourceKey: OFFICIAL_GUIDANCE_SOURCE.key,
          sourceTitle: OFFICIAL_GUIDANCE_SOURCE.title,
          sourceUrl: OFFICIAL_GUIDANCE_SOURCE.url,
          publisher: OFFICIAL_GUIDANCE_SOURCE.publisher,
          sourceYear: OFFICIAL_GUIDANCE_SOURCE.year,
          state: 'Karnataka',
          districts: row.districts ?? [],
          crop: row.crop,
          pHRange: OFFICIAL_PH_RANGES[row.crop]?.range ?? [],
          pHSourceTitle: OFFICIAL_PH_RANGES[row.crop]?.sourceTitle ?? '',
          pHSourceUrl: OFFICIAL_PH_RANGES[row.crop]?.sourceUrl ?? '',
          months: row.months,
          seasons: row.seasons,
          irrigation: row.irrigation,
          irrigationNote: row.irrigationNote,
          fertilizerDose: row.fertilizerDose ?? '',
          recommendation: row.recommendation,
          sourcePages: row.sourcePages,
          active: true,
        } },
        upsert: true,
      },
    }));
    const result = await OfficialCropGuidance.bulkWrite(operations, { ordered: true });
    console.log(`Official crop guidance saved: ${OFFICIAL_CROP_GUIDANCE.length} records (${result.upsertedCount} new, ${result.modifiedCount} updated).`);
  } catch (error) {
    console.error(`Could not seed official crop guidance: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
