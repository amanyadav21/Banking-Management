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
        text: `Deposit ho gaya! ${res.data.accountNumber} ka naya balance: ${money(res.data.balance)}`,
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
        text: `Withdraw ho gaya! ${res.data.accountNumber} ka naya balance: ${money(res.data.balance)}`,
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
        text: `Transfer ho gaya! ${res.data.accountNumber} se ${money(transferForm.amount)} bhej diya. Naya balance: ${money(res.data.balance)}`,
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
      <p className="page-sub">Paisa jama karo, nikalo, ya ek account se dusre me bhejo.</p>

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
                  placeholder="jaise: Salary aayi"
                />
              </div>
            </div>
            <div className="btn-row">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Please wait...' : 'Deposit Karo'}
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
                  placeholder="jaise: ATM se nikala"
                />
              </div>
            </div>
            <div className="btn-row">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Please wait...' : 'Withdraw Karo'}
              </button>
            </div>
          </form>
          <div className="alert-info" style={{ marginBottom: 0, marginTop: 16 }}>
            Note: Balance se zyada paisa manga to backend rok dega — "Insufficient Balance" wala message
            interview me zaroor dikhana.
          </div>
        </div>
      )}

      {tab === 'transfer' && (
        <div className="card">
          <form onSubmit={handleTransfer}>
            <div className="form-grid">
              <div className="field">
                <label>From Account Number (kis ka paisa)</label>
                <input
                  name="fromAccountNumber"
                  value={transferForm.fromAccountNumber}
                  onChange={update(setTransferForm)}
                  placeholder="ACC1234567890"
                  required
                />
              </div>
              <div className="field">
                <label>To Account Number (kisko bhejna hai)</label>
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
                  placeholder="jaise: Dosto ko bheja"
                />
              </div>
            </div>
            <div className="btn-row">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Please wait...' : 'Transfer Karo'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
