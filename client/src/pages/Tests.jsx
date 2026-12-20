import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const TABS = [
  { key: '', label: 'All' },
  { key: 'quiz', label: 'Quizzes' },
  { key: 'mock', label: 'Mock Tests' },
  { key: 'previous-paper', label: 'Previous Papers' },
];
const LABEL = { quiz: 'Quiz', mock: 'Mock Test', 'previous-paper': 'Previous Paper' };

export default function Tests() {
  const [type, setType] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get('/quizzes', { params: { type } })
      .then((res) => setItems(res.data))
      .finally(() => setLoading(false));
  }, [type]);

  return (
    <div className="container py-5">
      <h2 className="mb-1" style={{ color: 'var(--navy)' }}>Test Series</h2>
      <p className="text-muted mb-4">Practice with quizzes, mock tests and previous year papers.</p>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.key}
            className={`btn ${type === t.key ? 'btn-saffron' : 'btn-outline-dark'}`}
            onClick={() => setType(t.key)}>{t.label}</button>
        ))}
      </div>

      {loading && <p>Loading...</p>}
      {!loading && items.length === 0 && <p>No tests available yet.</p>}

      <div className="row g-4">
        {items.map((q) => (
          <div className="col-12 col-md-6 col-lg-4" key={q._id}>
            <div className="card h-100 p-3">
              <span className="badge mb-2 align-self-start" style={{ background: 'var(--navy)' }}>
                {LABEL[q.type]}{q.year ? ` · ${q.year}` : ''}
              </span>
              <h5>{q.title}</h5>
              {q.subject && <p className="text-muted small mb-1">{q.subject.icon} {q.subject.name}</p>}
              <p className="small mb-3">
                {q.questionCount} questions · {q.durationMinutes} min
                {q.negativeMarking > 0 && ` · −${q.negativeMarking} per wrong`}
              </p>
              <Link to={`/tests/${q._id}`} className="btn btn-saffron mt-auto">Start Test</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}