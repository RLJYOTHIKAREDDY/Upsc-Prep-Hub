import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';

export default function Notes() {
  const [params, setParams] = useSearchParams();
  const subject = params.get('subject') || '';
  const type = params.get('type') || '';

  const [searchText, setSearchText] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ notes: [], pages: 1, total: 0 });
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/subjects').then((res) => setSubjects(res.data));
  }, []);

  useEffect(() => {
    setLoading(true);
    api.get('/notes', { params: { subject, type, search: query, page, limit: 9 } })
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, [subject, type, query, page]);

  const setFilter = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
    setPage(1);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(searchText);
    setPage(1);
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4" style={{ color: 'var(--navy)' }}>Notes and Current Affairs</h2>

      <div className="row g-2 mb-4">
        <div className="col-md-4">
          <select className="form-select" value={subject}
            onChange={(e) => setFilter('subject', e.target.value)}>
            <option value="">All subjects</option>
            {subjects.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={type}
            onChange={(e) => setFilter('type', e.target.value)}>
            <option value="">All types</option>
            <option value="note">Notes</option>
            <option value="current-affairs">Current Affairs</option>
          </select>
        </div>
        <form className="col-md-5 d-flex gap-2" onSubmit={handleSearch}>
          <input className="form-control" placeholder="Search by title"
            value={searchText} onChange={(e) => setSearchText(e.target.value)} />
          <button className="btn btn-saffron">Search</button>
        </form>
      </div>

      {loading && <p>Loading...</p>}
      {!loading && data.notes.length === 0 && <p>No notes found.</p>}

      <div className="row g-4">
        {data.notes.map((n) => (
          <div className="col-12 col-md-6 col-lg-4" key={n._id}>
            <div className="card h-100 p-3">
              <span className="badge mb-2 align-self-start"
                style={{ background: n.type === 'note' ? 'var(--navy)' : 'var(--saffron)' }}>
                {n.type === 'note' ? 'Note' : 'Current Affairs'}
              </span>
              <h5>{n.title}</h5>
              <p className="text-muted small">
                {n.subject?.icon} {n.subject?.name} · {new Date(n.createdAt).toLocaleDateString()}
              </p>
              <Link to={`/notes/${n._id}`} className="btn btn-outline-dark mt-auto">Read</Link>
            </div>
          </div>
        ))}
      </div>

      {data.pages > 1 && (
        <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
          <button className="btn btn-outline-dark" disabled={page <= 1}
            onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page} of {data.pages}</span>
          <button className="btn btn-outline-dark" disabled={page >= data.pages}
            onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}