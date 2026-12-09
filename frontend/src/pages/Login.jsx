import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getErrorMessage, loginUser, saveAuthSession } from '../services/api.js';

export default function Login() {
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
      const res = await loginUser({
        email: form.email.trim(),
        password: form.password,
      });
      saveAuthSession(res.data);
      navigate('/');
    } catch (err) {
      setError(getErrorMessage(err, 'Login nahi ho paya. Email/password sahi daalo.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 480, margin: '40px auto' }}>
      <h1 className="page-title">Login</h1>
      <p className="page-sub">Apne email aur password se login karo.</p>

      {error && <div className="alert-error">{error}</div>}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="field" style={{ marginBottom: 16 }}>
            <label>Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="email@example.com"
              required
            />
          </div>

          <div className="field">
            <label>Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Apna password"
              required
            />
          </div>

          <div className="btn-row">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Login ho raha hai...' : 'Login'}
            </button>
          </div>
        </form>

        <p style={{ marginTop: 18, fontSize: 14, color: '#63798e' }}>
          Account nahi hai? <Link to="/register" style={{ color: '#0e9f8a', fontWeight: 600 }}>Register karo</Link>
        </p>
      </div>
    </div>
  );
}
