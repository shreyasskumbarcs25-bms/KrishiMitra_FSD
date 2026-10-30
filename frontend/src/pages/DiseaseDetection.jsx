import DiseaseUpload from '../components/DiseaseUpload';
import RecentActivity from '../components/RecentActivity';

export default function DiseaseDetection() {
  return (
    <main className="page disease-page" aria-label="Disease Detection">
      <h1>Crop Disease Detection</h1>
      <div className="two-col">
        <DiseaseUpload />
        <RecentActivity />
      </div>
      <section className="info-box" aria-label="How it works">
        <h3>How It Works</h3>
        <p>1. Upload a clear image of the affected leaf.</p>
        <p>2. Click Analyze to see a demonstration prediction.</p>
        <p>3. Real AI predictions will be available once the model is integrated.</p>
      </section>
    </main>
  );
}
