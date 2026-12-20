import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function MyResults() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/results').then((res) => setItems(res.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="container py-5">
      <h2 className="mb-4" style={{ color: 'var(--navy)' }}>My Results</h2>
      {loading && <p>Loading...</p>}
      {!loading && items.length === 0 && (
        <p>No attempts yet. <Link to="/tests">Take a test</Link>.</p>
      )}
      {items.length > 0 && (
        <div className="card p-3">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr><th>Test</th><th>Score</th><th>Correct</th><th>Date</th><th></th></tr>
              </thead>
              <tbody>
                {items.map((r) => (
                  <tr key={r._id}>
                    <td>{r.quizTitle}</td>
                    <td>{r.score} / {r.total}</td>
                    <td>{r.correct}</td>
                    <td>{new Date(r.createdAt).toLocaleString()}</td>
                    <td><Link to={`/results/${r._id}`} className="btn btn-outline-dark btn-sm">Review</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}