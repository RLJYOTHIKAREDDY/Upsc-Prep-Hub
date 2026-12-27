import { Link } from 'react-router-dom';

export default function TestHub() {
  return (
    <div className="container py-5" style={{ maxWidth: 900 }}>
      <h2 style={{ color: 'var(--navy)' }}>Test Series</h2>
      <p className="text-muted mb-4">Choose how you want to practise.</p>

      <div className="row g-4">
        <div className="col-md-6">
          <Link to="/tests/all" className="text-decoration-none text-dark">
            <div className="card feature-card h-100 p-4">
              <div className="feature-icon">🗂</div>
              <h4 className="mt-3" style={{ color: 'var(--navy)' }}>All Subject Tests</h4>
              <p className="text-muted">
                Tests that mix every subject, the way the real exam does.
              </p>
              <div>
                <span className="chip">Quizzes</span>
                <span className="chip">Mock Tests</span>
                <span className="chip">Previous Papers</span>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-6">
          <Link to="/tests/subjects" className="text-decoration-none text-dark">
            <div className="card feature-card h-100 p-4">
              <div className="feature-icon">📘</div>
              <h4 className="mt-3" style={{ color: 'var(--navy)' }}>Each Subject Tests</h4>
              <p className="text-muted">
                Pick a subject such as History or Polity and practise only that.
              </p>
              <div>
                <span className="chip">Quizzes</span>
                <span className="chip">Mock Tests</span>
              </div>
            </div>
          </Link>
        </div>
      </div>

      <div className="mt-4">
        <Link to="/my-results" className="btn btn-outline-dark">View My Results</Link>
      </div>
    </div>
  );
}