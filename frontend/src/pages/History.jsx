import { History as HistoryIcon, Search } from 'lucide-react';
import { useState } from 'react';

const records = [
  { date: 'Oct 18, 2025', action: 'Analyzed tomato leaf — Early Blight', category: 'Detection' },
  { date: 'Oct 15, 2025', action: 'Recommended rice for Field B', category: 'Recommendation' },
  { date: 'Oct 15, 2025', action: 'Asked AI assistant: irrigation schedule', category: 'Chat' },
  { date: 'Oct 12, 2025', action: 'Updated profile — added plot C', category: 'Profile' },
];

export default function History() {
  const [filter, setFilter] = useState('');
  const filtered = records.filter(r => r.action.toLowerCase().includes(filter.toLowerCase()) || r.category.toLowerCase().includes(filter.toLowerCase()));

  return (
    <main className="page history-page" aria-label="History">
      <h1>History</h1>
      <div className="search-bar" role="search">
        <Search size={18} />
        <input
          type="search"
          placeholder="Search records..."
          value={filter}
          onChange={e => setFilter(e.target.value)}
          aria-label="Search history"
        />
      </div>
      <table className="history-table" aria-label="History records">
        <thead>
          <tr><th>Date</th><th>Category</th><th>Action</th></tr>
        </thead>
        <tbody>
          {filtered.map((r, i) => (
            <tr key={i}><td>{r.date}</td><td><span className="badge">{r.category}</span></td><td>{r.action}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="demo-note">These are demonstration history records.</p>
    </main>
  );
}
