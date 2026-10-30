import { useState, useRef } from 'react';
import { UploadCloud, Leaf, AlertCircle } from 'lucide-react';

export default function DiseaseUpload() {
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const inputRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (JPEG, PNG, etc.).');
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    setResult(null);
  };

  const analyze = () => {
    setResult({
      disease: 'Tomato Early Blight',
      confidence: '84%',
      symptoms: 'Dark brown spots with concentric rings, yellowing leaves.',
      steps: 'Remove infected leaves, apply copper fungicide, improve air circulation.',
      note: 'This is a demonstration result. Real AI predictions require a trained model.',
    });
  };

  return (
    <section className="disease-upload" aria-label="Crop disease detection">
      <h2><Leaf size={22} /> Disease Detection</h2>
      <p>Upload a crop image for demonstration analysis.</p>
      <label htmlFor="disease-file" className="file-label" aria-label="Choose image file">
        <UploadCloud size={22} /> Upload Image
        <input
          id="disease-file"
          type="file"
          accept="image/*"
          ref={inputRef}
          onChange={handleFile}
          aria-label="Select image"
        />
      </label>
      {preview && (
        <div className="preview-wrap">
          <img src={preview} alt="Uploaded crop preview" />
          <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
            <button className="btn btn-primary" onClick={analyze}>Analyze Image</button>
            <button className="btn btn-outline" onClick={() => { setPreview(null); setResult(null); if (inputRef.current) inputRef.current.value = ''; }} aria-label="Remove uploaded image">Remove</button>
          </div>
        </div>
      )}
      {result && (
        <div className="result-box" role="status">
          <h4>Predicted: {result.disease}</h4>
          <p><strong>Confidence:</strong> {result.confidence}</p>
          <p><strong>Symptoms:</strong> {result.symptoms}</p>
          <p><strong>Next Steps:</strong> {result.steps}</p>
          <div className="disclaimer" aria-live="polite">
            <AlertCircle size={16} />
            <span>{result.note}</span>
          </div>
        </div>
      )}
      {!result && !preview && (
        <p className="placeholder-text">Select an image above to see a demonstration result.</p>
      )}
    </section>
  );
}
