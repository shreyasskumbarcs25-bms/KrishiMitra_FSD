import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { getClientId } from '../lib/clientId';

const formatInputs = (request = {}) => {
  const soil = [
    request.nitrogen != null && `N ${request.nitrogen}`,
    request.phosphorus != null && `P ${request.phosphorus}`,
    request.potassium != null && `K ${request.potassium}`,
    request.ph != null && `pH ${request.ph}`,
  ].filter(Boolean);
  return soil.length ? `Soil test: ${soil.join(' · ')}` : 'No optional soil readings entered';
};

const formatAction = (record) => {
  const request = record.request ?? {};
  const crops = record.result?.recommendedCrops?.map((crop) => crop.crop).filter(Boolean) ?? [];
  const cropSummary = crops.length ? crops.join(', ') : 'No matching crop suggestions';
  return `${request.location ?? 'District'} · ${request.season ?? 'Season'} · ${request.irrigation ?? 'Irrigation'} — ${cropSummary}`;
};

export default function History() {
  const [filter, setFilter] = useState('');
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const loadHistory = async () => {
      try {
        const response = await fetch('/api/crop-recommendation/history', {
          headers: { 'X-Client-Id': getClientId() },
          signal: controller.signal,
        });
        const body = await response.json();
        if (!response.ok || !body.success) throw new Error(body.message || 'Could not load saved recommendations.');
        setRecords(body.data.records ?? []);
      } catch (loadError) {
        if (loadError.name !== 'AbortError') setError(loadError.message || 'Could not load saved recommendations.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    loadHistory();
    return () => controller.abort();
  }, []);

  const filtered = useMemo(() => records.filter((record) => {
    const text = `${formatAction(record)} ${formatInputs(record.request)} Recommendation`.toLowerCase();
    return text.includes(filter.toLowerCase());
  }), [records, filter]);

  return (
    <main className="page history-page" aria-label="History">
      <h1>Recommendation History</h1>
      <div className="search-bar" role="search">
        <Search size={18} />
        <input
          type="search"
          placeholder="Search saved recommendations..."
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          aria-label="Search recommendation history"
        />
      </div>
      {loading && <p role="status">Loading saved recommendations…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && !error && filtered.length === 0 && (
        <p>{records.length ? 'No saved recommendations match your search.' : 'No saved recommendations yet. Submit the crop recommendation form to add one.'}</p>
      )}
      {filtered.length > 0 && <table className="history-table" aria-label="Saved crop recommendations">
        <thead>
          <tr><th>Date</th><th>Category</th><th>Recommendation and inputs</th></tr>
        </thead>
        <tbody>
          {filtered.map((record) => (
            <tr key={record._id}>
              <td>{new Date(record.createdAt).toLocaleString('en-IN')}</td>
              <td><span className="badge">Recommendation</span></td>
              <td>
                <strong>{formatAction(record)}</strong>
                <br />{formatInputs(record.request)}
                {record.result?.assessmentNote && <details><summary>Assessment details</summary><p>{record.result.assessmentNote}</p></details>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>}
      <p className="demo-note">This page saves crop recommendation history for this browser. Disease, chat, and profile activity are not connected to database history.</p>
    </main>
  );
}
