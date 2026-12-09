import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getErrorMessage, registerUser, saveAuthSession } from '../services/api.js';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password.length < 6) {
      setError('Password kam se kam 6 character ka hona chahiye.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Password aur Confirm Password match nahi ho rahe.');
      return;
    }

    setLoading(true);
    try {
      const res = await registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      // Register ke saath token milta hai, seedha login ho jata hai
      saveAuthSession(res.data);
      navigate('/');
    } catch (err) {
      setError(getErrorMessage(err, 'Register nahi ho paya. Dobara try karo.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 480, margin: '40px auto' }}>
      <h1 className="page-title">Register</h1>
      <p className="page-sub">Naya account banao — email aur password se.</p>

      {error && <div className="alert-error">{error}</div>}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="field" style={{ marginBottom: 16 }}>
            <label>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Apna naam"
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
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Kam se kam 6 character"
              required
            />
          </div>

          <div className="field">
            <label>Confirm Password</label>
            <input
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Password dobara likho"
              required
            />
          </div>

          <div className="btn-row">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Register ho raha hai...' : 'Register'}
            </button>
          </div>
        </form>

        <p style={{ marginTop: 18, fontSize: 14, color: '#63798e' }}>
          Pehle se account hai? <Link to="/login" style={{ color: '#0e9f8a', fontWeight: 600 }}>Login karo</Link>
        </p>
      </div>
    </div>
  );
}
