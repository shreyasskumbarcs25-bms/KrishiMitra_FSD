// Transcribed from ICAR's 2025 Karnataka Kharif Agro-Advisory.
// It is a state-level reference, not a district soil or field survey.
export const OFFICIAL_GUIDANCE_SOURCE = {
  key: 'icar-karnataka-kharif-2025',
  title: 'ICAR Kharif Agro-Advisories for Farmers 2025 — Karnataka section',
  url: 'https://icar.gov.in/sites/default/files/Circulars/ICAR%20En-Kharif%20Agro-Advisories%20for%20Farmers%202025.pdf',
  publisher: 'Indian Council of Agricultural Research (ICAR), Government of India',
  year: 2025,
};

export const OFFICIAL_PH_RANGES = {
  Tomato: {
    range: [6.5, 7.5],
    sourceTitle: 'TNAU Agritech: Tomato soil guidance',
    sourceUrl: 'https://agritech.tnau.ac.in/horticulture/horti_vegetables_tomato_Soil.html',
  },
  Chilli: {
    range: [6.0, 7.0],
    sourceTitle: 'TNAU Checklist of Commercial Varieties of Vegetables',
    sourceUrl: 'https://www.agritech.tnau.ac.in/horticulture/pdf/tech_bulletin/national/Checklist-of-Commercial-Varieties-of-Vegetables.pdf#page=144',
  },
};

export const PH_GUIDANCE_SOURCE = {
  key: 'tnau-vegetable-soil-pH',
  title: 'Tamil Nadu Agricultural University Agritech: Vegetable crop soil guidance',
  url: 'https://agritech.tnau.ac.in/horticulture/horti_Vegetables.html',
  publisher: 'Tamil Nadu Agricultural University (TNAU)',
};

export const SOIL_NPK_GUIDANCE_SOURCE = {
  key: 'goi-soil-testing-methods-manual',
  title: 'Soil Testing in India: Methods Manual',
  url: 'https://agriculture.uk.gov.in/files/Soil_Testing_Method_by_Govt_of_India.pdf',
  publisher: 'Government of India, Department of Agriculture & Cooperation',
};

