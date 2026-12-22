import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Footer() {
  const { user } = useAuth();
  return (
    <footer className="site-footer mt-5 py-4">
      <div className="container d-flex flex-wrap justify-content-between gap-3">
        <div>
          <strong>UPSC <span style={{ color: 'var(--saffron)' }}>Prep Hub</span></strong>
          <div className="small opacity-75">Study, practice and track your UPSC preparation in one place.</div>
        </div>
        <div className="small d-flex gap-3 flex-wrap align-items-start">
          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/guidance">Guidance</Link>
              <Link to="/resources">Resources</Link>
              <Link to="/tests">Tests</Link>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
      <div className="container small opacity-75 mt-3">
        Not affiliated with UPSC. Always verify dates and rules on upsc.gov.in.
      </div>
    </footer>
  );
}
