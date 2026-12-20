import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const fmt = (s) => {
  const n = Math.max(0, s);
  return `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
};

export default function TakeQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [current, setCurrent] = useState(0);
  const [started, setStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const startedAt = useRef(0);
  const answersRef = useRef([]);
  const submittedRef = useRef(false);

  useEffect(() => {
    api.get(`/quizzes/${id}`)
      .then((res) => {
        setQuiz(res.data);
        setAnswers(Array(res.data.questions.length).fill(null));
      })
      .catch(() => setError('Could not load this test'));
  }, [id]);

  useEffect(() => { answersRef.current = answers; }, [answers]);

  const start = () => {
    startedAt.current = Date.now();
    setSecondsLeft(quiz.durationMinutes * 60);
    setStarted(true);
  };

  const submit = async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    try {
      const timeTaken = Math.round((Date.now() - startedAt.current) / 1000);
      const { data } = await api.post(`/quizzes/${id}/submit`, {
        answers: answersRef.current,
        timeTaken,
      });
      navigate(`/results/${data.resultId}`, { replace: true });
    } catch (err) {
      submittedRef.current = false;
      setSubmitting(false);
      setError(err.response?.data?.message || 'Submit failed, try again');
    }
  };

  useEffect(() => {
    if (!started) return;
    const t = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [started]);

  useEffect(() => {
    if (started && secondsLeft <= 0) submit(); // auto-submit when time is over
  }, [started, secondsLeft]);

  const choose = (i) => {
    const next = [...answers];
    next[current] = next[current] === i ? null : i; // click again to clear
    setAnswers(next);
  };

  const handleSubmit = () => {
    const left = answers.filter((a) => a === null).length;
    const msg = left ? `${left} question(s) are unanswered. Submit anyway?` : 'Submit your test?';
    if (window.confirm(msg)) submit();
  };

  if (error && !quiz) return <div className="container py-5"><p>{error}</p></div>;
  if (!quiz) return <div className="container py-5"><p>Loading...</p></div>;

  if (!started) {
    return (
      <div className="container py-5" style={{ maxWidth: 640 }}>
        <div className="card p-4">
          <h3 style={{ color: 'var(--navy)' }}>{quiz.title}</h3>
          <ul className="mt-3">
            <li>{quiz.questions.length} questions</li>
            <li>{quiz.durationMinutes} minutes (the test submits automatically when time ends)</li>
            <li>
              {quiz.negativeMarking > 0
                ? `Each wrong answer loses ${quiz.negativeMarking} mark`
                : 'No negative marking'}
            </li>
            <li>Click a selected option again to clear it</li>
          </ul>
          <button className="btn btn-saffron btn-lg" onClick={start}>Start Now</button>
        </div>
      </div>
    );
  }

  const q = quiz.questions[current];

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0" style={{ color: 'var(--navy)' }}>{quiz.title}</h5>
        <span className={`badge fs-6 ${secondsLeft < 60 ? 'bg-danger' : ''}`}
          style={secondsLeft < 60 ? {} : { background: 'var(--navy)' }}>
          ⏱ {fmt(secondsLeft)}
        </span>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-3">
        <div className="col-lg-8">
          <div className="card p-4">
            <p className="text-muted small">Question {current + 1} of {quiz.questions.length}</p>
            <h5 className="mb-3" style={{ whiteSpace: 'pre-wrap' }}>{q.text}</h5>
            {q.options.map((opt, i) => (
              <button key={i}
                className={`btn text-start mb-2 ${answers[current] === i ? 'btn-saffron' : 'btn-outline-dark'}`}
                onClick={() => choose(i)}>
                <strong>{String.fromCharCode(65 + i)}.</strong> {opt}
              </button>
            ))}
            <div className="d-flex justify-content-between mt-3">
              <button className="btn btn-outline-dark" disabled={current === 0}
                onClick={() => setCurrent(current - 1)}>Previous</button>
              {current < quiz.questions.length - 1 ? (
                <button className="btn btn-dark" onClick={() => setCurrent(current + 1)}>Next</button>
              ) : (
                <button className="btn btn-success" disabled={submitting} onClick={handleSubmit}>
                  {submitting ? 'Submitting...' : 'Submit Test'}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card p-3">
            <h6>Questions</h6>
            <div className="d-flex flex-wrap gap-2 mb-3">
              {quiz.questions.map((_, i) => (
                <button key={i}
                  className={`btn btn-sm ${i === current ? 'btn-dark' : answers[i] !== null ? 'btn-saffron' : 'btn-outline-secondary'}`}
                  style={{ width: 40 }} onClick={() => setCurrent(i)}>{i + 1}</button>
              ))}
            </div>
            <button className="btn btn-success w-100" disabled={submitting} onClick={handleSubmit}>
              Submit Test
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}