import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <div className="container py-5">
      <h2 style={{ color: 'var(--navy)' }}>Welcome, {user.name}</h2>
      <p>Role: {user.role}</p>
      <p>Your study tracker, targets and charts will appear here in later phases.</p>
    </div>
  );
}