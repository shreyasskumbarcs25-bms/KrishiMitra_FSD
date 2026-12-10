const API_BASE = '/api';

async function request(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(err.message || `HTTP ${res.status}`);
  }
  return res.json();
}

export const getWeatherSample = () => ({
  temperature: '28°C',
  condition: 'Partly Cloudy',
  humidity: '68%',
  wind: '14 km/h',
  rainfall: '2.4 mm',
});

export const getRecommendations = (form) => [
  { crop: 'Tomato', score: 92, reason: 'Good nitrogen and irrigation match.' },
  { crop: 'Rice', score: 78, reason: 'Suitable pH and season conditions.' },
  { crop: 'Wheat', score: 65, reason: 'Moderate phosphorus levels.' },
];

export async function detectDisease(imageFile) {
  const formData = new FormData();
  formData.append('image', imageFile);
  const res = await fetch(`${API_BASE}/disease/detect`, {
    method: 'POST',
    body: formData
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Detection failed' }));
    throw new Error(err.message || `HTTP ${res.status}`);
  }
  return res.json();
}

export async function getDiseaseClasses() {
  return request('/disease/classes');
}

export async function checkMLHealth() {
  return request('/disease/health');
}