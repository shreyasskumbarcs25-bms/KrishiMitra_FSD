import { useState, useRef } from 'react';
import { UploadCloud, Leaf, AlertCircle } from 'lucide-react';

export default function DiseaseUpload() {
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  const handleFile = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    if (!selectedFile.type.startsWith('image/')) {
      alert('Please upload an image file (JPEG, PNG, etc.).');
      return;
    }
    const url = URL.createObjectURL(selectedFile);
    setPreview(url);
    setFile(selectedFile);
    setResult(null);
  };

  const analyze = async () => {
    if (!file) return;
    
    setLoading(true);
    setResult(null);

    // Prepare the image to be sent to the backend
    const formData = new FormData();
    formData.append('image', file);

    try {
      // Send the image to your backend API
      const response = await fetch('http://localhost:5000/api/disease/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to analyze image');

      const data = await response.json();
      
      setResult({
        disease: data.disease || 'Unknown',
        confidence: data.confidence || '0%',
        symptoms: data.symptoms || 'No symptoms provided.',
        steps: data.steps || 'No steps provided.',
        note: 'Powered by Plant.id AI',
      });

    } catch (error) {
      console.error(error);
      setResult({
        disease: 'API Connection Failed',
        confidence: '-',
        symptoms: 'Could not connect to the backend server.',
        steps: 'Make sure the backend is running and the URL is correct.',
        note: 'Check the browser console for errors.',
      });
    } finally {
      setLoading(false);
    }
  };

  const removeImage = () => {
    setPreview(null);
    setFile(null);
    setResult(null);
    if (inputRef.current) inputRef.current.value = '';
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
          style={{ display: 'none' }}
        />
      </label>

      {preview && (
        <div className="preview-wrap">
          <img src={preview} alt="Uploaded crop preview" style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '15px' }} />
          <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
            <button className="btn btn-primary" onClick={analyze} disabled={loading}>
              {loading ? 'Analyzing...' : 'Analyze Image'}
            </button>
            <button className="btn btn-outline" onClick={removeImage}>
              Remove
            </button>
          </div>
        </div>
      )}

        {result && (
        <div className="result-box" role="status" style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
          
          {/* NEW: Display Plant Name */}
          <h4 style={{ color: '#166534', marginBottom: '5px' }}>
            Plant: {result.plantName || 'Unknown'}
          </h4>

          <h4>Predicted: {result.disease}</h4>
          <p><strong>Confidence:</strong> {result.confidence}</p>
          <p><strong>Symptoms:</strong> {result.symptoms}</p>
          <p><strong>Next Steps:</strong> {result.steps}</p>
          <div className="disclaimer" aria-live="polite" style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.85em', color: '#666', marginTop: '10px' }}>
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