// The fertilizer rates below are the source's recommended fertilizer doses,
// not soil-test suitability limits. Never compare them directly with a farmer's
// soil NPK readings.
export const OFFICIAL_CROP_GUIDANCE = [
  { crop: 'Rice', months: ['June', 'July', 'August'], seasons: ['kharif'], irrigation: ['available', 'unavailable'], irrigationNote: 'Rainfed varieties MO-4 and Tunga are mentioned; other varieties need water at critical stages.', recommendation: 'Rainfed and irrigated types are described; choose variety and water plan with local KVK.', sourcePages: [110] },
  { crop: 'Finger Millet', months: ['June', 'July'], seasons: ['kharif'], irrigation: ['limited', 'unavailable'], irrigationNote: 'The advisory describes this crop as rainfed.', fertilizerDose: '100:50:50 kg N:P:K per hectare', recommendation: 'Rainfed Karnataka advisory; local soil test should guide fertilizer.', sourcePages: [111] },
  { crop: 'Maize', months: ['May', 'June', 'July', 'September', 'October'], seasons: ['kharif', 'rabi'], irrigation: ['available', 'limited', 'unavailable'], irrigationNote: 'Separate irrigated and dryland doses are given; water scheduling depends on soil type.', fertilizerDose: 'Irrigated 150:65:65; dryland 100:50:25 kg N:P:K per hectare', recommendation: 'Kharif and rabi are described in the Karnataka section.', sourcePages: [111] },
  { crop: 'Sunflower', months: ['June', 'July', 'September', 'October', 'December', 'January'], seasons: ['kharif', 'rabi', 'summer'], irrigation: ['available', 'limited', 'unavailable'], irrigationNote: 'Separate irrigated and rainfed guidance is given.', fertilizerDose: 'Irrigated 36:36:25; rainfed 15:20:15 kg N:P:K per hectare', recommendation: 'Sowing windows listed are June–July, September–October, and December–January.', sourcePages: [112] },
  { crop: 'Groundnut', months: ['October', 'November', 'December', 'January', 'February', 'March'], seasons: ['rabi', 'summer'], irrigation: ['available', 'limited'], irrigationNote: 'Supplemental irrigation is described as crucial at flowering and pod development.', fertilizerDose: '18 kg N, 46 kg P₂O₅, 25 kg K₂O per hectare', recommendation: 'The advisory specifies rabi/summer; do not use where no irrigation is available.', sourcePages: [112] },
  { crop: 'Red Gram', months: ['June', 'July'], seasons: ['kharif'], irrigation: ['available'], irrigationNote: 'The advisory does not specify a rainfed or no-irrigation regime for this entry.', fertilizerDose: 'Soil-dependent: 25:50:75 or 25:50:125 in red soils; 25:50:0 in black soils (kg N:P:K/ha)', recommendation: 'Kharif Karnataka advisory.', sourcePages: [113] },
  { crop: 'Green Gram', months: ['June', 'July'], seasons: ['kharif'], irrigation: ['available'], irrigationNote: 'The advisory does not specify a rainfed or no-irrigation regime for this entry.', fertilizerDose: '12.5:25:20 or 25:50:0 kg N:P:K per hectare', recommendation: 'Kharif Karnataka advisory.', sourcePages: [113] },
  { crop: 'Black Gram', months: ['June'], seasons: ['kharif'], irrigation: ['available'], irrigationNote: 'The advisory does not specify a rainfed or no-irrigation regime for this entry.', fertilizerDose: '25:50:0 kg N:P:K per hectare', recommendation: 'Kharif Karnataka advisory.', sourcePages: [113] },
  { crop: 'Cotton', months: ['June'], seasons: ['kharif'], irrigation: ['limited', 'unavailable'], irrigationNote: 'The advisory describes it as rainfed.', fertilizerDose: '60:30:30 kg N:P:K per hectare', recommendation: 'Rainfed entry in the Karnataka section.', sourcePages: [114] },
  { crop: 'Sugarcane', months: ['June', 'July', 'October', 'November'], seasons: ['kharif', 'rabi'], irrigation: ['available'], irrigationNote: 'A stage-based irrigation schedule is provided.', fertilizerDose: '250:75:187.5 kg N:P:K per hectare', recommendation: 'The cited varieties are described for Belagavi; this record is district-scoped.', districts: ['Belagavi'], sourcePages: [114] },
  { crop: 'Onion', months: ['June', 'July', 'September', 'October', 'January', 'February'], seasons: ['kharif', 'rabi', 'summer'], irrigation: ['available', 'limited', 'unavailable'], irrigationNote: 'Gadag is described as mostly rainfed, with supplemental irrigation during dry spells; the advisory also gives irrigation scheduling.', fertilizerDose: '125:75:125 kg N:P:K per hectare plus 30 t FYM/ha', recommendation: 'The entry names Belagavi and Gadag; Gadag onion is mostly rainfed.', districts: ['Belagavi', 'Gadag'], sourcePages: [115] },
  { crop: 'Chilli', months: ['May', 'June', 'July', 'August', 'October', 'January', 'February'], seasons: ['kharif', 'rabi', 'summer'], irrigation: ['available', 'limited', 'unavailable'], irrigationNote: 'Both irrigated and rainfed systems are described; rainfed sowing is 1–1.25 kg seed/ha and irrigated 250–400 g/ha.', fertilizerDose: 'Irrigated 150:75:75; rainfed 100:50:50 kg N:P:K per hectare', recommendation: 'Kharif and irrigated sowing windows are stated in the Karnataka section.', sourcePages: [115, 116] },
  { crop: 'Tomato', months: ['June', 'July', 'October', 'November', 'January', 'February'], seasons: ['kharif', 'rabi', 'summer'], irrigation: ['available'], irrigationNote: 'Irrigation every 5–7 days based on soil moisture and weather is advised.', fertilizerDose: 'Varieties 115:100:60; hybrids 250:250:250 kg N:P:K per hectare', recommendation: 'Sowing windows are June–July, October–November, and January–February.', sourcePages: [116, 117] },
];
