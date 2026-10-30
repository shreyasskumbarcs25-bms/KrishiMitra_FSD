import { Thermometer, CloudSun, Droplets, Wind, CloudRain } from 'lucide-react';

export default function WeatherCard() {
  return (
    <section className="weather-card" aria-label="Weather conditions">
      <div className="weather-header">
        <CloudSun size={22} />
        <h3>Today's Weather</h3>
        <span className="demo-tag">Sample Data</span>
      </div>
      <div className="weather-grid">
        <div className="weather-item">
          <Thermometer size={20} />
          <div>
            <span className="label">Temperature</span>
            <span className="value">28°C</span>
          </div>
        </div>
        <div className="weather-item">
          <CloudSun size={20} />
          <div>
            <span className="label">Condition</span>
            <span className="value">Partly Cloudy</span>
          </div>
        </div>
        <div className="weather-item">
          <Droplets size={20} />
          <div>
            <span className="label">Humidity</span>
            <span className="value">68%</span>
          </div>
        </div>
        <div className="weather-item">
          <Wind size={20} />
          <div>
            <span className="label">Wind</span>
            <span className="value">14 km/h</span>
          </div>
        </div>
        <div className="weather-item wide">
          <CloudRain size={20} />
          <div>
            <span className="label">Rainfall</span>
            <span className="value">2.4 mm</span>
          </div>
        </div>
      </div>
      <p className="weather-note">These are demonstration values. Connect a weather API for live data.</p>
    </section>
  );
}
