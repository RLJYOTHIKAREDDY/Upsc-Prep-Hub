import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function NoteDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/notes/${id}`)
      .then((res) => setNote(res.data))
      .catch(() => setError('Note not found'));

    if (user) {
      api.get('/bookmarks').then((res) =>
        setSaved(res.data.some((b) => b.note._id === id))
      );
    }
  }, [id, user]);

  const toggleBookmark = async () => {
    if (!user) return navigate('/login');
    const { data } = await api.post(`/bookmarks/${id}`);
    setSaved(data.bookmarked);
  };

  if (error) return <div className="container py-5"><p>{error}</p></div>;
  if (!note) return <div className="container py-5"><p>Loading...</p></div>;

  return (
    <div className="container py-5" style={{ maxWidth: 800 }}>
      <Link to="/notes" className="text-decoration-none">← Back to notes</Link>
      <div className="card p-4 mt-3">
        <p className="text-muted small mb-1">
          {note.subject?.icon} {note.subject?.name} · {new Date(note.createdAt).toLocaleDateString()}
        </p>
        <div className="d-flex justify-content-between align-items-start gap-3">
          <h2 style={{ color: 'var(--navy)' }}>{note.title}</h2>
          <button className={`btn ${saved ? 'btn-saffron' : 'btn-outline-dark'}`}
            onClick={toggleBookmark}>
            {saved ? '★ Saved' : '☆ Bookmark'}
          </button>
        </div>
        <hr />
        <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>{note.content}</div>
      </div>
    </div>
  );
}