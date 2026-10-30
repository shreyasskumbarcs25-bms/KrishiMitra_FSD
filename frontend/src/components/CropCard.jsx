import { Sprout } from 'lucide-react';

const imageMap = {
  Tomato: '/images/tomato.jpg',
  Rice: '/images/rice.jpg',
  Wheat: '/images/wheat.jpg',
};

export default function CropCard({ crop, score, reason }) {
  const imgSrc = imageMap[crop] || '/images/crop-fallback.jpg';
  return (
    <article className="crop-card" aria-label={`${crop} recommendation`}>
      <img
        src={imgSrc}
        alt={`${crop}`}
        loading="lazy"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = '/images/crop-fallback.jpg';
        }}
        style={{ width: '100%', height: '180px', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
      />
      <div className="crop-body">
        <div className="crop-header">
          <h4>{crop}</h4>
          <span className="score">{score}%</span>
        </div>
        <p>{reason}</p>
        <a href="#" className="link-btn" aria-label={`Learn more about ${crop}`}>Details <Sprout size={14} /></a>
      </div>
    </article>
  );
}
