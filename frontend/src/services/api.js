// Demo services — no real backend required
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
