import { Accordion } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const STEPS = [
  { t: 'Understand the exam', d: 'Learn the three stages: Prelims, Mains and Interview. Read the official notification on upsc.gov.in.' },
  { t: 'Check your eligibility', d: 'Use the Eligibility Calculator for age and attempts, and confirm graduation and other conditions.' },
  { t: 'Read the syllabus', d: 'Print the syllabus and tick topics off as you finish them. Everything you study should map to it.' },
  { t: 'Build a base', d: 'Start with NCERT books, then standard reference books for each subject. Make short notes.' },
  { t: 'Follow current affairs daily', d: 'Read one newspaper and official sources like PIB every day. Save key points here as notes.' },
  { t: 'Practice and revise', d: 'Take quizzes and mock tests, review every mistake, and revise on a fixed schedule.' },
];

const FAQS = [
  { q: 'When is my age counted?', a: 'On 1 August of the exam year, even though Prelims happens earlier. Use the Eligibility Calculator.' },
  { q: 'What counts as an attempt?', a: 'Appearing in the Prelims counts as an attempt. Applying but not appearing does not. Confirm the exact rule in the official notification.' },
  { q: 'Is negative marking there in Prelims?', a: 'Yes. One-third of the marks of a question are deducted for each wrong answer. Our mock tests can use the same rule.' },
  { q: 'What qualification do I need?', a: 'A degree from a recognised university or an equivalent qualification. Final-year students can apply under the conditions in the notification.' },
  { q: 'How many stages are there?', a: 'Three: Prelims (screening), Mains (written, merit-based) and Interview (personality test). See the Exam Pattern page.' },
  { q: 'Where do I get official information?', a: 'Only from upsc.gov.in. Coaching websites help, but dates and rules can change, so verify there.' },
  { q: 'How do I use this platform best?', a: 'Read notes, bookmark key points, schedule revision on notes, practice tests weekly, and use the Study Timer to build a daily streak.' },
];

export default function Guidance() {
  return (
    <div className="container py-5" style={{ maxWidth: 900 }}>
      <h2 style={{ color: 'var(--navy)' }}>How to Start Your UPSC Preparation</h2>
      <p className="text-muted mb-4">A simple 6-step path for beginners.</p>

      <div className="row g-3 mb-5">
        {STEPS.map((s, i) => (
          <div className="col-12 col-md-6" key={s.t}>
            <div className="card p-3 h-100">
              <div className="d-flex gap-3">
                <div className="badge rounded-circle d-flex align-items-center justify-content-center"
                  style={{ background: 'var(--saffron)', width: 36, height: 36, fontSize: 16 }}>{i + 1}</div>
                <div>
                  <h6 className="mb-1">{s.t}</h6>
                  <p className="small text-muted mb-0">{s.d}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex flex-wrap gap-2 mb-5">
        <Link to="/eligibility" className="btn btn-saffron">Eligibility Calculator</Link>
        <Link to="/syllabus" className="btn btn-outline-dark">Exam Pattern</Link>
        <Link to="/study" className="btn btn-outline-dark">Start Studying</Link>
      </div>

      <h4 className="mb-3" style={{ color: 'var(--navy)' }}>Frequently Asked Questions</h4>
      <Accordion>
        {FAQS.map((f, i) => (
          <Accordion.Item eventKey={String(i)} key={f.q}>
            <Accordion.Header>{f.q}</Accordion.Header>
            <Accordion.Body>{f.a}</Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  );
}