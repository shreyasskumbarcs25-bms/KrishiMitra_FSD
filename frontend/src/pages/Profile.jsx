import { User, Edit3, Check } from 'lucide-react';
import { useState } from 'react';

export default function Profile() {
  const [name, setName] = useState('Aakash Patel');
  const [role, setRole] = useState('Farm Manager');
  const [email, setEmail] = useState('aakash.patel@example.com');
  const [edited, setEdited] = useState(false);

  const save = () => { setEdited(true); setTimeout(() => setEdited(false), 2000); };

  return (
    <main className="page profile-page" aria-label="Profile">
      <h1>Profile</h1>
      <section className="profile-card" aria-label="Profile information">
        <div className="profile-header">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face&q=80"
            alt="Profile"
            className="avatar-large"
          />
          <div>
            <h2>{name}</h2>
            <p>{role}</p>
          </div>
        </div>
        <form className="profile-form" onSubmit={e => { e.preventDefault(); save(); }} aria-label="Edit profile">
          <label>
            Full Name
            <input value={name} onChange={e => setName(e.target.value)} aria-label="Full name" />
          </label>
          <label>
            Role
            <input value={role} onChange={e => setRole(e.target.value)} aria-label="Role" />
          </label>
          <label>
            Email
            <input value={email} onChange={e => setEmail(e.target.value)} aria-label="Email" />
          </label>
          <button type="submit" className="btn btn-primary">
            {edited ? <><Check size={16} /> Saved</> : <><Edit3 size={16} /> Save Changes</>}
          </button>
        </form>
      </section>
      <section className="profile-note" aria-label="Note">
        <p>This is a demonstration profile. Changes are local only.</p>
      </section>
    </main>
  );
}
