import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Bookmarks() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/bookmarks')
      .then((res) => setItems(res.data))
      .finally(() => setLoading(false));
  }, []);

  const remove = async (noteId) => {
    await api.post(`/bookmarks/${noteId}`); // toggle removes it
    setItems(items.filter((b) => b.note._id !== noteId));
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4" style={{ color: 'var(--navy)' }}>My Bookmarks</h2>
      {loading && <p>Loading...</p>}
      {!loading && items.length === 0 && (
        <p>No bookmarks yet. Open a note and click Bookmark.</p>
      )}
      <div className="row g-3">
        {items.map((b) => (
          <div className="col-12 col-md-6" key={b._id}>
            <div className="card p-3">
              <h5>{b.note.title}</h5>
              <p className="text-muted small">{b.note.subject?.icon} {b.note.subject?.name}</p>
              <div className="d-flex gap-2">
                <Link to={`/notes/${b.note._id}`} className="btn btn-outline-dark btn-sm">Read</Link>
                <button className="btn btn-outline-danger btn-sm"
                  onClick={() => remove(b.note._id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}