import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import { localDate, hm, clock } from '../utils/date';

const KEY = 'studyTimer';

export default function StudyTimer() {
  const [subjects, setSubjects] = useState([]);
  const [summary, setSummary] = useState(null);
  const [recent, setRecent] = useState([]);
  const [subject, setSubject] = useState('');
  const [running, setRunning] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; }
  });
  const [elapsed, setElapsed] = useState(0);
  const [manual, setManual] = useState({ minutes: '', date: localDate(), subject: '' });
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const [s, r] = await Promise.all([
      api.get('/study/summary', { params: { today: localDate() } }),
      api.get('/study/recent'),
    ]);
    setSummary(s.data);
    setRecent(r.data);
  }, []);

  useEffect(() => {
    api.get('/subjects').then((res) => setSubjects(res.data));
    load();
  }, [load]);

  // The timer uses the start time, so it stays correct after a refresh
  useEffect(() => {
    if (!running) { setElapsed(0); return; }
    const tick = () => setElapsed(Math.floor((Date.now() - running.startedAt) / 1000));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [running]);

  const flash = (t) => { setMsg(t); setTimeout(() => setMsg(''), 4000); };

  const start = () => {
    const r = { startedAt: Date.now(), subject };
    localStorage.setItem(KEY, JSON.stringify(r));
    setRunning(r);
  };

  const stop = async () => {
    const seconds = Math.min(Math.floor((Date.now() - running.startedAt) / 1000), 43200);
    const clear = () => { localStorage.removeItem(KEY); setRunning(null); };

    if (seconds < 60) {
      clear();
      return flash('Session was under 1 minute, so it was not saved.');
    }
    try {
      const body = { seconds, date: localDate(new Date(running.startedAt)) };
      if (running.subject) body.subject = running.subject;
      await api.post('/study', body);
      clear();
      flash(`Saved ${hm(seconds)} of study time`);
      load();
    } catch (err) {
      flash(err.response?.data?.message || 'Could not save. The timer is still running, try again.');
    }
  };

  const discard = () => {
    if (!window.confirm('Discard this session without saving?')) return;
    localStorage.removeItem(KEY);
    setRunning(null);
  };

  const addManual = async (e) => {
    e.preventDefault();
    const minutes = Number(manual.minutes);
    if (!(minutes >= 1 && minutes <= 720)) return flash('Enter minutes between 1 and 720');
    try {
      const body = { seconds: Math.round(minutes * 60), date: manual.date };
      if (manual.subject) body.subject = manual.subject;
      await api.post('/study', body);
      setManual({ minutes: '', date: localDate(), subject: '' });
      flash('Session added');
      load();
    } catch (err) {
      flash(err.response?.data?.message || 'Failed');
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this session?')) return;
    await api.delete(`/study/${id}`);
    load();
  };

  const stat = (label, value, color) => (
    <div className="col-6 col-md-3">
      <div className="card p-3 text-center h-100">
        <div className="fs-3 fw-bold" style={{ color }}>{value}</div>
        <div className="text-muted small">{label}</div>
      </div>
    </div>
  );

  const max = summary ? Math.max(...summary.last7.map((d) => d.seconds), 1) : 1;

  return (
    <div className="container py-5">
      <h2 className="mb-3" style={{ color: 'var(--navy)' }}>Study Timer</h2>
      {msg && <div className="alert alert-info">{msg}</div>}

      <div className="card p-4 mb-4 text-center">
        <div style={{ fontSize: 56, fontWeight: 700, color: 'var(--navy)', fontVariantNumeric: 'tabular-nums' }}>
          {clock(elapsed)}
        </div>
        {!running ? (
          <div className="d-flex flex-wrap gap-2 justify-content-center mt-2">
            <select className="form-select" style={{ maxWidth: 240 }} value={subject}
              onChange={(e) => setSubject(e.target.value)}>
              <option value="">Subject (optional)</option>
              {subjects.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
            <button className="btn btn-saffron btn-lg px-5" onClick={start}>▶ Start Studying</button>
          </div>
        ) : (
          <div className="d-flex gap-2 justify-content-center mt-2">
            <button className="btn btn-success btn-lg px-5" onClick={stop}>■ Stop and Save</button>
            <button className="btn btn-outline-danger" onClick={discard}>Discard</button>
          </div>
        )}
        <p className="text-muted small mt-3 mb-0">
          The timer keeps counting even if you refresh or close this tab. Sessions under 1 minute are not saved.
        </p>
      </div>

      {summary && (
        <>
          <div className="row g-3 mb-4">
            {stat('Today', hm(summary.todaySeconds), 'var(--navy)')}
            {stat('This month', hm(summary.monthSeconds), 'var(--navy)')}
            {stat('🔥 Current streak', `${summary.currentStreak} day${summary.currentStreak === 1 ? '' : 's'}`, 'var(--saffron)')}
            {stat('Longest streak', `${summary.longestStreak} day${summary.longestStreak === 1 ? '' : 's'}`, '#198754')}
          </div>
          <p className="text-muted small">
            Total: {hm(summary.totalSeconds)} across {summary.activeDays} study day(s).
          </p>

          <div className="card p-3 mb-4">
            <h5>Last 7 days</h5>
            <div className="d-flex align-items-end justify-content-between gap-2" style={{ height: 160 }}>
              {summary.last7.map((d) => (
                <div key={d.date} className="text-center flex-fill">
                  <div className="small text-muted">{d.seconds ? hm(d.seconds) : ''}</div>
                  <div style={{
                    height: `${Math.max((d.seconds / max) * 100, d.seconds ? 4 : 1)}px`,
                    background: d.seconds ? 'var(--saffron)' : '#ddd',
                    borderRadius: 4,
                  }} />
                  <div className="small mt-1">
                    {new Date(`${d.date}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short' })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card p-3">
            <h5>Add a session manually</h5>
            <form onSubmit={addManual}>
              <input className="form-control mb-2" type="number" min="1" max="720"
                placeholder="Minutes studied" value={manual.minutes}
                onChange={(e) => setManual({ ...manual, minutes: e.target.value })} required />
              <input className="form-control mb-2" type="date" max={localDate()} value={manual.date}
                onChange={(e) => setManual({ ...manual, date: e.target.value })} required />
              <select className="form-select mb-2" value={manual.subject}
                onChange={(e) => setManual({ ...manual, subject: e.target.value })}>
                <option value="">Subject (optional)</option>
                {subjects.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
              </select>
              <button className="btn btn-saffron w-100">Add Session</button>
            </form>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card p-3">
            <h5>Recent sessions</h5>
            {recent.length === 0 && <p className="text-muted mb-0">No sessions yet. Start the timer above.</p>}
            <ul className="list-group list-group-flush">
              {recent.map((s) => (
                <li key={s._id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                  <span>
                    <strong>{hm(s.seconds)}</strong>
                    <span className="text-muted small"> · {s.date}
                      {s.subject && ` · ${s.subject.icon} ${s.subject.name}`}
                    </span>
                  </span>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => remove(s._id)}>Delete</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}