import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getErrorMessage, loginUser, saveAuthSession } from '../services/api.js';
import { CheckIcon } from '../components/Icons.jsx';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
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
      setError(getErrorMessage(err, 'Login failed. Please check your email and password.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page auth-page-wide">
      <div className="auth-brand">
        <div className="logo-mark auth-mark">K</div>
        <div className="auth-name">Kosha Bank</div>
        <p className="auth-tag">Banking Management System</p>
      </div>

      <div className="auth-shell">
        <aside className="auth-showcase">
          <div className="showcase-eyebrow">Secure Banking</div>
          <h2>Welcome back to Kosha Bank</h2>
          <p>Access your accounts, transfers and complete transaction history in one secure place.</p>
          <ul className="showcase-list">
            <li>
              <span className="check-dot gold"><CheckIcon /></span>
              JWT secure login
            </li>
            <li>
              <span className="check-dot gold"><CheckIcon /></span>
              Instant money transfers
            </li>
            <li>
              <span className="check-dot gold"><CheckIcon /></span>
              Complete transaction history
            </li>
          </ul>
        </aside>

        <div className="auth-form-side">
          <h1 className="page-title" style={{ textAlign: 'center' }}>Login</h1>
          <p className="page-sub" style={{ textAlign: 'center' }}>Sign in with your email and password.</p>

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
                <div className="password-wrap">
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              <div className="btn-row">
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                  {loading ? 'Signing in...' : 'Login'}
                </button>
              </div>
            </form>

            <p style={{ marginTop: 18, fontSize: 14, color: '#74616c', textAlign: 'center' }}>
              Don&apos;t have an account? <Link to="/register" className="auth-link">Register</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
