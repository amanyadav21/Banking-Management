import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  getAllAccounts,
  getCurrentUser,
  getDashboardStats,
  getErrorMessage,
  getTransactionHistory,
  logoutUser,
  transferMoney,
} from '../services/api.js';
import {
  DepositIcon,
  ListIcon,
  TransferIcon,
  UsersIcon,
  WalletIcon,
} from '../components/Icons.jsx';

export default function Dashboard() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [stats, setStats] = useState(null);
  const [recentAccounts, setRecentAccounts] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const [transferForm, setTransferForm] = useState({ from: '', to: '', amount: '' });
  const [transferMsg, setTransferMsg] = useState(null);
  const [transferLoading, setTransferLoading] = useState(false);

  const loadStats = useCallback(() => {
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

  const loadOverview = useCallback(() => {
    getAllAccounts()
      .then(async (res) => {
        const accounts = res.data || [];
        const recent = [...accounts].slice(-5).reverse();
        setRecentAccounts(recent);

        const historyResults = await Promise.allSettled(
          recent.map((acc) =>
            getTransactionHistory(acc.accountNumber)
              .then((r) => r.data)
              .catch(() => [])
          )
        );
        const all = historyResults.flatMap((r) => (r.status === 'fulfilled' ? r.value : []));
        all.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setRecentTransactions(all.slice(0, 5));
      })
      .catch(() => {
        setRecentAccounts([]);
        setRecentTransactions([]);
      });
  }, []);

  useEffect(() => {
    loadStats();
    loadOverview();
  }, [loadStats, loadOverview]);

  const refreshAll = () => {
    loadStats();
    loadOverview();
  };

  const money = (value) =>
    'Rs. ' +
    Number(value || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const isCredit = (type) => type === 'DEPOSIT' || type === 'TRANSFER_IN';

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const handleQuickTransfer = async (e) => {
    e.preventDefault();
    setTransferLoading(true);
    setTransferMsg(null);
    try {
      const res = await transferMoney({
        fromAccountNumber: transferForm.from.trim(),
        toAccountNumber: transferForm.to.trim(),
        amount: Number(transferForm.amount),
      });
      setTransferMsg({
        type: 'success',
        text: `Transfer successful. New balance: ${money(res.data.balance)}`,
      });
      setTransferForm((prev) => ({ ...prev, to: '', amount: '' }));
      refreshAll();
    } catch (err) {
      setTransferMsg({
        type: 'error',
        text: getErrorMessage(err, 'Transfer failed. Please check the account numbers and balance.'),
      });
    } finally {
      setTransferLoading(false);
    }
  };

  return (
    <div>
      <div className="hero">
        <div className="hero-inner">
          <div className="hero-copy-block">
            <div className="hero-eyebrow">Kosha Bank &bull; Secure Banking</div>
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
            <div className="stat-head">
              <div className="stat-label">Total Customers</div>
              <div className="stat-icon"><UsersIcon /></div>
            </div>
            <div className="stat-value">{stats.totalCustomers}</div>
          </div>
          <div className="stat-card">
            <div className="stat-head">
              <div className="stat-label">Total Account Balance</div>
              <div className="stat-icon"><WalletIcon /></div>
            </div>
            <div className="stat-value">{money(stats.totalBalance)}</div>
          </div>
          <div className="stat-card">
            <div className="stat-head">
              <div className="stat-label">Total Transactions</div>
              <div className="stat-icon"><ListIcon /></div>
            </div>
            <div className="stat-value">{stats.totalTransactions}</div>
          </div>
          <div className="stat-card">
            <div className="stat-head">
              <div className="stat-label">Total Deposits</div>
              <div className="stat-icon"><DepositIcon /></div>
            </div>
            <div className="stat-value">{money(stats.totalDeposits)}</div>
          </div>
        </div>
      )}

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-head">
            <h2 className="section-title">Recent Accounts</h2>
            <Link to="/accounts" className="link-more">View all</Link>
          </div>
          {recentAccounts.length === 0 ? (
            <p className="empty-text">No accounts yet. Create your first account to get started.</p>
          ) : (
            recentAccounts.map((acc) => (
              <div className="row-item" key={acc.id}>
                <div className="row-main">
                  <div className="row-title">{acc.customerName}</div>
                  <div className="row-sub">
                    {acc.accountNumber} &bull; {acc.accountType}
                  </div>
                </div>
                <div className="row-side">
                  <div className="row-amount">{money(acc.balance)}</div>
                  <Link
                    to={`/account-details?accountNumber=${acc.accountNumber}`}
                    className="btn btn-small"
                  >
                    View
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="card">
          <div className="card-head">
            <h2 className="section-title">Recent Transactions</h2>
            <Link to="/account-details" className="link-more">History</Link>
          </div>
          {recentTransactions.length === 0 ? (
            <p className="empty-text">No transactions yet.</p>
          ) : (
            recentTransactions.map((t) => (
              <div className="row-item" key={t.id}>
                <div className="row-main">
                  <span className={isCredit(t.transactionType) ? 'type-badge credit' : 'type-badge debit'}>
                    {t.transactionType}
                  </span>
                  <div className="row-title" style={{ marginTop: 6 }}>
                    {t.description || t.transactionType}
                  </div>
                  <div className="row-sub">{new Date(t.createdAt).toLocaleString('en-IN')}</div>
                </div>
                <div className={isCredit(t.transactionType) ? 'amount-in' : 'amount-out'}>
                  {isCredit(t.transactionType) ? '+ ' : '- '}
                  {money(t.amount)}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card transfer-card">
          <div className="card-head">
            <h2 className="section-title">Transfer Money</h2>
            <span className="pill"><TransferIcon /> Instant</span>
          </div>
          <p className="card-note">Send money between accounts in seconds.</p>

          {transferMsg && (
            <div className={transferMsg.type === 'success' ? 'alert-success' : 'alert-error'}>
              {transferMsg.text}
            </div>
          )}

          <form onSubmit={handleQuickTransfer}>
            <div className="field" style={{ marginBottom: 12 }}>
              <label>From Account</label>
              <input
                value={transferForm.from}
                onChange={(e) => setTransferForm({ ...transferForm, from: e.target.value })}
                placeholder="ACC1234567890"
                required
              />
            </div>
            <div className="field" style={{ marginBottom: 12 }}>
              <label>To Account</label>
              <input
                value={transferForm.to}
                onChange={(e) => setTransferForm({ ...transferForm, to: e.target.value })}
                placeholder="ACC0987654321"
                required
              />
            </div>
            <div className="field" style={{ marginBottom: 16 }}>
              <label>Amount (Rs.)</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={transferForm.amount}
                onChange={(e) => setTransferForm({ ...transferForm, amount: e.target.value })}
                placeholder="0"
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%' }}
              disabled={transferLoading}
            >
              {transferLoading ? 'Sending...' : 'Send Money'}
            </button>
          </form>

          <p className="card-foot">
            Need deposit or withdraw? <Link to="/money-action" className="auth-link">Open full page</Link>
          </p>
        </div>

        <div className="card">
          <h2 className="section-title">Your Profile</h2>
          <div className="profile-head">
            <div className="user-avatar">
              {user?.name?.trim()?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div>
              <div className="profile-name">{user?.name || 'Kosha Bank Customer'}</div>
              <div className="profile-email">{user?.email || ''}</div>
            </div>
          </div>
          <div className="profile-rows">
            <div>
              <div className="key">Role</div>
              <div className="value">{user?.role || 'USER'}</div>
            </div>
            <div>
              <div className="key">Session</div>
              <div className="value">Secure JWT Login</div>
            </div>
            <div>
              <div className="key">Status</div>
              <div className="value">Logged In</div>
            </div>
          </div>
          <button className="btn btn-secondary" style={{ marginTop: 18 }} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <h2 className="section-title">Quick Actions</h2>
        </div>
        <div className="action-grid">
          <Link to="/create-account" className="action-tile">
            <span className="action-icon"><WalletIcon /></span>
            <span>
              <strong>Create Account</strong>
              <small>Open a new savings or current account</small>
            </span>
          </Link>
          <Link to="/money-action" className="action-tile">
            <span className="action-icon"><DepositIcon /></span>
            <span>
              <strong>Deposit / Withdraw</strong>
              <small>Add or take out money securely</small>
            </span>
          </Link>
          <Link to="/accounts" className="action-tile">
            <span className="action-icon"><ListIcon /></span>
            <span>
              <strong>All Accounts</strong>
              <small>Search and browse every account</small>
            </span>
          </Link>
        </div>
        <ol className="guide-steps" style={{ marginTop: 18 }}>
          <li>Create an account with an initial deposit</li>
          <li>Note your account number, then deposit or withdraw funds</li>
          <li>Create a second account and transfer money to it</li>
          <li>Open Account Details to view the complete transaction history</li>
        </ol>
      </div>
    </div>
  );
}
