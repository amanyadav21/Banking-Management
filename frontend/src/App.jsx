import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CreateAccount from './pages/CreateAccount.jsx';
import AllAccounts from './pages/AllAccounts.jsx';
import AccountDetails from './pages/AccountDetails.jsx';
import MoneyAction from './pages/MoneyAction.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import { isLoggedIn } from './services/api.js';

// Bina login ke banking pages nahi khulenge, seedha /login pe bhej dega
function ProtectedRoute({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="layout">
      {!isAuthPage && <Sidebar />}
      <main className="main">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/create-account" element={<ProtectedRoute><CreateAccount /></ProtectedRoute>} />
          <Route path="/accounts" element={<ProtectedRoute><AllAccounts /></ProtectedRoute>} />
          <Route path="/account-details" element={<ProtectedRoute><AccountDetails /></ProtectedRoute>} />
          <Route path="/money-action" element={<ProtectedRoute><MoneyAction /></ProtectedRoute>} />
        </Routes>
        <footer className="footer">
          Banking Management System — ReactJS + Spring Boot + MySQL + JWT
        </footer>
      </main>
    </div>
  );
}
