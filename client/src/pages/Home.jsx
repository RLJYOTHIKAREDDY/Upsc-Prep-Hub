import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { Accordion } from 'react-bootstrap';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const FEATURES = [
  { icon: '📚', title: 'Subject-wise Study Material', text: 'Organised notes and daily current affairs. Search, filter and bookmark what matters.' },
  { icon: '📝', title: 'Quizzes and Mock Tests', text: 'Timed tests with negative marking, instant scoring and a detailed answer review.' },
  { icon: '🗂', title: 'Previous Year Papers', text: 'Practise real exam patterns and see where you stand paper by paper.' },
  { icon: '⏱', title: 'Study Timer and Streaks', text: 'Track daily hours, build a streak, and see your consistency grow.' },
  { icon: '🔁', title: 'Revision Planner', text: 'Set targets and get spaced revision reminders after 1, 3, 7 and 30 days.' },
  { icon: '🔗', title: 'Trusted Resources', text: 'Best YouTube channels, news sources and guidance links, all in one place.' },
];

const STEPS = [
  { t: 'Create your free account', d: 'Sign up in under a minute and open your personal dashboard.' },
  { t: 'Study and practise daily', d: 'Read notes, take tests and use the timer to stay consistent.' },
  { t: 'Track and revise', d: 'Watch your progress charts and clear your revision reminders.' },
];

const JOURNEY = [
  { n: '1', t: 'Prelims', d: 'Objective screening with General Studies and CSAT.' },
  { n: '2', t: 'Mains', d: 'Descriptive papers including Essay, General Studies and Optional.' },
  { n: '3', t: 'Interview', d: 'The personality test that decides the final rank.' },
];

const SUBJECTS = ['History', 'Polity', 'Geography', 'Economy', 'Environment', 'Science and Tech', 'Ethics', 'Current Affairs', 'CSAT', 'Essay'];

const FAQS = [
  { q: 'Is this platform free?', a: 'Creating an account and using the study tools is free.' },
  { q: 'Can I check if I am eligible for UPSC?', a: 'Yes. The Eligibility Calculator on this site is free and needs no login.' },
  { q: 'Does it work on my phone?', a: 'Yes. The site is designed for mobile first, so you can study anywhere.' },
  { q: 'Is it official?', a: 'No. This is an independent preparation platform. Always verify dates and rules on upsc.gov.in.' },
];

function Counter({ value }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!value) { setN(0); return; }
    let cur = 0;
    const step = Math.max(1, Math.ceil(value / 30));
    const t = setInterval(() => {
      cur = Math.min(value, cur + step);
      setN(cur);
      if (cur >= value) clearInterval(t);
    }, 30);
    return () => clearInterval(t);
  }, [value]);
  return <>{n}</>;
}

