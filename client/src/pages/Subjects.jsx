import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/subjects')
      .then((res) => setSubjects(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container py-5">
      <h2 className="mb-1" style={{ color: 'var(--navy)' }}>Study Materials</h2>
      <p className="text-muted mb-4">Choose a subject to read notes and current affairs.</p>

      <Link to="/notes" className="btn btn-outline-dark mb-4">View all notes</Link>

      {loading && <p>Loading...</p>}
      {!loading && subjects.length === 0 && <p>No subjects yet. Ask the admin to add some.</p>}

      <div className="row g-4">
        {subjects.map((s) => (
          <div className="col-12 col-sm-6 col-lg-4" key={s._id}>
            <Link to={`/notes?subject=${s._id}`} className="text-decoration-none text-dark">
              <div className="card h-100 p-4 text-center">
                <div style={{ fontSize: 42 }}>{s.icon}</div>
                <h5 className="mt-2" style={{ color: 'var(--navy)' }}>{s.name}</h5>
                <p className="text-muted small mb-0">{s.description}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}