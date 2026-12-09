import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CreateAccount from './pages/CreateAccount.jsx';
import AllAccounts from './pages/AllAccounts.jsx';
import AccountDetails from './pages/AccountDetails.jsx';
import MoneyAction from './pages/MoneyAction.jsx';

export default function App() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route path="/accounts" element={<AllAccounts />} />
          <Route path="/account-details" element={<AccountDetails />} />
          <Route path="/money-action" element={<MoneyAction />} />
        </Routes>
        <footer className="footer">
          Banking Management System — ReactJS + Spring Boot + MySQL
        </footer>
      </main>
    </div>
  );
}
