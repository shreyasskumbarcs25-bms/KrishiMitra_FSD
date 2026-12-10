import karnatakaZones, { KARNATAKA_ACZ_SOURCE } from './karnatakaZones.js';
import { OFFICIAL_GUIDANCE_SOURCE } from './officialCropGuidance.js';

const seasonAliases = { monsoon: 'kharif', kharif: 'kharif', winter: 'rabi', rabi: 'rabi', summer: 'summer' };
const irrigationAliases = { none: 'unavailable', unavailable: 'unavailable', available: 'available', limited: 'limited' };

export const getNutrientStatus = ({ nitrogen, phosphorus, potassium }) => {
  // Indicative national classes only; based on available-N alkaline permanganate,
  // Olsen-P and ammonium-acetate-K tests. Local lab interpretation takes priority.
  const classify = (value, lowBelow, mediumThrough) => {
    if (value == null) return null;
    if (value < lowBelow) return 'low';
    if (value <= mediumThrough) return 'medium';
    return 'high';
  };
  return {
    nitrogen: classify(nitrogen, 280, 560),
    phosphorus: classify(phosphorus, 10, 24.6),
    potassium: classify(potassium, 108, 280),
  };
};

export const getCropRecommendations = ({ location, season, irrigation, ph, guidanceRecords }) => {
  const district = Object.entries(karnatakaZones).find(
    ([name]) => name.toLowerCase() === String(location ?? '').trim().toLowerCase()
  );
  if (!district) return [];
  const seasonKey = seasonAliases[String(season ?? '').trim().toLowerCase()];
  const irrigationKey = irrigationAliases[String(irrigation ?? '').trim().toLowerCase()];
  if (!seasonKey || !irrigationKey) return [];

  const zone = district[1][0];
  let records = guidanceRecords.filter((record) =>
    record.active !== false && record.state === 'Karnataka' &&
    record.seasons.includes(seasonKey) && record.irrigation.includes(irrigationKey) &&
    (!record.districts?.length || record.districts.some((name) => name.toLowerCase() === district[0].toLowerCase()))
  );

  const pHValue = ph == null || ph === '' ? null : Number(ph);
  if (pHValue != null) {
    records = records.filter((record) => {
      return record.pHRange?.length === 2 && pHValue >= record.pHRange[0] && pHValue <= record.pHRange[1];
    });
  }

  return records.map((record) => ({
    crop: record.crop,
    district: district[0],
    zone: district[1].join(', '),
    agroClimaticZoneSource: KARNATAKA_ACZ_SOURCE,
    guidanceScope: record.districts?.length ? 'District-specific' : 'Karnataka-wide',
    season: seasonKey,
    irrigation: irrigationKey,
    soilPHStatus: pHValue == null ? 'not_assessed' : 'within_reference_range',
    pHRange: pHValue == null ? null : record.pHRange?.length === 2 ? record.pHRange : null,
    pHSource: pHValue == null ? null : record.pHSourceUrl || null,
    fertilizerDose: record.fertilizerDose || null,
    irrigationNote: record.irrigationNote || '',
    recommendation: record.recommendation || '',
    source: {
      title: record.sourceTitle || OFFICIAL_GUIDANCE_SOURCE.title,
      publisher: record.publisher || OFFICIAL_GUIDANCE_SOURCE.publisher,
      year: record.sourceYear || OFFICIAL_GUIDANCE_SOURCE.year,
      url: record.sourceUrl || OFFICIAL_GUIDANCE_SOURCE.url,
      pages: record.sourcePages || [],
    },
  }));
};
