import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import TestCard from '../components/TestCard';

const TABS = [
  { key: 'quiz', label: 'Quizzes' },
  { key: 'mock', label: 'Mock Tests' },
];

export default function SubjectTests() {
  const [params, setParams] = useSearchParams();
  const subjectId = params.get('subject') || '';
  const [subjects, setSubjects] = useState([]);
  const [tests, setTests] = useState([]);
  const [type, setType] = useState('quiz');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/subjects'), api.get('/quizzes', { params: { scope: 'subject' } })])
      .then(([s, q]) => { setSubjects(s.data); setTests(q.data); })
      .finally(() => setLoading(false));
  }, []);

  const count = (sid, t) => tests.filter((x) => x.subject?._id === sid && x.type === t).length;
  const withTests = subjects.filter((s) => count(s._id, 'quiz') + count(s._id, 'mock') > 0);
  const selected = subjects.find((s) => s._id === subjectId);
  const list = tests.filter((x) => x.subject?._id === subjectId && x.type === type);

  if (loading) return <div className="container py-5"><p>Loading...</p></div>;

  // Step 1: choose a subject
  if (!selected) {
    return (
      <div className="container py-5">
        <Link to="/tests" className="text-decoration-none">← Test Series</Link>
        <h2 className="mt-2 mb-1" style={{ color: 'var(--navy)' }}>Each Subject Tests</h2>
        <p className="text-muted mb-4">Choose a subject.</p>

        {withTests.length === 0 && <p>No subject tests yet.</p>}
        <div className="row g-4">
          {withTests.map((s) => (
            <div className="col-12 col-sm-6 col-lg-4" key={s._id}>
              <div className="card feature-card h-100 p-4 text-center" role="button"
                onClick={() => setParams({ subject: s._id })}>
                <div style={{ fontSize: 42 }}>{s.icon}</div>
                <h5 className="mt-2" style={{ color: 'var(--navy)' }}>{s.name}</h5>
                <p className="text-muted small mb-0">
                  {count(s._id, 'quiz')} quiz(zes) · {count(s._id, 'mock')} mock test(s)
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Step 2: tests of the chosen subject
  return (
    <div className="container py-5">
      <button className="btn btn-link p-0 text-decoration-none" onClick={() => setParams({})}>
        ← All subjects
      </button>
      <h2 className="mt-2 mb-1" style={{ color: 'var(--navy)' }}>
        {selected.icon} {selected.name} Tests
      </h2>
      <p className="text-muted mb-4">Quizzes and mock tests for {selected.name}.</p>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button key={t.key}
            className={`btn ${type === t.key ? 'btn-saffron' : 'btn-outline-dark'}`}
            onClick={() => setType(t.key)}>
            {t.label} ({count(selected._id, t.key)})
          </button>
        ))}
      </div>

      {list.length === 0 && <p>No {type === 'quiz' ? 'quizzes' : 'mock tests'} for this subject yet.</p>}
      <div className="row g-4">
        {list.map((q) => (
          <div className="col-12 col-md-6 col-lg-4" key={q._id}>
            <TestCard q={q} />
          </div>
        ))}
      </div>
    </div>
  );
}