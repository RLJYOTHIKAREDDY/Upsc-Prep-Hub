import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { localDate } from '../utils/date';

export default function Planner() {
  const today = localDate();
  const [targets, setTargets] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [tForm, setTForm] = useState({ title: '', dueDate: today });
  const [rForm, setRForm] = useState({ title: '', remindOn: today });
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const [t, r] = await Promise.all([api.get('/targets'), api.get('/reminders')]);
    setTargets(t.data);
    setReminders(r.data);
  }, []);
  useEffect(() => { load(); }, [load]);

  const flash = (t) => { setMsg(t); setTimeout(() => setMsg(''), 3500); };
  const fail = (err) => flash(err.response?.data?.message || 'Something went wrong');

  const addTarget = async (e) => {
    e.preventDefault();
    try {
      await api.post('/targets', tForm);
      setTForm({ title: '', dueDate: today });
      load();
    } catch (err) { fail(err); }
  };
  const toggleTarget = async (t) => {
    try { await api.put(`/targets/${t._id}`, { completed: !t.completed }); load(); } catch (err) { fail(err); }
  };
  const removeTarget = async (id) => {
    try { await api.delete(`/targets/${id}`); load(); } catch (err) { fail(err); }
  };

  const addReminder = async (e) => {
    e.preventDefault();
    try {
      await api.post('/reminders', rForm);
      setRForm({ title: '', remindOn: today });
      load();
    } catch (err) { fail(err); }
  };
  const toggleReminder = async (r) => {
    try { await api.put(`/reminders/${r._id}/done`, { done: !r.done }); load(); } catch (err) { fail(err); }
  };
  const removeReminder = async (id) => {
    try { await api.delete(`/reminders/${id}`); load(); } catch (err) { fail(err); }
  };

  const open = targets.filter((t) => !t.completed);
  const doneTargets = targets.filter((t) => t.completed);
  const dueNow = reminders.filter((r) => !r.done && r.remindOn <= today);
  const upcoming = reminders.filter((r) => !r.done && r.remindOn > today);
  const doneReminders = reminders.filter((r) => r.done).slice(0, 5);

  const ReminderRow = ({ r }) => (
    <li className="list-group-item d-flex justify-content-between align-items-center px-0">
      <span className="d-flex align-items-center gap-2">
        <input type="checkbox" className="form-check-input mt-0" checked={r.done}
          onChange={() => toggleReminder(r)} />
        <span className={r.done ? 'text-decoration-line-through text-muted' : ''}>
          {r.note ? <Link to={`/notes/${r.note._id}`}>{r.title}</Link> : r.title}
          <span className="text-muted small"> · {r.remindOn}</span>
        </span>
      </span>
      <button className="btn btn-outline-danger btn-sm" onClick={() => removeReminder(r._id)}>×</button>
    </li>
  );

  return (
    <div className="container py-5">
      <h2 className="mb-3" style={{ color: 'var(--navy)' }}>Planner</h2>
      {msg && <div className="alert alert-info">{msg}</div>}

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card p-3 h-100">
            <h5>🎯 Targets</h5>
            <form className="row g-2 mb-3" onSubmit={addTarget}>
              <div className="col-12 col-md-6">
                <input className="form-control" placeholder="e.g. Finish Polity chapter 5" required
                  value={tForm.title} onChange={(e) => setTForm({ ...tForm, title: e.target.value })} />
              </div>
              <div className="col-7 col-md-4">
                <input className="form-control" type="date" required value={tForm.dueDate}
                  onChange={(e) => setTForm({ ...tForm, dueDate: e.target.value })} />
              </div>
              <div className="col-5 col-md-2">
                <button className="btn btn-saffron w-100">Add</button>
              </div>
            </form>

            {open.length === 0 && <p className="text-muted">No open targets. Add one above.</p>}
            <ul className="list-group list-group-flush">
              {open.map((t) => (
                <li key={t._id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                  <span className="d-flex align-items-center gap-2">
                    <input type="checkbox" className="form-check-input mt-0" checked={false}
                      onChange={() => toggleTarget(t)} />
                    <span>
                      {t.title}
                      <span className="text-muted small"> · due {t.dueDate}</span>
                      {t.dueDate < today && <span className="badge bg-danger ms-2">Overdue</span>}
                      {t.dueDate === today && <span className="badge ms-2" style={{ background: 'var(--saffron)' }}>Today</span>}
                    </span>
                  </span>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => removeTarget(t._id)}>×</button>
                </li>
              ))}
            </ul>

            {doneTargets.length > 0 && (
              <>
                <h6 className="mt-4 text-muted">Completed ({doneTargets.length})</h6>
                <ul className="list-group list-group-flush">
                  {doneTargets.slice(0, 5).map((t) => (
                    <li key={t._id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                      <span className="d-flex align-items-center gap-2">
                        <input type="checkbox" className="form-check-input mt-0" checked readOnly
                          onClick={() => toggleTarget(t)} />
                        <span className="text-decoration-line-through text-muted">{t.title}</span>
                      </span>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => removeTarget(t._id)}>×</button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card p-3 h-100">
            <h5>🔁 Revision Reminders</h5>
            <form className="row g-2 mb-3" onSubmit={addReminder}>
              <div className="col-12 col-md-6">
                <input className="form-control" placeholder="Custom reminder" required
                  value={rForm.title} onChange={(e) => setRForm({ ...rForm, title: e.target.value })} />
              </div>
              <div className="col-7 col-md-4">
                <input className="form-control" type="date" required value={rForm.remindOn}
                  onChange={(e) => setRForm({ ...rForm, remindOn: e.target.value })} />
              </div>
              <div className="col-5 col-md-2">
                <button className="btn btn-saffron w-100">Add</button>
              </div>
            </form>

            <h6 className="text-danger">Due now ({dueNow.length})</h6>
            {dueNow.length === 0 && <p className="text-muted small">Nothing due. Well done!</p>}
            <ul className="list-group list-group-flush mb-3">
              {dueNow.map((r) => <ReminderRow key={r._id} r={r} />)}
            </ul>

            <h6>Upcoming ({upcoming.length})</h6>
            {upcoming.length === 0 && (
              <p className="text-muted small">
                Open any note and click <strong>Schedule revision</strong> to add reminders.
              </p>
            )}
            <ul className="list-group list-group-flush mb-3">
              {upcoming.map((r) => <ReminderRow key={r._id} r={r} />)}
            </ul>

            {doneReminders.length > 0 && (
              <>
                <h6 className="text-muted">Recently done</h6>
                <ul className="list-group list-group-flush">
                  {doneReminders.map((r) => <ReminderRow key={r._id} r={r} />)}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}