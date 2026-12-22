import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Tooltip, Legend,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { localDate, hm } from '../utils/date';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend);

const NAVY = '#0B1F4B';
const SAFFRON = '#FF9933';
const PALETTE = [NAVY, SAFFRON, '#198754', '#6f42c1', '#0dcaf0', '#dc3545', '#6c757d'];

const hours = (s) => Math.round((s / 3600) * 100) / 100;

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [study, setStudy] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const today = localDate();
    Promise.all([
      api.get('/dashboard', { params: { today } }),
      api.get('/study/summary', { params: { today } }),
    ])
      .then(([d, s]) => { setData(d.data); setStudy(s.data); })
      .catch(() => setError('Could not load your dashboard. Is the server running?'));
  }, []);

  if (error) return <div className="container py-5"><div className="alert alert-danger">{error}</div></div>;
  if (!data || !study) return <div className="container py-5"><p>Loading...</p></div>;

  const stat = (label, value, color, to) => (
    <div className="col-6 col-lg-3">
      <Link to={to} className="text-decoration-none">
        <div className="card p-3 text-center h-100">
          <div className="fs-3 fw-bold" style={{ color }}>{value}</div>
          <div className="text-muted small">{label}</div>
        </div>
      </Link>
    </div>
  );

  const dayLabels = data.monthDaily.map((d) => Number(d.date.slice(8)));
  const barData = {
    labels: dayLabels,
    datasets: [{
      label: 'Hours studied',
      data: data.monthDaily.map((d) => hours(d.seconds)),
      backgroundColor: SAFFRON,
      borderRadius: 4,
    }],
  };

  const lineData = {
    labels: data.tests.trend.map((t, i) => `#${i + 1}`),
    datasets: [{
      label: 'Accuracy %',
      data: data.tests.trend.map((t) => t.accuracy),
      borderColor: NAVY,
      backgroundColor: NAVY,
      tension: 0.3,
    }],
  };

  const doughnutData = {
    labels: data.subjectTime.map((s) => s.name),
    datasets: [{
      data: data.subjectTime.map((s) => hours(s.seconds)),
      backgroundColor: data.subjectTime.map((_, i) => PALETTE[i % PALETTE.length]),
    }],
  };

  const monthName = new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <div>
          <h2 className="mb-0" style={{ color: 'var(--navy)' }}>Welcome, {user.name}</h2>
          <p className="text-muted mb-0">Here is your preparation at a glance.</p>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          <Link to="/study-timer" className="btn btn-saffron">▶ Start Studying</Link>
          <Link to="/tests" className="btn btn-outline-dark">Take a Test</Link>
        </div>
      </div>

      <div className="row g-3 mb-4">
        {stat('Studied today', hm(study.todaySeconds), 'var(--navy)', '/study-timer')}
        {stat('🔥 Current streak', `${study.currentStreak} day${study.currentStreak === 1 ? '' : 's'}`, 'var(--saffron)', '/study-timer')}
        {stat('Longest streak', `${study.longestStreak} day${study.longestStreak === 1 ? '' : 's'}`, '#198754', '/study-timer')}
        {stat('This month', hm(study.monthSeconds), 'var(--navy)', '/study-timer')}
      </div>

      <div className="row g-3 mb-4">
        {stat('Open targets', data.targets.open, 'var(--navy)', '/planner')}
        {stat('Overdue targets', data.targets.overdue, data.targets.overdue ? '#dc3545' : '#198754', '/planner')}
        {stat('Revisions due', data.reminders.dueNow, data.reminders.dueNow ? '#dc3545' : '#198754', '/planner')}
        {stat('Bookmarks', data.bookmarks, 'var(--navy)', '/bookmarks')}
      </div>

      {(data.targets.dueToday > 0 || data.reminders.dueNow > 0) && (
        <div className="alert alert-warning">
          Today you have <strong>{data.targets.dueToday}</strong> target(s) due and{' '}
          <strong>{data.reminders.dueNow}</strong> revision(s) waiting.{' '}
          <Link to="/planner">Open Planner</Link>
        </div>
      )}

      <div className="card p-3 mb-4">
        <h5>Study hours in {monthName}</h5>
        <Bar data={barData} options={{
          responsive: true,
          plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true, title: { display: true, text: 'Hours' } },
                    x: { title: { display: true, text: 'Day of month' } } },
        }} />
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card p-3 h-100">
            <h5>Test accuracy (last {data.tests.trend.length || 10} attempts)</h5>
            {data.tests.attempts === 0 ? (
              <p className="text-muted">No tests taken yet. <Link to="/tests">Take your first test</Link>.</p>
            ) : (
              <>
                <p className="text-muted small mb-2">
                  {data.tests.attempts} attempt(s) · average accuracy {data.tests.averageAccuracy}%
                </p>
                <Line data={lineData} options={{
                  responsive: true,
                  plugins: { legend: { display: false } },
                  scales: { y: { min: 0, max: 100, title: { display: true, text: '%' } } },
                }} />
              </>
            )}
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card p-3 h-100">
            <h5>Time by subject (this month)</h5>
            {data.subjectTime.length === 0 ? (
              <p className="text-muted">
                No study time yet. Pick a subject when you start the timer to see this chart.
              </p>
            ) : (
              <Doughnut data={doughnutData} options={{ plugins: { legend: { position: 'bottom' } } }} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}