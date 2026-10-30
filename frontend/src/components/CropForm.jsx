import { useState } from 'react';
import { Sprout, CheckCircle2 } from 'lucide-react';

const initialForm = {
  nitrogen: '', phosphorus: '', potassium: '', ph: '',
  location: '', season: '', irrigation: 'available',
};

export default function CropForm({ onResult }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    ['nitrogen', 'phosphorus', 'potassium', 'ph'].forEach(k => {
      const v = form[k];
      if (!v) e[k] = 'Required';
      else if (isNaN(Number(v))) e[k] = 'Must be a number';
      else {
        if (k === 'ph' && (Number(v) < 0 || Number(v) > 14)) e[k] = 'pH must be 0–14';
        else if (Number(v) < 0) e[k] = 'Must be non-negative';
      }
    });
    if (!form.location) e.location = 'Select a location';
    if (!form.season) e.season = 'Select a season';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onResult([
      { crop: 'Tomato', score: 92, reason: 'Good nitrogen and irrigation match.' },
      { crop: 'Rice', score: 78, reason: 'Suitable pH and season.' },
      { crop: 'Wheat', score: 65, reason: 'Moderate phosphorus levels.' },
    ]);
  };

  return (
    <form className="crop-form" onSubmit={submit} aria-label="Crop recommendation form">
      <h2><Sprout size={22} /> Smart Crop Recommendation</h2>
      <p>Enter your soil and environment details for a demonstration recommendation.</p>
      <div className="form-grid">
        <label>
          Nitrogen (mg/kg)
          <input type="text" value={form.nitrogen} onChange={e => setForm({ ...form, nitrogen: e.target.value })} aria-invalid={!!errors.nitrogen} />
          {errors.nitrogen && <span className="error" role="alert">{errors.nitrogen}</span>}
        </label>
        <label>
          Phosphorus (mg/kg)
          <input type="text" value={form.phosphorus} onChange={e => setForm({ ...form, phosphorus: e.target.value })} aria-invalid={!!errors.phosphorus} />
          {errors.phosphorus && <span className="error" role="alert">{errors.phosphorus}</span>}
        </label>
        <label>
          Potassium (mg/kg)
          <input type="text" value={form.potassium} onChange={e => setForm({ ...form, potassium: e.target.value })} aria-invalid={!!errors.potassium} />
          {errors.potassium && <span className="error" role="alert">{errors.potassium}</span>}
        </label>
        <label>
          Soil pH
          <input type="text" value={form.ph} onChange={e => setForm({ ...form, ph: e.target.value })} aria-invalid={!!errors.ph} />
          {errors.ph && <span className="error" role="alert">{errors.ph}</span>}
        </label>
        <label>
          Location
          <select value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} aria-invalid={!!errors.location}>
            <option value="">Select</option>
            <option>Pune</option>
            <option>Nashik</option>
            <option>Kolhapur</option>
          </select>
          {errors.location && <span className="error" role="alert">{errors.location}</span>}
        </label>
        <label>
          Season
          <select value={form.season} onChange={e => setForm({ ...form, season: e.target.value })} aria-invalid={!!errors.season}>
            <option value="">Select</option>
            <option>Monsoon</option>
            <option>Winter</option>
            <option>Summer</option>
          </select>
          {errors.season && <span className="error" role="alert">{errors.season}</span>}
        </label>
        <label className="full-row">
          Irrigation Availability
          <select value={form.irrigation} onChange={e => setForm({ ...form, irrigation: e.target.value })}>
            <option value="available">Available</option>
            <option value="limited">Limited</option>
            <option value="none">None</option>
          </select>
        </label>
      </div>
      <button type="submit" className="btn btn-primary">Recommend Crops <CheckCircle2 size={16} /></button>
    </form>
  );
}
