import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getErrorMessage, registerUser, saveAuthSession } from '../services/api.js';
import { CheckIcon } from '../components/Icons.jsx';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Password and Confirm Password do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      saveAuthSession(res.data);
      navigate('/');
    } catch (err) {
      setError(getErrorMessage(err, 'Registration failed. Please try again.'));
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
          <div className="showcase-eyebrow">Start Banking</div>
          <h2>Open your Kosha Bank account</h2>
          <p>Create your free account in a minute and manage your money with confidence.</p>
          <ul className="showcase-list">
            <li>
              <span className="check-dot gold"><CheckIcon /></span>
              Free account creation
            </li>
            <li>
              <span className="check-dot gold"><CheckIcon /></span>
              Protected with JWT login
            </li>
            <li>
              <span className="check-dot gold"><CheckIcon /></span>
              Track every transaction
            </li>
          </ul>
        </aside>

        <div className="auth-form-side">
          <h1 className="page-title" style={{ textAlign: 'center' }}>Register</h1>
          <p className="page-sub" style={{ textAlign: 'center' }}>Create your account with email and password.</p>

          {error && <div className="alert-error">{error}</div>}

          <div className="card">
            <form onSubmit={handleSubmit}>
              <div className="field" style={{ marginBottom: 16 }}>
                <label>Full Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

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

              <div className="field" style={{ marginBottom: 16 }}>
                <label>Password</label>
                <div className="password-wrap">
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Minimum 6 characters"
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

              <div className="field">
                <label>Confirm Password</label>
                <input
                  name="confirmPassword"
                  type="password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  required
                />
              </div>

              <div className="btn-row">
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                  {loading ? 'Creating account...' : 'Register'}
                </button>
              </div>
            </form>

            <p style={{ marginTop: 18, fontSize: 14, color: '#74616c', textAlign: 'center' }}>
              Already have an account? <Link to="/login" className="auth-link">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
