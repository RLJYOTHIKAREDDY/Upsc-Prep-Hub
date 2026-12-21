import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { localDate } from '../utils/date';

export default function NoteDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');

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

  const scheduleRevision = async () => {
    if (!user) return navigate('/login');
    try {
      const { data } = await api.post('/reminders/schedule', { note: id, today: localDate() });
      setMsg(`Revision scheduled on ${data.dates.join(', ')}`);
    } catch (err) {
      setMsg(err.response?.data?.message || 'Could not schedule');
    }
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
        <div className="d-flex justify-content-between align-items-start gap-3 flex-wrap">
          <h2 style={{ color: 'var(--navy)' }}>{note.title}</h2>
          <div className="d-flex gap-2 flex-wrap">
            <button className={`btn ${saved ? 'btn-saffron' : 'btn-outline-dark'}`}
              onClick={toggleBookmark}>
              {saved ? '★ Saved' : '☆ Bookmark'}
            </button>
            <button className="btn btn-outline-dark" onClick={scheduleRevision}>
              🔁 Schedule revision
            </button>
          </div>
        </div>
        {msg && <div className="alert alert-info mt-3 mb-0">{msg}</div>}
        <hr />
        <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>{note.content}</div>
      </div>
    </div>
  );
}