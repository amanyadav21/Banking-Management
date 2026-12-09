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
    const ok = window.confirm(
      `Are you sure you want to delete this account?\n${name} (${accountNumber})\nAll transaction history of this account will also be deleted.`
    );
    if (!ok) return;

    try {
      await deleteAccount(accountNumber);
      loadAccounts();
    } catch (err) {
      setError(getErrorMessage(err, 'Could not delete the account.'));
    }
  };

  const filtered = accounts.filter((acc) => {
    const text = `${acc.customerName} ${acc.accountNumber} ${acc.email}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <div>
      <h1 className="page-title">All Accounts</h1>
      <p className="page-sub">All bank accounts in one table.</p>

      {error && <div className="alert-error">{error}</div>}

      <div className="search-bar">
        <input
          placeholder="Search by name, account number or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card">
        {loading ? (
          <p className="empty-text">Loading...</p>
        ) : filtered.length === 0 ? (
          <p className="empty-text">No accounts found. Create your first account from the Create Account page.</p>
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
