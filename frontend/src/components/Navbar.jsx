import { Search, Bell, User } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [search, setSearch] = useState('');
  const [notifyOpen, setNotifyOpen] = useState(false);

  return (
    <header className="navbar" aria-label="Top navigation">
      <div className="navbar-left">
        <form className="search-form" role="search" onSubmit={(e) => e.preventDefault()}>
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search reports, crops..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search"
          />
        </form>
      </div>
      <div className="navbar-right">
        <div className="notify-wrap" style={{ position: 'relative' }}>
          <button
            className="icon-btn"
            aria-label="Notifications"
            onClick={() => setNotifyOpen(!notifyOpen)}
          >
            <Bell size={20} />
            <span className="badge">2</span>
          </button>
          {notifyOpen && (
            <div className="notify-dropdown" role="dialog" aria-label="Notifications">
              <p><strong>New tip available</strong></p>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Water your tomatoes more frequently.</p>
              <hr />
              <p><strong>Demo update</strong></p>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>No real AI predictions yet.</p>
            </div>
          )}
        </div>
        <a href="/profile" className="profile-link" aria-label="Profile">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face"
            alt="Farmer profile"
            className="avatar"
          />
          <div className="profile-info">
            <span className="name">Aakash Patel</span>
            <span className="role">Farm Manager</span>
          </div>
        </a>
      </div>
    </header>
  );
}
