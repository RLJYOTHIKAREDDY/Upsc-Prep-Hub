import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Admin() {
  const [subjects, setSubjects] = useState([]);
  const [notes, setNotes] = useState([]);
  const [msg, setMsg] = useState('');
  const [subjectForm, setSubjectForm] = useState({ name: '', description: '', icon: '📚' });
  const [noteForm, setNoteForm] = useState({ title: '', content: '', subject: '', type: 'note' });

  const load = async () => {
    const [s, n] = await Promise.all([
      api.get('/subjects'),
      api.get('/notes', { params: { limit: 50 } }),
    ]);
    setSubjects(s.data);
    setNotes(n.data.notes);
  };

  useEffect(() => { load(); }, []);

  const flash = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(''), 3000);
  };

  const addSubject = async (e) => {
    e.preventDefault();
    try {
      await api.post('/subjects', subjectForm);
      setSubjectForm({ name: '', description: '', icon: '📚' });
      flash('Subject added');
      load();
    } catch (err) {
      flash(err.response?.data?.message || 'Failed');
    }
  };

  const addNote = async (e) => {
    e.preventDefault();
    try {
      await api.post('/notes', noteForm);
      setNoteForm({ title: '', content: '', subject: '', type: 'note' });
      flash('Note added');
      load();
    } catch (err) {
      flash(err.response?.data?.message || 'Failed');
    }
  };

  const deleteNote = async (id) => {
    if (!window.confirm('Delete this note?')) return;
    await api.delete(`/notes/${id}`);
    flash('Note deleted');
    load();
  };

  return (
    <div className="container py-5">
      <h2 className="mb-3" style={{ color: 'var(--navy)' }}>Admin Panel</h2>
      {msg && <div className="alert alert-info">{msg}</div>}

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card p-3">
            <h5>Add Subject</h5>
            <form onSubmit={addSubject}>
              <input className="form-control mb-2" placeholder="Name (e.g. History)"
                value={subjectForm.name} required
                onChange={(e) => setSubjectForm({ ...subjectForm, name: e.target.value })} />
              <input className="form-control mb-2" placeholder="Description"
                value={subjectForm.description}
                onChange={(e) => setSubjectForm({ ...subjectForm, description: e.target.value })} />
              <input className="form-control mb-2" placeholder="Icon (emoji)"
                value={subjectForm.icon}
                onChange={(e) => setSubjectForm({ ...subjectForm, icon: e.target.value })} />
              <button className="btn btn-saffron w-100">Add Subject</button>
            </form>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card p-3">
            <h5>Add Note / Current Affairs</h5>
            <form onSubmit={addNote}>
              <input className="form-control mb-2" placeholder="Title" required
                value={noteForm.title}
                onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })} />
              <div className="row g-2 mb-2">
                <div className="col-md-6">
                  <select className="form-select" required value={noteForm.subject}
                    onChange={(e) => setNoteForm({ ...noteForm, subject: e.target.value })}>
                    <option value="">Select subject</option>
                    {subjects.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
                  </select>
                </div>
                <div className="col-md-6">
                  <select className="form-select" value={noteForm.type}
                    onChange={(e) => setNoteForm({ ...noteForm, type: e.target.value })}>
                    <option value="note">Note</option>
                    <option value="current-affairs">Current Affairs</option>
                  </select>
                </div>
              </div>
              <textarea className="form-control mb-2" rows="6" placeholder="Content" required
                value={noteForm.content}
                onChange={(e) => setNoteForm({ ...noteForm, content: e.target.value })} />
              <button className="btn btn-saffron">Add Note</button>
            </form>
          </div>
        </div>
      </div>

      <div className="card p-3 mt-4">
        <h5>All Notes ({notes.length})</h5>
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead><tr><th>Title</th><th>Subject</th><th>Type</th><th></th></tr></thead>
            <tbody>
              {notes.map((n) => (
                <tr key={n._id}>
                  <td>{n.title}</td>
                  <td>{n.subject?.name}</td>
                  <td>{n.type}</td>
                  <td className="text-end">
                    <button className="btn btn-outline-danger btn-sm"
                      onClick={() => deleteNote(n._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}