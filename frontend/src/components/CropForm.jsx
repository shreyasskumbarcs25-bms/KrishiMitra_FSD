import { useState } from 'react';
import { Sprout, CheckCircle2 } from 'lucide-react';
import { getClientId } from '../lib/clientId';

const initialForm = { nitrogen: '', phosphorus: '', potassium: '', ph: '', location: '', season: '', irrigation: 'available' };
const districts = ['Bagalkote', 'Ballari', 'Belagavi', 'Bengaluru Rural', 'Bengaluru South', 'Bengaluru Urban', 'Bidar', 'Chamarajanagar', 'Chikkaballapura', 'Chikkamagaluru', 'Chitradurga', 'Dakshina Kannada', 'Davanagere', 'Dharwad', 'Gadag', 'Hassan', 'Haveri', 'Kalaburagi', 'Kodagu', 'Kolar', 'Koppal', 'Mandya', 'Mysuru', 'Raichur', 'Shivamogga', 'Tumakuru', 'Udupi', 'Uttara Kannada', 'Vijayanagara', 'Vijayapura', 'Yadgir'];

export default function CropForm({ onResult }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const setField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    // Remove the previous response as soon as inputs change, so it cannot be
    // mistaken for a result calculated with the newly entered pH or district.
    onResult(null);
  };

  const validate = () => {
    const next = {};
    for (const key of ['nitrogen', 'phosphorus', 'potassium', 'ph']) {
      const value = form[key];
      if (value === '') continue;
      if (!Number.isFinite(Number(value)) || Number(value) < 0 || (key === 'ph' && Number(value) > 14)) {
        next[key] = key === 'ph' ? 'Enter a number from 0 to 14.' : 'Enter a non-negative number.';
      }
    }
    if (!form.location) next.location = 'Select a district.';
    if (!form.season) next.season = 'Select a season.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setErrors({});
    try {
      const payload = { ...form };
      for (const key of ['nitrogen', 'phosphorus', 'potassium', 'ph']) {
        if (payload[key] === '') delete payload[key];
        else payload[key] = Number(payload[key]);
      }
      const response = await fetch('/api/crop-recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Client-Id': getClientId() },
        body: JSON.stringify(payload),
      });
      const body = await response.json();
      if (!response.ok || !body.success) throw new Error(body.message || 'Could not get crop suggestions.');
      onResult(body.data);
    } catch (error) {
      setErrors({ form: error.message || 'Could not reach the server. Check that the backend is running.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="crop-form" onSubmit={submit} aria-label="Crop recommendation form">
      <h2><Sprout size={22} /> Smart Crop Recommendation</h2>
      <p>District, season, and irrigation are required. Optional pH filters crops only where a published general crop range is available. Optional NPK is shown as a broad soil class, assuming available N (alkaline permanganate), Olsen P, and ammonium-acetate K from a lab report; fertilizer doses are not soil-test limits, so NPK does not filter crops.</p>
      <p>After changing an input, click <strong>Recommend Crops</strong> to get an updated list. pH filtering currently has general reference ranges only for Chilli and Tomato; these have not been validated for Karnataka districts.</p>
      {errors.form && <p className="error" role="alert">{errors.form}</p>}
      <div className="form-grid">
        {[
          ['nitrogen', 'Nitrogen (kg/ha)'], ['phosphorus', 'Phosphorus (kg/ha)'],
          ['potassium', 'Potassium (kg/ha)'], ['ph', 'Soil pH'],
        ].map(([key, label]) => <label key={key}>{label} (optional)
          <input type="number" min="0" max={key === 'ph' ? '14' : undefined} step="any" value={form[key]} onChange={(e) => setField(key, e.target.value)} aria-invalid={!!errors[key]} />
          {errors[key] && <span className="error" role="alert">{errors[key]}</span>}
        </label>)}
        <label>District
          <select required value={form.location} onChange={(e) => setField('location', e.target.value)} aria-invalid={!!errors.location}>
            <option value="">Select a Karnataka district</option>
            {districts.map((district) => <option key={district}>{district}</option>)}
          </select>
          {errors.location && <span className="error" role="alert">{errors.location}</span>}
        </label>
        <label>Season
          <select required value={form.season} onChange={(e) => setField('season', e.target.value)} aria-invalid={!!errors.season}>
            <option value="">Select a season</option><option>Monsoon</option><option>Winter</option><option>Summer</option>
          </select>
          {errors.season && <span className="error" role="alert">{errors.season}</span>}
        </label>
        <label className="full-row">Irrigation Availability
          <select required value={form.irrigation} onChange={(e) => setField('irrigation', e.target.value)}>
            <option value="available">Available</option><option value="limited">Limited</option><option value="none">None</option>
          </select>
        </label>
      </div>
      <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Getting suggestions…' : 'Recommend Crops'} <CheckCircle2 size={16} /></button>
    </form>
  );
}
