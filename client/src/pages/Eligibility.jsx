import { useState } from 'react';
import { CATEGORIES, checkEligibility } from '../utils/eligibility';

const thisYear = new Date().getFullYear();
const YEARS = Array.from({ length: 9 }, (_, i) => thisYear + 1 + i);

export default function Eligibility() {
  const [form, setForm] = useState({ dob: '', categoryKey: 'general', attemptsUsed: 0, targetYear: YEARS[0] });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setError('');
    const dob = new Date(form.dob);
    if (!form.dob || isNaN(dob) || dob > new Date()) return setError('Enter a valid date of birth.');
    const used = Number(form.attemptsUsed);
    if (!Number.isInteger(used) || used < 0 || used > 20) return setError('Attempts used must be a whole number from 0 to 20.');
    setResult(checkEligibility({
      dob: form.dob, categoryKey: form.categoryKey, attemptsUsed: used, targetYear: Number(form.targetYear),
    }));
  };

  return (
    <div className="container py-5" style={{ maxWidth: 760 }}>
      <h2 style={{ color: 'var(--navy)' }}>Eligibility and Age Calculator</h2>
      <p className="text-muted">
        UPSC counts your age on <strong>1 August</strong> of the exam year, not on the exam date.
      </p>

      <div className="card p-4 mb-4">
        <form onSubmit={submit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Date of birth</label>
              <input type="date" className="form-control" value={form.dob} onChange={set('dob')} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Category</label>
              <select className="form-select" value={form.categoryKey} onChange={set('categoryKey')}>
                {CATEGORIES.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label">Attempts already used</label>
              <input type="number" min="0" max="20" className="form-control"
                value={form.attemptsUsed} onChange={set('attemptsUsed')} />
              <div className="form-text">Appearing in the Prelims counts as an attempt.</div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Target exam year</label>
              <select className="form-select" value={form.targetYear} onChange={set('targetYear')}>
                {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <div className="col-12">
              <button className="btn btn-saffron">Check Eligibility</button>
            </div>
          </div>
        </form>
        {error && <div className="alert alert-danger mt-3 mb-0">{error}</div>}
      </div>

      {result && (
        <div className={`alert ${result.eligible ? 'alert-success' : 'alert-danger'}`}>
          <h5 className="mb-2">
            {result.eligible ? `✅ You meet the age and attempt limits for ${form.targetYear}` : '❌ Not eligible for that year'}
          </h5>
          <p className="mb-1">
            Age on 1 August {form.targetYear}: <strong>{result.age.years} years, {result.age.months} months, {result.age.days} days</strong>
          </p>
          <p className="mb-1">Limit for {result.cat.label}: at least 21 and below {result.cat.limit}.</p>
          <p className="mb-1">
            Attempts left: <strong>{result.attemptsLeft === Infinity ? 'Unlimited (within the age limit)' : result.attemptsLeft}</strong>
          </p>
          {!result.eligible && <p className="mb-1">Reason: {result.reason}</p>}
          {result.years.length > 0 && (
            <p className="mb-0">Years you can still appear in: <strong>{result.years.join(', ')}</strong></p>
          )}
        </div>
      )}

      <p className="small text-muted">
        This tool covers the main category limits only. Relaxations for ex-servicemen, defence personnel and
        other cases are not included. Educational qualification, nationality and medical standards also apply.
        Always confirm with the official notification on upsc.gov.in before applying.
      </p>
    </div>
  );
}