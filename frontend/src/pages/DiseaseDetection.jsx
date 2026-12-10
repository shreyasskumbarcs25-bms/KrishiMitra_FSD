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
        <p>1. Upload a clear image of a crop leaf (JPEG, PNG, or WebP, max 10MB).</p>
        <p>2. Click Analyze to send the image to our AI model for disease classification.</p>
        <p>3. View the predicted crop, disease (or healthy status), confidence score, and recommendations.</p>
        <p>4. For low-confidence results or unsupported crops, consult your local Krishi Vigyan Kendra (KVK) for expert diagnosis.</p>
      </section>
      <section className="info-box" aria-label="Supported crops">
        <h3>Supported Crops</h3>
        <p>The current model recognizes diseases for: Apple, Blueberry, Cherry, Corn, Grape, Orange, Peach, Pepper (Bell), Potato, Raspberry, Soybean, Squash, Strawberry, and Tomato.</p>
        <p>Healthy leaf detection is also supported for all listed crops.</p>
      </section>
      <section className="info-box" aria-label="Important disclaimer">
        <h3>Important Disclaimer</h3>
        <p>This AI tool provides automated image classification for educational and preliminary screening purposes only.</p>
        <p>Results are based on a MobileNetV2 model trained on the PlantVillage dataset (controlled backgrounds) and may not generalize well to real-field conditions.</p>
        <p>Always consult your local agricultural extension officer, Krishi Vigyan Kendra (KVK), or state agricultural university for verified diagnosis and treatment advice before applying any chemicals.</p>
      </section>
    </main>
  );
}