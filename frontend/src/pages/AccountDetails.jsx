import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAccount, getErrorMessage, getTransactionHistory } from '../services/api.js';

export default function AccountDetails() {
  const [searchParams] = useSearchParams();
  const [accountNumber, setAccountNumber] = useState(searchParams.get('accountNumber') || '');
  const [account, setAccount] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const findAccount = useCallback(async (number) => {
    if (!number.trim()) {
      setError('Pehle account number daalo.');
      return;
    }
    setLoading(true);
    setError('');
    setAccount(null);
    setHistory([]);

    try {
      const [accRes, historyRes] = await Promise.all([
        getAccount(number.trim()),
        getTransactionHistory(number.trim()),
      ]);
      setAccount(accRes.data);
      setHistory(historyRes.data);
    } catch (err) {
      setError(getErrorMessage(err, 'Account nahi mila. Sahi account number daalo.'));
    } finally {
      setLoading(false);
    }
  }, []);

  // All Accounts page se "View" par aaye to auto-load ho jaye
  useEffect(() => {
    const fromParam = searchParams.get('accountNumber');
    if (fromParam) {
      setAccountNumber(fromParam);
      findAccount(fromParam);
    }
  }, [searchParams, findAccount]);

  const handleSubmit = (e) => {
    e.preventDefault();
    findAccount(accountNumber);
  };

  const money = (value) =>
    'Rs. ' + Number(value || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 });

  const isCredit = (type) => type === 'DEPOSIT' || type === 'TRANSFER_IN';

  return (
    <div>
      <h1 className="page-title">Account Details</h1>
      <p className="page-sub">Account number daalo — balance aur poori transaction history dikhegi.</p>

      {error && <div className="alert-error">{error}</div>}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="search-bar" style={{ marginBottom: 0 }}>
            <input
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder="Account number likho, jaise ACC1234567890"
            />
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Search ho raha hai...' : 'Search'}
            </button>
          </div>
        </form>
      </div>

      {account && (
        <>
          <div className="balance-highlight">
            <div className="stat-label">Current Balance — {account.customerName}</div>
            <div className="big-balance">{money(account.balance)}</div>
          </div>

          <div className="card">
            <div className="detail-grid">
              <div>
                <div className="key">Account Number</div>
                <div className="value">{account.accountNumber}</div>
              </div>
              <div>
                <div className="key">Account Type</div>
                <div className="value">{account.accountType}</div>
              </div>
              <div>
                <div className="key">Email</div>
                <div className="value">{account.email}</div>
              </div>
              <div>
                <div className="key">Phone</div>
                <div className="value">{account.phone}</div>
              </div>
              <div>
                <div className="key">Account Opened On</div>
                <div className="value">
                  {account.createdAt ? new Date(account.createdAt).toLocaleString('en-IN') : '-'}
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 style={{ marginBottom: 14, color: '#0f2a44' }}>Transaction History</h2>
            {history.length === 0 ? (
              <p className="empty-text">Is account me abhi koi transaction nahi hui hai.</p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Date / Time</th>
                      <th>Type</th>
                      <th>Amount</th>
                      <th>Balance After</th>
                      <th>Description / Related Account</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((t) => (
                      <tr key={t.id}>
                        <td>{new Date(t.createdAt).toLocaleString('en-IN')}</td>
                        <td>
                          <span className={isCredit(t.transactionType) ? 'type-badge credit' : 'type-badge debit'}>
                            {t.transactionType}
                          </span>
                        </td>
                        <td className={isCredit(t.transactionType) ? 'amount-in' : 'amount-out'}>
                          {isCredit(t.transactionType) ? '+ ' : '- '}
                          {money(t.amount)}
                        </td>
                        <td>{money(t.balanceAfter)}</td>
                        <td>
                          {t.description || '-'}
                          {t.relatedAccountNumber ? ` (${t.relatedAccountNumber})` : ''}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
