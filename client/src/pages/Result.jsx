import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';

export default function Result() {
  const { id } = useParams();
  const [r, setR] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/results/${id}`).then((res) => setR(res.data)).catch(() => setError('Result not found'));
  }, [id]);

  if (error) return <div className="container py-5"><p>{error}</p></div>;
  if (!r) return <div className="container py-5"><p>Loading...</p></div>;

  const percent = r.total ? Math.round((r.correct / r.total) * 100) : 0;
  const stat = (label, value, color) => (
    <div className="col-6 col-md-3">
      <div className="card p-3 text-center">
        <div className="fs-3 fw-bold" style={{ color }}>{value}</div>
        <div className="text-muted small">{label}</div>
      </div>
    </div>
  );

  return (
    <div className="container py-5" style={{ maxWidth: 900 }}>
      <h3 style={{ color: 'var(--navy)' }}>{r.quizTitle}</h3>
      <p className="text-muted">
        Score: <strong>{r.score}</strong> / {r.total} · {percent}% correct ·
        Time: {Math.floor(r.timeTaken / 60)}m {r.timeTaken % 60}s
      </p>

      <div className="row g-3 mb-4">
        {stat('Correct', r.correct, '#198754')}
        {stat('Wrong', r.wrong, '#dc3545')}
        {stat('Skipped', r.skipped, '#6c757d')}
        {stat('Score', r.score, 'var(--navy)')}
      </div>

      <div className="d-flex gap-2 mb-4">
        <Link to="/tests" className="btn btn-saffron">More Tests</Link>
        <Link to="/my-results" className="btn btn-outline-dark">My Results</Link>
      </div>

      <h5>Review</h5>
      {r.review.length === 0 && <p className="text-muted">The review is not available because this test was removed.</p>}
      {r.review.map((q, i) => (
        <div className="card p-3 mb-3" key={i}>
          <p className="fw-semibold" style={{ whiteSpace: 'pre-wrap' }}>{i + 1}. {q.text}</p>
          {q.options.map((opt, j) => {
            let cls = 'border rounded p-2 mb-1';
            if (j === q.correctIndex) cls += ' bg-success-subtle border-success';
            else if (j === q.selected) cls += ' bg-danger-subtle border-danger';
            return (
              <div key={j} className={cls}>
                {String.fromCharCode(65 + j)}. {opt}
                {j === q.correctIndex && ' ✓'}
                {j === q.selected && j !== q.correctIndex && ' (your answer)'}
              </div>
            );
          })}
          {q.selected === null && <p className="text-muted small mt-2 mb-0">Skipped</p>}
          {q.explanation && <p className="small mt-2 mb-0"><strong>Explanation:</strong> {q.explanation}</p>}
        </div>
      ))}
    </div>
  );
}