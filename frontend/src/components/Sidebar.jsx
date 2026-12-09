import { NavLink, useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../services/api.js';

const links = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/create-account', label: 'Create Account' },
  { to: '/accounts', label: 'All Accounts' },
  { to: '/account-details', label: 'Account Details' },
  { to: '/money-action', label: 'Deposit / Withdraw / Transfer' },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="logo-box">
        <div className="logo-mark">B</div>
        <div>
          <div className="logo-title">Bank210</div>
          <div className="logo-sub">Banking Management</div>
        </div>
      </div>

      <nav className="nav-list">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      {user && (
        <div className="sidebar-note" style={{ marginTop: 0, borderTop: 'none', paddingTop: 0 }}>
          <div style={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>{user.name}</div>
          <div style={{ marginBottom: 10 }}>{user.email}</div>
          <button className="btn btn-secondary" style={{ width: '100%' }} onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}

      <div className="sidebar-note">
        Frontend: ReactJS<br />
        Backend: Spring Boot<br />
        Database: MySQL
      </div>
    </aside>
  );
}
