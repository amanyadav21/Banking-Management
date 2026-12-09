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
            'Could not connect to the server. Please make sure the backend is running, then refresh the page.'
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
      <div className="hero">
        <div className="hero-inner">
          <div>
            <div className="hero-eyebrow">Bank210 &bull; Secure Banking</div>
            <h1 className="hero-title">Welcome to Your Dashboard</h1>
            <p className="hero-sub">
              Manage accounts, deposits, withdrawals and transfers in one secure place.
            </p>
          </div>
          {stats && (
            <div className="hero-stat">
              <div className="hero-stat-label">Total Balance</div>
              <div className="hero-stat-value">{money(stats.totalBalance)}</div>
            </div>
          )}
        </div>
      </div>

      {error && <div className="alert-error">{error}</div>}
      {loading && <div className="alert-info">Loading...</div>}

      {stats && (
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-label">Total Customers</div>
            <div className="stat-value">{stats.totalCustomers}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Account Balance</div>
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
        <h2 className="section-title">Quick Actions</h2>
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
        <h2 className="section-title">Getting Started</h2>
        <ol className="guide-steps">
          <li>Create an account with an initial deposit</li>
          <li>Note your account number, then deposit or withdraw funds</li>
          <li>Create a second account and transfer money to it</li>
          <li>Open Account Details to view the complete transaction history</li>
        </ol>
      </div>
    </div>
  );
}
