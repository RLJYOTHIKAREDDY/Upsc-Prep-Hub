import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{ background: 'var(--navy)', color: '#fff' }}>
      <div className="container py-5 text-center">
        <h1 className="display-4 fw-bold mt-4">
          Crack UPSC with <span style={{ color: 'var(--saffron)' }}>one smart platform</span>
        </h1>
        <p className="lead my-4">
          Notes, current affairs, mock tests, study tracker and revision reminders in one place.
        </p>
        <Link to="/register" className="btn btn-saffron btn-lg mb-5">Start Preparing</Link>
      </div>
    </div>
  );
}