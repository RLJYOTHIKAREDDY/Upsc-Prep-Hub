import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: 440 }}>
      <div className="card p-4">
        <h3 className="text-center mb-3" style={{ color: 'var(--navy)' }}>Login</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <input className="form-control mb-3" type="email" name="email"
            placeholder="Email" value={form.email} onChange={handleChange} required />
          <input className="form-control mb-3" type="password" name="password"
            placeholder="Password" value={form.password} onChange={handleChange} required />
          <button className="btn btn-saffron w-100" disabled={loading}>
            {loading ? 'Please wait...' : 'Login'}
          </button>
        </form>
        <p className="text-center mt-3 mb-0">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}