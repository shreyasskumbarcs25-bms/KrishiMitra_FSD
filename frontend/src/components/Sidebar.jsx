import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Bug, Sprout, MessageCircle, Warehouse, History, User, LogOut,
  Menu, X, Leaf
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Disease Detection', path: '/disease-detection', icon: Bug },
  { label: 'Crop Recommendation', path: '/crop-recommendation', icon: Sprout },
  { label: 'AI Assistant', path: '/ai-assistant', icon: MessageCircle },
  { label: 'My Farm', path: '/my-farm', icon: Warehouse },
  { label: 'History', path: '/history', icon: History },
  { label: 'Profile', path: '/profile', icon: User },
];

export default function Sidebar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button
        className="mobile-toggle"
        aria-label="Toggle navigation"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Sidebar navigation">
        <div className="sidebar-header">
          <Link to="/" className="logo" aria-label="KrishiMitra Home">
            <div className="logo-icon">
              <Leaf size={28} strokeWidth={2.5} />
            </div>
            <div>
              <h1>KrishiMitra</h1>
              <span>Healthy Crops, Better Yields</span>
            </div>
          </Link>
        </div>
        <nav aria-label="Main navigation">
          <ul>
            {navItems.map(({ label, path, icon: Icon }) => (
              <li key={path}>
                <Link to={path} className={pathname === path ? 'active' : ''} onClick={() => setMobileOpen(false)}>
                  <Icon size={20} />
                  <span>{label}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link to="/" onClick={() => { setMobileOpen(false); alert('Logout clicked — demo only. No real authentication.'); }}>
                <LogOut size={20} />
                <span>Logout</span>
              </Link>
            </li>
          </ul>
        </nav>
        <div className="sidebar-footer">
          <span>Demo Mode</span>
          <span>v1.0.0</span>
        </div>
      </aside>
    </>
  );
}