function Landing() {
  const { hash } = useLocation();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/stats').then((res) => setStats(res.data)).catch(() => {});
  }, []);

  // scroll to a section when the link is /#features etc.
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  const strip = stats
    ? [
        ['Subjects', stats.subjects],
        ['Notes and articles', stats.notes],
        ['Practice tests', stats.tests],
        ['Aspirants', stats.students],
      ].filter(([, v]) => v > 0)
    : [];

  return (
    <>
      {/* HERO */}
      <section className="landing-hero">
        <div className="container py-5">
          <div className="row align-items-center g-5 py-lg-4">
            <div className="col-lg-6">
              <span className="hero-badge">🇮🇳 Built for UPSC Civil Services aspirants</span>
              <h1 className="hero-title mt-3">
                Your complete UPSC preparation, <span style={{ color: 'var(--saffron)' }}>in one place.</span>
              </h1>
              <p className="lead my-4" style={{ opacity: 0.9 }}>
                Study notes, current affairs, mock tests, a study tracker and revision reminders,
                so you spend your time learning, not searching.
              </p>
              <div className="d-flex flex-wrap gap-2 mb-4">
                <Link to="/register" className="btn btn-saffron btn-lg px-4">Get Started Free</Link>
                <Link to="/login" className="btn btn-outline-light btn-lg px-4">Login</Link>
              </div>
              <ul className="hero-points p-0 mb-0">
                <li>✔ Timed tests with automatic scoring</li>
                <li>✔ Daily study hours and streak tracking</li>
                <li>✔ Smart revision reminders</li>
              </ul>
            </div>

            <div className="col-lg-6">
              <div className="preview-card mx-auto" style={{ maxWidth: 420 }}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <strong style={{ color: 'var(--navy)' }}>Your Dashboard</strong>
                  <span className="badge" style={{ background: 'var(--saffron)' }}>Preview</span>
                </div>
                <div className="row g-2 text-center mb-3">
                  <div className="col-6"><div className="preview-stat"><div className="fw-bold fs-4" style={{ color: 'var(--navy)' }}>2h 15m</div><div className="small text-muted">Studied today</div></div></div>
                  <div className="col-6"><div className="preview-stat"><div className="fw-bold fs-4" style={{ color: 'var(--saffron)' }}>🔥 12 days</div><div className="small text-muted">Current streak</div></div></div>
                </div>
                <div className="small text-muted mb-1">Study hours this week</div>
                <div className="mini-bars mb-3">
                  {[40, 65, 50, 80, 55, 90, 70].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
                </div>
                <div className="d-flex justify-content-between small">
                  <span>Mock test accuracy</span><strong style={{ color: '#198754' }}>78%</strong>
                </div>
                <div className="progress mt-1" style={{ height: 8 }}>
                  <div className="progress-bar" style={{ width: '78%', background: '#198754' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE STATS */}
      {strip.length > 0 && (
        <div className="container">
          <div className="stat-strip p-4">
            <div className="row text-center g-3">
              {strip.map(([label, v]) => (
                <div className="col" key={label}>
                  <div className="fs-2 fw-bold" style={{ color: 'var(--saffron)' }}><Counter value={v} /></div>
                  <div className="small text-muted">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FEATURES */}
      <section id="features" className="container py-5 mt-4">
        <div className="text-center mb-5">
          <h2 className="section-title">Everything an aspirant needs</h2>
          <p className="text-muted">Stop juggling ten apps. Prepare in one organised platform.</p>
        </div>
        <div className="row g-4">
          {FEATURES.map((f) => (
            <div className="col-12 col-md-6 col-lg-4" key={f.title}>
              <div className="card feature-card h-100 p-4">
                <div className="feature-icon">{f.icon}</div>
                <h5 className="mt-3" style={{ color: 'var(--navy)' }}>{f.title}</h5>
                <p className="text-muted mb-0">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="how-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">How it works</h2>
            <p className="text-muted">Three simple steps to a consistent routine.</p>
          </div>
          <div className="row g-4 text-center">
            {STEPS.map((s, i) => (
              <div className="col-md-4" key={s.t}>
                <div className="step-circle">{i + 1}</div>
                <h5 style={{ color: 'var(--navy)' }}>{s.t}</h5>
                <p className="text-muted">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXAM JOURNEY */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="section-title">Know the journey ahead</h2>
          <p className="text-muted">The Civil Services Examination has three stages.</p>
        </div>
        <div className="row g-3">
          {JOURNEY.map((j) => (
            <div className="col-md-4" key={j.t}>
              <div className="card journey-card h-100 p-4">
                <div className="journey-num">{j.n}</div>
                <h5 style={{ color: 'var(--navy)' }}>{j.t}</h5>
                <p className="text-muted mb-0">{j.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <Link to="/syllabus" className="btn btn-outline-dark">See the exam pattern</Link>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="how-section py-5">
        <div className="container text-center">
          <h2 className="section-title mb-4">Subjects you will cover</h2>
          {SUBJECTS.map((s) => <span className="chip" key={s}>{s}</span>)}
        </div>
      </section>

      {/* FREE TOOL */}
      <section className="container py-5">
        <div className="card p-4 p-md-5 free-tool">
          <div className="row align-items-center g-3">
            <div className="col-md-8">
              <h3 style={{ color: 'var(--navy)' }}>Not sure if you are eligible?</h3>
              <p className="text-muted mb-0">
                Use our free Eligibility and Age Calculator. It counts your age on 1 August and tells you
                how many attempts and which exam years are left. No login needed.
              </p>
            </div>
            <div className="col-md-4 text-md-end">
              <Link to="/eligibility" className="btn btn-saffron btn-lg">Check Eligibility</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container pb-5" style={{ maxWidth: 800 }}>
        <h2 className="section-title text-center mb-4">Common questions</h2>
        <Accordion>
          {FAQS.map((f, i) => (
            <Accordion.Item eventKey={String(i)} key={f.q}>
              <Accordion.Header>{f.q}</Accordion.Header>
              <Accordion.Body>{f.a}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </section>

      {/* FINAL CTA */}
      <section className="container pb-5">
        <div className="cta-band text-center p-5">
          <h2 className="fw-bold">Start your preparation today</h2>
          <p className="mb-4" style={{ opacity: 0.9 }}>
            Consistency beats intensity. Build your daily streak with a platform made for it.
          </p>
          <Link to="/register" className="btn btn-saffron btn-lg px-5">Create Free Account</Link>
        </div>
      </section>
    </>
  );
}

// Logged-in users go straight inside the app
export default function Home() {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : <Landing />;
}