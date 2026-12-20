import { useEffect, useState } from 'react';
import api from '../services/api';

const empty = { title: '', url: '', description: '', category: 'youtube', subject: '' };

export default function AdminResources() {
  const [items, setItems] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const [r, s] = await Promise.all([api.get('/resources'), api.get('/subjects')]);
    setItems(r.data);
    setSubjects(s.data);
  };
  useEffect(() => { load(); }, []);

  const flash = (t) => { setMsg(t); setTimeout(() => setMsg(''), 3000); };

  const add = async (e) => {
    e.preventDefault();
    try {
      const body = { ...form };
      if (!body.subject) delete body.subject;
      await api.post('/resources', body);
      setForm(empty);
      flash('Resource added');
      load();
    } catch (err) {
      flash(err.response?.data?.message || 'Failed');
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this resource?')) return;
    await api.delete(`/resources/${id}`);
    flash('Deleted');
    load();
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="container py-5">
      <h2 className="mb-3" style={{ color: 'var(--navy)' }}>Manage Resources</h2>
      {msg && <div className="alert alert-info">{msg}</div>}

      <div className="card p-3 mb-4">
        <form onSubmit={add}>
          <div className="row g-2">
            <div className="col-md-6">
              <input className="form-control" placeholder="Title" required
                value={form.title} onChange={set('title')} />
            </div>
            <div className="col-md-6">
              <input className="form-control" placeholder="https://..." required
                value={form.url} onChange={set('url')} />
            </div>
            <div className="col-md-4">
              <select className="form-select" value={form.category} onChange={set('category')}>
                <option value="youtube">YouTube</option>
                <option value="news">News</option>
                <option value="practice">Practice</option>
                <option value="guidance">Guidance</option>
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select" value={form.subject} onChange={set('subject')}>
                <option value="">No subject (general)</option>
                {subjects.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
              </select>
            </div>
            <div className="col-md-4">
              <button className="btn btn-saffron w-100">Add Resource</button>
            </div>
            <div className="col-12">
              <input className="form-control" placeholder="Short description"
                value={form.description} onChange={set('description')} />
            </div>
          </div>
        </form>
      </div>

      <div className="card p-3">
        <h5>All Resources ({items.length})</h5>
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead><tr><th>Title</th><th>Category</th><th>Link</th><th></th></tr></thead>
            <tbody>
              {items.map((r) => (
                <tr key={r._id}>
                  <td>{r.title}</td>
                  <td>{r.category}</td>
                  <td><a href={r.url} target="_blank" rel="noopener noreferrer">Open</a></td>
                  <td className="text-end">
                    <button className="btn btn-outline-danger btn-sm"
                      onClick={() => remove(r._id)}>Delete</button>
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