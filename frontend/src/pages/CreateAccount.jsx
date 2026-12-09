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
      setError(getErrorMessage(err, 'Could not create the account. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="page-title">Create Account</h1>
      <p className="page-sub">Open a new bank account. The account number is generated automatically.</p>

      {error && <div className="alert-error">{error}</div>}

      {created && (
        <div className="alert-success">
          Account created successfully! Please note your account number:
          <br />
          <span className="new-account-number">{created.accountNumber}</span>
          <br />
          Name: {created.customerName} | Balance: Rs. {Number(created.balance).toLocaleString('en-IN')}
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
                placeholder="Enter full name"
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
                placeholder="Enter 10-digit mobile number"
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
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
