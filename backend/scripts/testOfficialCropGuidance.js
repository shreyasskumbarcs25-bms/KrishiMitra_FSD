import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import http from 'node:http';
import mongoose from 'mongoose';
import { MONGODB_URI } from '../src/config/env.js';
import OfficialCropGuidance from '../src/models/OfficialCropGuidance.js';
import CropRecommendationHistory from '../src/models/CropRecommendationHistory.js';
import karnatakaZones from '../src/controllers/karnatakaZones.js';
import { getCropRecommendations } from '../src/controllers/cropRecommendation.service.js';

assert.ok(MONGODB_URI, 'MONGODB_URI must be configured.');
await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
const clientId = randomUUID();
let apiRecordsCreated = false;

try {
  const records = await OfficialCropGuidance.find({ active: true }).lean();
  assert.equal(records.length, 13, 'Expected the 13 source-backed ICAR records to be present.');

  let combinations = 0;
  for (const location of Object.keys(karnatakaZones)) {
    for (const season of ['Monsoon', 'Winter', 'Summer']) {
      for (const irrigation of ['available', 'limited', 'none']) {
        const base = getCropRecommendations({ location, season, irrigation, guidanceRecords: records });
        assert.ok(base.every((item) => item.zone && item.agroClimaticZoneSource.includes('karnataka.gov.in')));
        assert.ok(base.every((item) => ['District-specific', 'Karnataka-wide'].includes(item.guidanceScope)));
        const withN = getCropRecommendations({ location, season, irrigation, nitrogen: 200, guidanceRecords: records });
        const withFullNpk = getCropRecommendations({ location, season, irrigation, nitrogen: 200, phosphorus: 15, potassium: 150, guidanceRecords: records });
        const withPH = getCropRecommendations({ location, season, irrigation, ph: 6.5, guidanceRecords: records });
        assert.deepEqual(withN.map((item) => item.crop), base.map((item) => item.crop));
        assert.deepEqual(withFullNpk.map((item) => item.crop), base.map((item) => item.crop));
        assert.ok(withPH.every((item) => item.pHRange && 6.5 >= item.pHRange[0] && 6.5 <= item.pHRange[1]));
        assert.ok(base.every((item) => item.source?.url?.includes('icar.gov.in')));
        combinations += 1;
      }
    }
  }

  const mysuruWinter = getCropRecommendations({ location: 'Mysuru', season: 'Winter', irrigation: 'available', guidanceRecords: records });
  assert.ok(mysuruWinter.some((item) => item.crop === 'Tomato'));
  assert.ok(!mysuruWinter.some((item) => item.crop === 'Onion'), 'District-scoped onion guidance must not leak to Mysuru.');
  assert.ok(getCropRecommendations({ location: 'Gadag', season: 'Winter', irrigation: 'available', guidanceRecords: records }).some((item) => item.crop === 'Onion'));
  const noWaterWinter = getCropRecommendations({ location: 'Mysuru', season: 'Winter', irrigation: 'none', guidanceRecords: records });
  assert.ok(noWaterWinter.some((item) => item.crop === 'Maize'), 'The ICAR dryland maize case should remain available without irrigation.');
  assert.ok(!noWaterWinter.some((item) => item.crop === 'Tomato'), 'Tomato guidance requiring regular irrigation must be excluded without irrigation.');

  const request = async (soilValues = {}) => {
    const body = await new Promise((resolve, reject) => {
      const payload = JSON.stringify({ location: 'Mysuru', season: 'Winter', irrigation: 'available', ...soilValues });
      const req = http.request({ hostname: '127.0.0.1', port: 5000, path: '/api/crop-recommendation', method: 'POST', headers: { 'content-type': 'application/json', 'content-length': Buffer.byteLength(payload), 'X-Client-Id': clientId } }, (res) => {
        let data = '';
        res.setEncoding('utf8');
        res.on('data', (chunk) => { data += chunk; });
        res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(data) }));
      });
      req.on('error', reject);
      req.end(payload);
    });
    assert.equal(body.status, 200, body.body.message || 'Recommendation API request failed.');
    assert.equal(body.body.success, true);
    apiRecordsCreated = true;
    return body.body.data;
  };

  const noOptionals = await request();
  const partialN = await request({ nitrogen: 200 });
  const phosphorusOnly = await request({ phosphorus: 15 });
  const potassiumOnly = await request({ potassium: 150 });
  const fullNpk = await request({ nitrogen: 200, phosphorus: 15, potassium: 150 });
  const phOnly = await request({ ph: 6.8 });
  const allOptionals = await request({ nitrogen: 200, phosphorus: 15, potassium: 150, ph: 6.8 });
  const names = (value) => value.recommendedCrops.map((item) => item.crop);
  for (const result of [partialN, phosphorusOnly, potassiumOnly, fullNpk]) {
    assert.deepEqual(names(result), names(noOptionals), 'NPK soil readings must not be misused as fertilizer-dose thresholds.');
  }
  assert.ok(names(phOnly).length < names(noOptionals).length, 'A supplied pH must narrow to crops with a matching published pH reference.');
  assert.deepEqual(names(allOptionals), names(phOnly), 'Adding NPK alongside pH must not broaden or change the pH-supported crop set.');

  console.log(`PASS: ${combinations} district × season × irrigation cases checked with no optional readings, N-only, full NPK, and pH (1,116 rule evaluations).`);
  console.log('PASS: API tested with no soil values, each single N/P/K value, full NPK, pH, and all values together.');
  console.log('PASS: All listed districts resolved to government agro-climatic zone references; crop scope, district restrictions, and irrigation constraints checked.');
} finally {
  if (apiRecordsCreated) await CropRecommendationHistory.deleteMany({ clientId });
  await mongoose.disconnect();
}
