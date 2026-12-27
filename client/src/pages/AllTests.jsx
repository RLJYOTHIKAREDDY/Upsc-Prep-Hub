import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import TestCard from '../components/TestCard';

const TABS = [
  { key: 'quiz', label: 'Quizzes' },
  { key: 'mock', label: 'Mock Tests' },
  { key: 'previous-paper', label: 'Previous Papers' },
];

export default function AllTests() {
  const [type, setType] = useState('quiz');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get('/quizzes', { params: { scope: 'all', type } })
      .then((res) => setItems(res.data))
      .finally(() => setLoading(false));
  }, [type]);

  return (
    <div className="container py-5">
      <Link to="/tests" className="text-decoration-none">← Test Series</Link>
      <h2 className="mt-2 mb-1" style={{ color: 'var(--navy)' }}>All Subject Tests</h2>
      <p className="text-muted mb-4">Tests covering all subjects together.</p>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.key}
            className={`btn ${type === t.key ? 'btn-saffron' : 'btn-outline-dark'}`}
            onClick={() => setType(t.key)}>{t.label}</button>
        ))}
      </div>

      {loading && <p>Loading...</p>}
      {!loading && items.length === 0 && <p>No tests here yet.</p>}

      <div className="row g-4">
        {items.map((q) => (
          <div className="col-12 col-md-6 col-lg-4" key={q._id}>
            <TestCard q={q} />
          </div>
        ))}
      </div>
    </div>
  );
}