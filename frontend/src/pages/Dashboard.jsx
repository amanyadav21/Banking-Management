import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats, getErrorMessage } from '../services/api.js';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then((res) => setStats(res.data))
      .catch((err) =>
        setError(
          getErrorMessage(
            err,
            'Backend nahi chal raha. pehle backend chala lo (mvn spring-boot:run), phir page refresh karo.'
          )
        )
      )
      .finally(() => setLoading(false));
  }, []);

  const money = (value) =>
    'Rs. ' +
    Number(value || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-sub">Bank ka saara hisab ek nazar me.</p>

      {error && <div className="alert-error">{error}</div>}
      {loading && <div className="alert-info">Loading...</div>}

      {stats && (
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-label">Total Customers</div>
            <div className="stat-value">{stats.totalCustomers}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Balance (Sab Accounts)</div>
            <div className="stat-value">{money(stats.totalBalance)}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Transactions</div>
            <div className="stat-value">{stats.totalTransactions}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Deposits</div>
            <div className="stat-value">{money(stats.totalDeposits)}</div>
          </div>
        </div>
      )}

      <div className="card">
        <h2 style={{ marginBottom: 12, color: '#0f2a44' }}>Quick Actions</h2>
        <div className="btn-row" style={{ marginTop: 0 }}>
          <Link to="/create-account" className="btn btn-primary">
            Create New Account
          </Link>
          <Link to="/money-action" className="btn btn-secondary">
            Deposit / Withdraw / Transfer
          </Link>
          <Link to="/accounts" className="btn btn-secondary">
            View All Accounts
          </Link>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: 8, color: '#0f2a44' }}>Interview Demo Steps</h2>
        <ol className="demo-steps">
          <li>Create Account page se ek account banao (initial deposit 5000)</li>
          <li>Account number note karo, phir Deposit / Withdraw / Transfer page se paisa jama karo</li>
          <li>Dusra account bana ke Transfer karke dikhao</li>
          <li>Account Details page me history dikhao — har entry ke saath balance</li>
        </ol>
      </div>
    </div>
  );
}
