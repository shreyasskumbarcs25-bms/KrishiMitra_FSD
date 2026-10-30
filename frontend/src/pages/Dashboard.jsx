import { Link } from 'react-router-dom';
import { Sprout, Bug, MessageCircle, History, ArrowRight } from 'lucide-react';
import WeatherCard from '../components/WeatherCard';
import RecentActivity from '../components/RecentActivity';
import CropCard from '../components/CropCard';

export default function Dashboard() {
  return (
    <main className="page dashboard" aria-label="Dashboard">
      <section className="welcome-banner" aria-label="Welcome banner">
        <div className="welcome-text">
          <h1>Good Morning, Farmer!</h1>
          <p>Your crops, our priority. Get AI-powered insights for healthier plants and higher yields.</p>
          <Link to="/my-farm" className="btn btn-primary">View Farm Details <ArrowRight size={16} /></Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=300&fit=crop&q=80"
          alt="Farmer working in green fields"
          className="welcome-img"
        />
      </section>

      <div className="dashboard-grid">
        <WeatherCard />
        <RecentActivity />
      </div>

      <section className="feature-grid" aria-label="Main features">
        <Link to="/disease-detection" className="feature-card feature-disease">
          <div className="feature-icon" aria-hidden="true"><Bug size={26} /></div>
          <h3>Crop Disease Detection</h3>
          <p>Identify crop diseases from leaf images with AI predictions.</p>
          <span className="cta">Upload Image <ArrowRight size={14} /></span>
        </Link>
        <Link to="/crop-recommendation" className="feature-card feature-crop">
          <div className="feature-icon" aria-hidden="true"><Sprout size={26} /></div>
          <h3>Smart Crop Recommendation</h3>
          <p>Get crop suggestions based on soil and climate conditions.</p>
          <span className="cta">Get Recommendation <ArrowRight size={14} /></span>
        </Link>
        <Link to="/ai-assistant" className="feature-card feature-chat">
          <div className="feature-icon" aria-hidden="true"><MessageCircle size={26} /></div>
          <h3>AI Farming Assistant</h3>
          <p>Ask questions about irrigation, pests, and crop care.</p>
          <span className="cta">Ask a Question <ArrowRight size={14} /></span>
        </Link>
      </section>

      <section className="reports-row" aria-label="Recent reports and recommendations">
        <div className="reports-table">
          <h2>Recent Disease Reports</h2>
          <table aria-label="Recent disease reports">
            <thead>
              <tr><th>Crop</th><th>Disease</th><th>Confidence</th><th>Date</th></tr>
            </thead>
            <tbody>
              <tr><td>Tomato</td><td>Early Blight</td><td>84%</td><td>Oct 18</td></tr>
              <tr><td>Rice</td><td>Blast</td><td>72%</td><td>Oct 15</td></tr>
              <tr><td>Wheat</td><td>Rust</td><td>89%</td><td>Oct 12</td></tr>
            </tbody>
          </table>
          <p className="demo-note">Demo data — connect AI model for real predictions.</p>
        </div>
        <div className="crops-row">
          <h2>Recommended Crops</h2>
          <div className="crop-cards">
            <CropCard crop="Tomato" score={92} reason="Good nitrogen and irrigation match." />
            <CropCard crop="Rice" score={78} reason="Suitable pH and season conditions." />
            <CropCard crop="Wheat" score={65} reason="Moderate phosphorus levels." />
          </div>
          <p className="demo-note">Sample recommendations for demonstration.</p>
        </div>
      </section>

      <section className="quick-actions" aria-label="Quick actions">
        <Link to="/disease-detection" className="quick-btn quick-upload"><Bug size={20} /><span>Upload Image</span></Link>
        <Link to="/crop-recommendation" className="quick-btn quick-recommend"><Sprout size={20} /><span>Get Recommendation</span></Link>
        <Link to="/ai-assistant" className="quick-btn quick-ask"><MessageCircle size={20} /><span>Ask a Question</span></Link>
        <Link to="/history" className="quick-btn quick-history"><History size={20} /><span>View History</span></Link>
      </section>

      <section className="tips-card" aria-label="Quick farming tips">
        <h3>Quick Farming Tip</h3>
        <p>Rotate crops seasonally to reduce soil-borne diseases and keep nutrients balanced. Use cover crops like clover or mustard between harvests.</p>
      </section>

      <footer className="site-footer" aria-label="Footer">
        KrishiMitra | Empowering Farmers with AI
      </footer>
    </main>
  );
}
