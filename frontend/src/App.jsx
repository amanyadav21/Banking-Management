import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Landing from './pages/Landing.jsx';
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

// Home pe login hai to Dashboard, warna public Landing page
function Home() {
  return isLoggedIn() ? <Dashboard /> : <Landing />;
}

export default function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';
  const isPublicLanding = location.pathname === '/' && !isLoggedIn();
  const hideSidebar = isAuthPage || isPublicLanding;

  return (
    <div className="layout">
      {!hideSidebar && <Sidebar />}
      <main className="main">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Home />} />
          <Route path="/create-account" element={<ProtectedRoute><CreateAccount /></ProtectedRoute>} />
          <Route path="/accounts" element={<ProtectedRoute><AllAccounts /></ProtectedRoute>} />
          <Route path="/account-details" element={<ProtectedRoute><AccountDetails /></ProtectedRoute>} />
          <Route path="/money-action" element={<ProtectedRoute><MoneyAction /></ProtectedRoute>} />
        </Routes>
        {!hideSidebar && (
          <footer className="footer">
            &copy; 2026 Kosha Bank. Banking Management System.
          </footer>
        )}
      </main>
    </div>
  );
}
