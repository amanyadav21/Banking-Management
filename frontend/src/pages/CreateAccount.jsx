import { useState } from 'react';
import { createAccount, getErrorMessage } from '../services/api.js';

export default function CreateAccount() {
  const [form, setForm] = useState({
    customerName: '',
    email: '',
    phone: '',
    accountType: 'SAVING',
    initialDeposit: '',
  });
  const [created, setCreated] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCreated(null);
    setLoading(true);

    try {
      const res = await createAccount({
        customerName: form.customerName,
        email: form.email,
        phone: form.phone,
        accountType: form.accountType,
        initialDeposit: Number(form.initialDeposit || 0),
      });
      setCreated(res.data);
      setForm({
        customerName: '',
        email: '',
        phone: '',
        accountType: 'SAVING',
        initialDeposit: '',
      });
    } catch (err) {
      setError(getErrorMessage(err, 'Account nahi ban paya. Backend chal raha hai ya nahi, check karo.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="page-title">Create Account</h1>
      <p className="page-sub">Naya bank account kholo. Account number system khud banayega.</p>

      {error && <div className="alert-error">{error}</div>}

      {created && (
        <div className="alert-success">
          Account ban gaya! Iska account number note kar lo — isi se saara kaam hoga:
          <br />
          <span className="new-account-number">{created.accountNumber}</span>
          <br />
          Naam: {created.customerName} | Balance: Rs. {Number(created.balance).toLocaleString('en-IN')}
        </div>
      )}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label>Customer Name</label>
              <input
                name="customerName"
                value={form.customerName}
                onChange={handleChange}
                placeholder="Apna naam likho"
                required
              />
            </div>

            <div className="field">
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
              <label>Phone (10 digits)</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="10 digit mobile number"
                maxLength="10"
                required
              />
            </div>

            <div className="field">
              <label>Account Type</label>
              <select name="accountType" value={form.accountType} onChange={handleChange}>
                <option value="SAVING">Saving</option>
                <option value="CURRENT">Current</option>
              </select>
            </div>

            <div className="field">
              <label>Initial Deposit (Rs.)</label>
              <input
                name="initialDeposit"
                type="number"
                min="0"
                step="0.01"
                value={form.initialDeposit}
                onChange={handleChange}
                placeholder="0"
                required
              />
            </div>
          </div>

          <div className="btn-row">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Account ban raha hai...' : 'Create Account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
