import { Link } from 'react-router-dom';

const LABEL = { quiz: 'Quiz', mock: 'Mock Test', 'previous-paper': 'Previous Paper' };

export default function TestCard({ q }) {
  return (
    <div className="card h-100 p-3">
      <span className="badge mb-2 align-self-start" style={{ background: 'var(--navy)' }}>
        {LABEL[q.type]}{q.year ? ` · ${q.year}` : ''}
      </span>
      <h5>{q.title}</h5>
      {q.subject && <p className="text-muted small mb-1">{q.subject.icon} {q.subject.name}</p>}
      <p className="small mb-3">
        {q.questionCount} questions · {q.durationMinutes} min
        {q.negativeMarking > 0 && ` · −${q.negativeMarking} per wrong`}
      </p>
      <Link to={`/tests/${q._id}`} className="btn btn-saffron mt-auto">Start Test</Link>
    </div>
  );
}