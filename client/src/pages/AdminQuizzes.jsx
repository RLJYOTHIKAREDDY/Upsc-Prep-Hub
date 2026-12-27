import { useEffect, useState } from 'react';
import api from '../services/api';

const SAMPLE = JSON.stringify([
  {
    text: 'Which Article abolishes untouchability?',
    options: ['Article 14', 'Article 15', 'Article 17', 'Article 21'],
    correctIndex: 2,
    explanation: 'Article 17 abolishes untouchability.',
  },
], null, 2);

const empty = {
  title: '', type: 'quiz', scope: 'all', subject: '', year: '',
  durationMinutes: 30, negativeMarking: 0.33, questions: '',
};

const SCOPE_LABEL = { all: 'All subjects', subject: 'Each subject' };

export default function AdminQuizzes() {
  const [items, setItems] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const [q, s] = await Promise.all([api.get('/quizzes'), api.get('/subjects')]);
    setItems(q.data);
    setSubjects(s.data);
  };
  useEffect(() => { load(); }, []);

  const flash = (t) => { setMsg(t); setTimeout(() => setMsg(''), 4000); };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const isPaper = form.type === 'previous-paper';
  const scope = isPaper ? 'all' : form.scope;

  const add = async (e) => {
    e.preventDefault();
    let questions;
    try {
      questions = JSON.parse(form.questions);
    } catch {
      return flash('Questions JSON is not valid. Check commas and quotes.');
    }
    if (scope === 'subject' && !form.subject) return flash('Choose a subject for an each-subject test.');

    const body = {
      title: form.title,
      type: form.type,
      scope,
      durationMinutes: Number(form.durationMinutes),
      negativeMarking: Number(form.negativeMarking),
      questions,
    };
    if (scope === 'subject') body.subject = form.subject;
    if (form.year) body.year = Number(form.year);

    try {
      await api.post('/quizzes', body);
      setForm(empty);
      flash('Test added');
      load();
    } catch (err) {
      flash(err.response?.data?.message || 'Failed');
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this test?')) return;
    await api.delete(`/quizzes/${id}`);
    flash('Deleted');
    load();
  };

  return (
    <div className="container py-5">
      <h2 className="mb-3" style={{ color: 'var(--navy)' }}>Manage Tests</h2>
      {msg && <div className="alert alert-info">{msg}</div>}

      <div className="card p-3 mb-4">
        <form onSubmit={add}>
          <div className="row g-2">
            <div className="col-md-4">
              <input className="form-control" placeholder="Title" required
                value={form.title} onChange={set('title')} />
            </div>
            <div className="col-md-2">
              <select className="form-select" value={form.type} onChange={set('type')}>
                <option value="quiz">Quiz</option>
                <option value="mock">Mock Test</option>
                <option value="previous-paper">Previous Paper</option>
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select" value={scope} disabled={isPaper} onChange={set('scope')}>
                <option value="all">All subjects</option>
                <option value="subject">Each subject (one subject)</option>
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select" value={form.subject}
                disabled={scope !== 'subject'} onChange={set('subject')}>
                <option value="">Select subject</option>
                {subjects.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
              </select>
            </div>
            <div className="col-md-4">
              <input className="form-control" type="number" placeholder="Year (previous papers)"
                value={form.year} onChange={set('year')} />
            </div>
            <div className="col-md-4">
              <input className="form-control" type="number" min="1" placeholder="Duration (minutes)"
                value={form.durationMinutes} onChange={set('durationMinutes')} />
            </div>
            <div className="col-md-4">
              <input className="form-control" type="number" step="0.01" min="0"
                placeholder="Negative marks per wrong (e.g. 0.33)"
                value={form.negativeMarking} onChange={set('negativeMarking')} />
            </div>
            <div className="col-12">
              <textarea className="form-control" rows="10" required
                placeholder="Paste the questions JSON here"
                value={form.questions} onChange={set('questions')} />
              <button type="button" className="btn btn-link p-0 mt-1"
                onClick={() => setForm({ ...form, questions: SAMPLE })}>
                Fill sample format
              </button>
            </div>
            <div className="col-12">
              <button className="btn btn-saffron">Add Test</button>
            </div>
          </div>
        </form>
      </div>

      <div className="card p-3">
        <h5>All Tests ({items.length})</h5>
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr><th>Title</th><th>Type</th><th>Section</th><th>Questions</th><th>Time</th><th></th></tr>
            </thead>
            <tbody>
              {items.map((q) => (
                <tr key={q._id}>
                  <td>{q.title}</td>
                  <td>{q.type}{q.year ? ` ${q.year}` : ''}</td>
                  <td>{q.scope === 'subject' ? q.subject?.name || 'Subject' : SCOPE_LABEL.all}</td>
                  <td>{q.questionCount}</td>
                  <td>{q.durationMinutes} min</td>
                  <td className="text-end">
                    <button className="btn btn-outline-danger btn-sm" onClick={() => remove(q._id)}>Delete</button>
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