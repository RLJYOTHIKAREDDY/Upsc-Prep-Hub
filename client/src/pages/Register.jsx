import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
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
        <h3 className="text-center mb-3" style={{ color: 'var(--navy)' }}>Create Account</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <input className="form-control mb-3" name="name" placeholder="Full name"
            value={form.name} onChange={handleChange} required />
          <input className="form-control mb-3" type="email" name="email" placeholder="Email"
            value={form.email} onChange={handleChange} required />
          <input className="form-control mb-3" type="password" name="password"
            placeholder="Password (min 6 characters)" value={form.password}
            onChange={handleChange} required />
          <button className="btn btn-saffron w-100" disabled={loading}>
            {loading ? 'Please wait...' : 'Register'}
          </button>
        </form>
        <p className="text-center mt-3 mb-0">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}