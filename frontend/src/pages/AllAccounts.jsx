import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteAccount, getAllAccounts, getErrorMessage } from '../services/api.js';

export default function AllAccounts() {
  const [accounts, setAccounts] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadAccounts = () => {
    setLoading(true);
    getAllAccounts()
      .then((res) => setAccounts(res.data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const handleDelete = async (accountNumber, name) => {
    const ok = window.confirm(`Pakka delete karna hai?\n${name} (${accountNumber})\nIs account ki saari history bhi delete ho jayegi.`);
    if (!ok) return;

    try {
      await deleteAccount(accountNumber);
      loadAccounts();
    } catch (err) {
      setError(getErrorMessage(err, 'Delete nahi ho paya.'));
    }
  };

  const filtered = accounts.filter((acc) => {
    const text = `${acc.customerName} ${acc.accountNumber} ${acc.email}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <div>
      <h1 className="page-title">All Accounts</h1>
      <p className="page-sub">Bank ke saare accounts ek table me.</p>

      {error && <div className="alert-error">{error}</div>}

      <div className="search-bar">
        <input
          placeholder="Naam, account number ya email se search karo..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card">
        {loading ? (
          <p className="empty-text">Loading...</p>
        ) : filtered.length === 0 ? (
          <p className="empty-text">Koi account nahi mila. Pehle Create Account page se account banao.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Account Number</th>
                  <th>Customer Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Type</th>
                  <th>Balance</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((acc) => (
                  <tr key={acc.id}>
                    <td>{acc.accountNumber}</td>
                    <td>{acc.customerName}</td>
                    <td>{acc.email}</td>
                    <td>{acc.phone}</td>
                    <td>{acc.accountType}</td>
                    <td>Rs. {Number(acc.balance).toLocaleString('en-IN')}</td>
                    <td>
                      <span style={{ display: 'flex', gap: 8 }}>
                        <Link
                          to={`/account-details?accountNumber=${acc.accountNumber}`}
                          className="btn btn-small"
                        >
                          View
                        </Link>
                        <button
                          className="btn btn-danger"
                          onClick={() => handleDelete(acc.accountNumber, acc.customerName)}
                        >
                          Delete
                        </button>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
