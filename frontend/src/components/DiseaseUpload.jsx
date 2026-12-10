import { useState, useRef, useCallback } from 'react';
import { UploadCloud, Leaf, AlertCircle, Loader2, X, CheckCircle, Info } from 'lucide-react';
import { detectDisease } from '../services/api';

export default function DiseaseUpload() {
  const [preview, setPreview] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (JPEG, PNG, WebP).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File too large. Maximum size is 10MB.');
      return;
    }
    setError(null);
    const url = URL.createObjectURL(file);
    setPreview(url);
    setPreviewFile(file);
    setResult(null);
  };

  const analyze = useCallback(async () => {
    if (!previewFile) return;
    setLoading(true);
    setError(null);
    try {
      const response = await detectDisease(previewFile);
      if (response.success) {
        const { data } = response;
        setResult({
          crop: data.crop,
          disease: data.disease,
          confidence: data.confidence ? `${(data.confidence * 100).toFixed(1)}%` : 'N/A',
          confidenceValue: data.confidence,
          isHealthy: data.is_healthy,
          isConfident: data.is_confident,
          recommendations: data.recommendations || [],
          modelVersion: data.model_version,
          message: response.message
        });
      } else {
        setError(response.message || 'Detection failed');
      }
    } catch (err) {
      setError(err.message || 'Failed to analyze image. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [previewFile]);

  const removeImage = () => {
    setPreview(null);
    setPreviewFile(null);
    setResult(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const formatConfidence = (value) => {
    if (value === null || value === undefined) return 'N/A';
    return `${(value * 100).toFixed(1)}%`;
  };

  return (
    <section className="disease-upload" aria-label="Crop disease detection">
      <h2><Leaf size={22} /> Disease Detection</h2>
      <p>Upload a clear image of a crop leaf for AI-powered disease analysis.</p>
      
      <label htmlFor="disease-file" className="file-label" aria-label="Choose image file">
        <UploadCloud size={22} /> Upload Image
        <input
          id="disease-file"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          ref={inputRef}
          onChange={handleFile}
          aria-label="Select image"
          disabled={loading}
        />
      </label>

      {error && (
        <div className="error-box" role="alert" aria-live="polite">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {preview && (
        <div className="preview-wrap">
          <img src={preview} alt="Uploaded crop preview" />
          <div style={{ display: 'flex', gap: '12px', marginTop: '12px', flexWrap: 'wrap' }}>
            <button
              className="btn btn-primary"
              onClick={analyze}
              disabled={loading}
              aria-busy={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="spin" /> Analyzing...
                </>
              ) : (
                'Analyze Image'
              )}
            </button>
            <button
              className="btn btn-outline"
              onClick={removeImage}
              disabled={loading}
              aria-label="Remove uploaded image"
            >
              <X size={18} /> Remove
            </button>
          </div>
        </div>
      )}

      {result && (
        <div className="result-box" role="status">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <h4 style={{ margin: 0 }}>
              {result.isHealthy ? (
                <>
                  <CheckCircle size={22} style={{ color: 'var(--color-green)' }} />
                  Healthy {result.crop} Detected
                </>
              ) : (
                <>
                  <Info size={22} style={{ color: 'var(--color-amber)' }} />
                  {result.disease} on {result.crop}
                </>
              )}
            </h4>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', marginBottom: '16px' }}>
            <div style={{ background: 'var(--color-white)', padding: '12px', borderRadius: '10px', border: '1px solid var(--color-green-light)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-subtle)', marginBottom: '4px' }}>Confidence</div>
              <div style={{ fontSize: '1.4rem', fontWeight: '700', color: 'var(--color-deep-green)' }}>
                {formatConfidence(result.confidenceValue)}
              </div>
              {!result.isConfident && result.confidenceValue !== null && (
                <div style={{ fontSize: '0.75rem', color: 'var(--color-amber)', marginTop: '4px' }}>
                  Low confidence
                </div>
              )}
            </div>
            <div style={{ background: 'var(--color-white)', padding: '12px', borderRadius: '10px', border: '1px solid var(--color-green-light)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-subtle)', marginBottom: '4px' }}>Status</div>
              <div style={{ fontSize: '1rem', fontWeight: '600', color: result.isHealthy ? 'var(--color-green)' : 'var(--color-amber)' }}>
                {result.isHealthy ? 'Healthy' : 'Disease Detected'}
              </div>
            </div>
          </div>

          {result.recommendations && result.recommendations.length > 0 && (
            <div style={{ marginTop: '16px' }}>
              <h5 style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--color-deep-green)', marginBottom: '8px' }}>
                Recommendations
              </h5>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {result.recommendations.map((rec, idx) => (
                  <li key={idx} style={{
                    background: 'var(--color-white)',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: '1px solid var(--color-green-light)',
                    fontSize: '0.9rem',
                    color: 'var(--color-text)',
                    lineHeight: 1.5,
                    position: 'relative',
                    paddingLeft: '28px'
                  }}>
                    <span style={{
                      position: 'absolute',
                      left: '10px',
                      top: '10px',
                      color: 'var(--color-green)',
                      fontSize: '0.7rem'
                    }}>→</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="disclaimer" aria-live="polite">
            <Info size={16} style={{ flexShrink: 0 }} />
            <span>
              {result.message}
              {!result.isConfident && result.confidenceValue !== null && ' This result has low confidence — please consult a local agricultural expert (KVK) for verified diagnosis.'}
              {result.modelVersion && ` Model: ${result.modelVersion}`}
            </span>
          </div>
        </div>
      )}

      {!result && !preview && !loading && (
        <p className="placeholder-text">Select an image above to start disease detection.</p>
      )}
    </section>
  );
}