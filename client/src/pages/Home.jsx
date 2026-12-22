import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const FEATURES = [
  { icon: '📚', title: 'Study Materials', text: 'Subject-wise notes with bookmarks and search.', to: '/study' },
  { icon: '📝', title: 'Test Series', text: 'Quizzes, mock tests and previous papers with scoring.', to: '/tests' },
  { icon: '⏱', title: 'Study Tracker', text: 'Timer, daily hours and streaks that keep you consistent.', to: '/study-timer' },
  { icon: '🔁', title: 'Revision Planner', text: 'Targets and spaced revision reminders.', to: '/planner' },
  { icon: '🔗', title: 'Resources', text: 'Trusted channels, news sites and guidance links.', to: '/resources' },
  { icon: '🧭', title: 'Guidance', text: 'How to start, exam pattern, eligibility calculator.', to: '/guidance' },
];

function Counter({ value }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!value) { setN(0); return; }
    let cur = 0;
    const step = Math.max(1, Math.ceil(value / 30));
    const t = setInterval(() => {
      cur = Math.min(value, cur + step);
      setN(cur);
      if (cur >= value) clearInterval(t);
    }, 30);
    return () => clearInterval(t);
  }, [value]);
  return <>{n}</>;
}

export default function Home() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ subjects: 0, notes: 0, tests: 0 });
  const [latest, setLatest] = useState([]);

  useEffect(() => {
    Promise.allSettled([
      api.get('/subjects'),
      api.get('/notes', { params: { limit: 1 } }),
      api.get('/quizzes'),
      api.get('/notes', { params: { type: 'current-affairs', limit: 3 } }),
    ]).then(([s, n, q, ca]) => {
      setStats({
        subjects: s.value?.data.length || 0,
        notes: n.value?.data.total || 0,
        tests: q.value?.data.length || 0,
      });
      setLatest(ca.value?.data.notes || []);
    });
  }, []);

  return (
    <>
      <section className="hero text-white text-center">
        <div className="container py-5">
          <h1 className="display-4 fw-bold mt-4">
            Crack UPSC with <span style={{ color: 'var(--saffron)' }}>one smart platform</span>
          </h1>
          <p className="lead my-4 mx-auto" style={{ maxWidth: 640 }}>
            Notes, current affairs, mock tests, a study tracker and revision reminders, all in one place.
          </p>
          <div className="d-flex gap-2 justify-content-center flex-wrap mb-4">
            {user ? (
              <Link to="/dashboard" className="btn btn-saffron btn-lg">Go to Dashboard</Link>
            ) : (
              <Link to="/register" className="btn btn-saffron btn-lg">Start Preparing Free</Link>
            )}
            <Link to="/guidance" className="btn btn-outline-light btn-lg">How to Start</Link>
          </div>

          <div className="row g-3 justify-content-center pb-4">
            {[['Subjects', stats.subjects], ['Notes and articles', stats.notes], ['Tests', stats.tests]].map(([label, v]) => (
              <div className="col-4 col-md-3" key={label}>
                <div className="fs-2 fw-bold" style={{ color: 'var(--saffron)' }}><Counter value={v} /></div>
                <div className="small">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-5">
        <h3 className="text-center mb-4" style={{ color: 'var(--navy)' }}>Everything you need</h3>
        <div className="row g-4">
          {FEATURES.map((f) => (
            <div className="col-12 col-md-6 col-lg-4" key={f.title}>
              <Link to={f.to} className="text-decoration-none text-dark">
                <div className="card feature-card h-100 p-4">
                  <div style={{ fontSize: 36 }}>{f.icon}</div>
                  <h5 className="mt-2" style={{ color: 'var(--navy)' }}>{f.title}</h5>
                  <p className="text-muted mb-0">{f.text}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {latest.length > 0 && (
        <section className="container pb-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="mb-0" style={{ color: 'var(--navy)' }}>Latest Current Affairs</h3>
            <Link to="/notes?type=current-affairs">View all</Link>
          </div>
          <div className="row g-3">
            {latest.map((n) => (
              <div className="col-12 col-md-4" key={n._id}>
                <div className="card feature-card h-100 p-3">
                  <p className="text-muted small mb-1">
                    {n.subject?.icon} {n.subject?.name} · {new Date(n.createdAt).toLocaleDateString()}
                  </p>
                  <h6>{n.title}</h6>
                  <Link to={`/notes/${n._id}`} className="btn btn-outline-dark btn-sm mt-auto align-self-start">Read</Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}