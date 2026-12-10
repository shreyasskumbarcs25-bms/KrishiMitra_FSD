import { useState } from 'react';
import CropForm from '../components/CropForm';
import CropCard from '../components/CropCard';

export default function CropRecommendation() {
  const [result, setResult] = useState(null);
  return (
    <main className="page crop-page" aria-label="Crop Recommendation">
      <h1>Smart Crop Recommendation</h1>
      <div className="two-col">
        <CropForm onResult={setResult} />
        <aside className="side-info" aria-label="Tips">
          <h3>About these suggestions</h3>
          <p>All 31 districts show their Karnataka agro-climatic zones from the state LRI portal. Districts can span multiple zones. Crop candidates come from a 2025 ICAR Karnataka advisory: most are statewide, while only entries naming districts are district-specific.</p>
          <p>Optional pH filters only crops with a published general TNAU range. NPK shows broad soil classes when the standard lab methods were used; fertilizer doses are not soil-test limits and do not filter crops.</p>
        </aside>
      </div>
      {result && <section className="recommendation-results" aria-label="Recommendation results" aria-live="polite">
        <h2>Suggested Crops</h2>
        {result.ph != null && <p><strong>Filtered using soil pH:</strong> {result.ph}</p>}
        <p>{result.assessmentNote}</p>
        {result.soilNutrientStatus && Object.values(result.soilNutrientStatus).some(Boolean) && <p className="soil-nutrient-status"><strong>General soil nutrient class (kg/ha):</strong> {[
          ['Nitrogen', result.soilNutrientStatus.nitrogen],
          ['Phosphorus', result.soilNutrientStatus.phosphorus],
          ['Potassium', result.soilNutrientStatus.potassium],
        ].filter(([, status]) => status).map(([name, status]) => `${name}: ${status}`).join(' · ')} {result.soilNutrientStatusSource && <a href={result.soilNutrientStatusSource.url} target="_blank" rel="noreferrer">Government method source</a>}</p>}
        {result.recommendedCrops.length ? <div className="crop-cards">
          {result.recommendedCrops.map((crop, index) => <CropCard key={crop.crop + '-' + crop.zone + '-' + index} crop={crop} />)}
        </div> : <p>No crop matches were found in the official dataset for this district, season, irrigation, and optional pH combination. The dataset does not yet cover every combination.</p>}
      </section>}
    </main>
  );
}
