import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container py-5 text-center">
      <h1 style={{ color: 'var(--navy)' }}>404</h1>
      <p>This page does not exist.</p>
      <Link to="/" className="btn btn-saffron">Go Home</Link>
    </div>
  );
}