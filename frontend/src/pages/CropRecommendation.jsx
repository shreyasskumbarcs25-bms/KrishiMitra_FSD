import { useState } from 'react';
import CropForm from '../components/CropForm';
import CropCard from '../components/CropCard';

export default function CropRecommendation() {
  const [results, setResults] = useState(null);

  return (
    <main className="page crop-page" aria-label="Crop Recommendation">
      <h1>Smart Crop Recommendation</h1>
      <div className="two-col">
        <CropForm onResult={setResults} />
        <aside className="side-info" aria-label="Tips">
          <h3>Tips for Best Results</h3>
          <ul>
            <li>Measure soil parameters after watering.</li>
            <li>Test pH in the morning for consistent readings.</li>
            <li>Note recent rain or irrigation before testing.</li>
          </ul>
        </aside>
      </div>
      {results && (
        <section className="recommendation-results" aria-label="Recommendation results">
          <h2>Suggested Crops</h2>
          <p className="demo-note">These are demonstration recommendations only.</p>
          <div className="crop-cards">
            {results.map((r, i) => (
              <CropCard key={i} crop={r.crop} score={r.score} reason={r.reason} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
