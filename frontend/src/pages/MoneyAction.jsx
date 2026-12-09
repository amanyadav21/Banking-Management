import { useState } from 'react';
import { depositMoney, getErrorMessage, transferMoney, withdrawMoney } from '../services/api.js';

export default function MoneyAction() {
  const [tab, setTab] = useState('deposit');
  const [depositForm, setDepositForm] = useState({ accountNumber: '', amount: '', description: '' });
  const [withdrawForm, setWithdrawForm] = useState({ accountNumber: '', amount: '', description: '' });
  const [transferForm, setTransferForm] = useState({
    fromAccountNumber: '',
    toAccountNumber: '',
    amount: '',
    description: '',
  });
  const [message, setMessage] = useState(null); // { type: 'success'|'error', text }
  const [loading, setLoading] = useState(false);

  const money = (value) =>
    'Rs. ' + Number(value || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 });

  const update = (setter) => (e) => setter((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleDeposit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await depositMoney({
        accountNumber: depositForm.accountNumber,
        amount: Number(depositForm.amount),
        description: depositForm.description,
      });
      setMessage({
        type: 'success',
        text: `Deposit successful! New balance for ${res.data.accountNumber}: ${money(res.data.balance)}`,
      });
      setDepositForm({ accountNumber: depositForm.accountNumber, amount: '', description: '' });
    } catch (err) {
      setMessage({ type: 'error', text: getErrorMessage(err) });
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await withdrawMoney({
        accountNumber: withdrawForm.accountNumber,
        amount: Number(withdrawForm.amount),
        description: withdrawForm.description,
      });
      setMessage({
        type: 'success',
        text: `Withdrawal successful! New balance for ${res.data.accountNumber}: ${money(res.data.balance)}`,
      });
      setWithdrawForm({ accountNumber: withdrawForm.accountNumber, amount: '', description: '' });
    } catch (err) {
      setMessage({ type: 'error', text: getErrorMessage(err) });
    } finally {
      setLoading(false);
    }
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await transferMoney({
        fromAccountNumber: transferForm.fromAccountNumber,
        toAccountNumber: transferForm.toAccountNumber,
        amount: Number(transferForm.amount),
        description: transferForm.description,
      });
      setMessage({
        type: 'success',
        text: `Transfer successful! ${money(transferForm.amount)} sent from ${res.data.accountNumber}. New balance: ${money(res.data.balance)}`,
      });
      setTransferForm({ ...transferForm, amount: '', description: '' });
    } catch (err) {
      setMessage({ type: 'error', text: getErrorMessage(err) });
    } finally {
      setLoading(false);
    }
  };

  const amountField = (form, setter) => (
    <div className="field">
      <label>Amount (Rs.)</label>
      <input
        name="amount"
        type="number"
        min="0.01"
        step="0.01"
        value={form.amount}
        onChange={update(setter)}
        placeholder="0"
        required
      />
    </div>
  );

  return (
    <div>
      <h1 className="page-title">Deposit / Withdraw / Transfer</h1>
      <p className="page-sub">Deposit, withdraw, or transfer money between accounts.</p>

      {message && (
        <div className={message.type === 'success' ? 'alert-success' : 'alert-error'}>
          {message.text}
        </div>
      )}

      <div className="tabs">
        <button className={tab === 'deposit' ? 'tab-btn active' : 'tab-btn'} onClick={() => setTab('deposit')}>
          Deposit
        </button>
        <button className={tab === 'withdraw' ? 'tab-btn active' : 'tab-btn'} onClick={() => setTab('withdraw')}>
          Withdraw
        </button>
        <button className={tab === 'transfer' ? 'tab-btn active' : 'tab-btn'} onClick={() => setTab('transfer')}>
          Transfer
        </button>
      </div>

      {tab === 'deposit' && (
        <div className="card">
          <form onSubmit={handleDeposit}>
            <div className="form-grid">
              <div className="field">
                <label>Account Number</label>
                <input
                  name="accountNumber"
                  value={depositForm.accountNumber}
                  onChange={update(setDepositForm)}
                  placeholder="ACC1234567890"
                  required
                />
              </div>
              {amountField(depositForm, setDepositForm)}
              <div className="field field-full">
                <label>Description (optional)</label>
                <input
                  name="description"
                  value={depositForm.description}
                  onChange={update(setDepositForm)}
                  placeholder="e.g. Salary credit"
                />
              </div>
            </div>
            <div className="btn-row">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Please wait...' : 'Deposit'}
              </button>
            </div>
          </form>
        </div>
      )}

      {tab === 'withdraw' && (
        <div className="card">
          <form onSubmit={handleWithdraw}>
            <div className="form-grid">
              <div className="field">
                <label>Account Number</label>
                <input
                  name="accountNumber"
                  value={withdrawForm.accountNumber}
                  onChange={update(setWithdrawForm)}
                  placeholder="ACC1234567890"
                  required
                />
              </div>
              {amountField(withdrawForm, setWithdrawForm)}
              <div className="field field-full">
                <label>Description (optional)</label>
                <input
                  name="description"
                  value={withdrawForm.description}
                  onChange={update(setWithdrawForm)}
                  placeholder="e.g. ATM withdrawal"
                />
              </div>
            </div>
            <div className="btn-row">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Please wait...' : 'Withdraw'}
              </button>
            </div>
          </form>
          <div className="alert-info" style={{ marginBottom: 0, marginTop: 16 }}>
            Note: Withdrawals cannot exceed the available balance. Enter an amount higher than the
            balance to see the &quot;Insufficient Balance&quot; validation in action.
          </div>
        </div>
      )}

      {tab === 'transfer' && (
        <div className="card">
          <form onSubmit={handleTransfer}>
            <div className="form-grid">
              <div className="field">
                <label>From Account Number</label>
                <input
                  name="fromAccountNumber"
                  value={transferForm.fromAccountNumber}
                  onChange={update(setTransferForm)}
                  placeholder="ACC1234567890"
                  required
                />
              </div>
              <div className="field">
                <label>To Account Number</label>
                <input
                  name="toAccountNumber"
                  value={transferForm.toAccountNumber}
                  onChange={update(setTransferForm)}
                  placeholder="ACC0987654321"
                  required
                />
              </div>
              {amountField(transferForm, setTransferForm)}
              <div className="field">
                <label>Description (optional)</label>
                <input
                  name="description"
                  value={transferForm.description}
                  onChange={update(setTransferForm)}
                  placeholder="e.g. Payment to a friend"
                />
              </div>
            </div>
            <div className="btn-row">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Please wait...' : 'Transfer'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
