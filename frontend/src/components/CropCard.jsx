const cropNames = {
  'Finger Millet': ['ರಾಗಿ', 'Ragi'],
  'Red Gram': ['ತೊಗರಿ', 'Togari'],
  'Black Gram': ['ಉದ್ದಿನಕಾಳು', 'Uddina kaalu'],
  Sunflower: ['ಸೂರ್ಯಕಾಂತಿ', 'Suryakanti'],
  Cotton: ['ಹತ್ತಿ', 'Hatti'],
  Sugarcane: ['ಕಬ್ಬು', 'Kabbu'],
  Onion: ['ಈರುಳ್ಳಿ', 'Eerulli'],
  Amaranth: ['ಹರಿವೆ ಸೊಪ್ಪು', 'Harive soppu'],
  Basale: ['ಬಸಳೆ ಸೊಪ್ಪು', 'Basale soppu'],
  Jowar: ['ಜೋಳ', 'Jola'],
  Bajra: ['ಸಜ್ಜೆ', 'Sajje'],
  Tur: ['ತೊಗರಿ', 'Togari'],
  Groundnut: ['ಕಡಲೆಕಾಯಿ', 'Kadale kayi'],
  Ragi: ['ರಾಗಿ', 'Ragi'],
  Maize: ['ಮೆಕ್ಕೆಜೋಳ', 'Mekke jola'],
  Soybean: ['ಸೋಯಾಬೀನ್', 'Soyabeen'],
  Rice: ['ಭತ್ತ', 'Bhatta'],
  Chickpea: ['ಕಡಲೆ', 'Kadale'],
  Safflower: ['ಕುಸುಬೆ', 'Kusube'],
  Wheat: ['ಗೋಧಿ', 'Godhi'],
  'Green Gram': ['ಹೆಸರುಕಾಳು', 'Hesaru kaalu'],
  Cucumber: ['ಸೌತೆಕಾಯಿ', 'Sautekayi'],
  'Mangalore Cucumber': ['ಮಂಗಳೂರು ಸೌತೆಕಾಯಿ', 'Mangaluru sautekayi'],
  'Ash Gourd': ['ಬೂದು ಕುಂಬಳಕಾಯಿ', 'Boodu kumbalakayi'],
  Pumpkin: ['ಕುಂಬಳಕಾಯಿ', 'Kumbalakayi'],
  Okra: ['ಬೆಂಡೆಕಾಯಿ', 'Bendekayi'],
  'Ridge Gourd': ['ಹೀರೆಕಾಯಿ', 'Hirekayi'],
  Chilli: ['ಮೆಣಸಿನಕಾಯಿ', 'Menasinakayi'],
  Tomato: ['ಟೊಮೇಟೊ', 'Tomato'],
  Coconut: ['ತೆಂಗಿನಕಾಯಿ', 'Tenginakayi'],
  Arecanut: ['ಅಡಿಕೆ', 'Adike'],
  Coffee: ['ಕಾಫಿ', 'Kaapi'],
  Pepper: ['ಕಾಳುಮೆಣಸು', 'Kaalu menasu'],
  Carrot: ['ಕ್ಯಾರೆಟ್', 'Carrot'],
  'Green Beans': ['ಬೀನ್ಸ್', 'Beans'],
  Cauliflower: ['ಹೂಕೋಸು', 'Hookosu'],
  'Knol Khol': ['ನವಿಲುಕೋಸು', 'Navilukosu'],
  Peas: ['ಬಟಾಣಿ', 'Batani'],
  Radish: ['ಮೂಲಂಗಿ', 'Moolangi'],
  Beetroot: ['ಬೀಟ್‌ರೂಟ್', 'Beetroot'],
  'Bottle Gourd': ['ಸೋರೆಕಾಯಿ', 'Sorekayi'],
  'Snake Gourd': ['ಪಡವಲಕಾಯಿ', 'Padavalakayi'],
};

export default function CropCard({ crop }) {
  const [kannada, pronunciation] = cropNames[crop.crop] ?? [];
  const displayName = crop.crop === 'Knol Khol' ? 'Kohlrabi (Knol Khol)' : crop.crop;
  return <article className="crop-card" aria-label={crop.crop + ' suggestion'}>
    <div className="crop-body">
      <div className="crop-header"><h4>{displayName}</h4></div>
      {kannada && <p className="crop-local-name"><span>Kannada name:</span> <strong lang="kn">{kannada}</strong> <span>({pronunciation})</span></p>}
      <p>{crop.district} · {crop.zone}</p>
      <p>{crop.guidanceScope} crop guidance · <a href={crop.agroClimaticZoneSource} target="_blank" rel="noreferrer">View Karnataka zone source</a></p>
      <p>Season: {crop.season} · Irrigation: {crop.irrigation}</p>
      {crop.soilPHStatus && crop.soilPHStatus !== 'not_assessed' && <p>Soil pH {crop.soilPHStatus === 'within_reference_range' ? 'is within' : 'is outside'} the published general range ({crop.pHRange?.join('–')}). {crop.pHSource && <a href={crop.pHSource} target="_blank" rel="noreferrer">View pH source</a>}</p>}
      {crop.recommendation && <p>{crop.recommendation}</p>}
      {crop.irrigationNote && <p>{crop.irrigationNote}</p>}
      {crop.fertilizerDose && <p><strong>Published fertilizer guidance:</strong> {crop.fertilizerDose}</p>}
      {crop.source && <a className="link-btn" href={crop.source.url} target="_blank" rel="noreferrer">{crop.source.publisher} · {crop.source.year} · pp. {crop.source.pages.join(', ')}</a>}
    </div>
  </article>;
}
