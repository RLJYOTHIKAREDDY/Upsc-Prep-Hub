import { useEffect, useState } from 'react';
import api from '../services/api';

const TABS = [
  { key: 'youtube', label: '▶ YouTube Channels' },
  { key: 'news', label: '📰 News & Current Affairs' },
  { key: 'practice', label: '📝 Practice & Tests' },
  { key: 'guidance', label: '🧭 Guidance' },
];

export default function Resources() {
  const [tab, setTab] = useState('youtube');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get('/resources', { params: { category: tab } })
      .then((res) => setItems(res.data))
      .finally(() => setLoading(false));
  }, [tab]);

  return (
    <div className="container py-5">
      <h2 className="mb-1" style={{ color: 'var(--navy)' }}>Resources</h2>
      <p className="text-muted mb-4">Trusted channels, websites and guidance for UPSC preparation.</p>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.key}
            className={`btn ${tab === t.key ? 'btn-saffron' : 'btn-outline-dark'}`}
            onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {loading && <p>Loading...</p>}
      {!loading && items.length === 0 && <p>No resources in this category yet.</p>}

      <div className="row g-4">
        {items.map((r) => (
          <div className="col-12 col-md-6 col-lg-4" key={r._id}>
            <div className="card h-100 p-3">
              <h5 style={{ color: 'var(--navy)' }}>{r.title}</h5>
              {r.subject && (
                <span className="badge bg-secondary align-self-start mb-2">
                  {r.subject.icon} {r.subject.name}
                </span>
              )}
              <p className="text-muted small">{r.description}</p>
              <a href={r.url} target="_blank" rel="noopener noreferrer"
                className="btn btn-outline-dark mt-auto">
                Visit ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}