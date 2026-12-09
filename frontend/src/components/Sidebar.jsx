import { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../services/api.js';
import {
  CloseIcon,
  HomeIcon,
  MenuIcon,
  PlusIcon,
  SearchIcon,
  TransferIcon,
  WalletIcon,
} from './Icons.jsx';

const links = [
  { to: '/', label: 'Dashboard', icon: HomeIcon, end: true },
  { to: '/create-account', label: 'Create Account', icon: PlusIcon },
  { to: '/accounts', label: 'All Accounts', icon: WalletIcon },
  { to: '/account-details', label: 'Account Details', icon: SearchIcon },
  { to: '/money-action', label: 'Deposit / Withdraw / Transfer', icon: TransferIcon },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getCurrentUser();
  const [open, setOpen] = useState(false);

  // Route change pe mobile drawer khud band ho jaye
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Drawer khula ho to background scroll lock
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleLogout = () => {
    logoutUser();
    setOpen(false);
    navigate('/login');
  };

  return (
    <>
      <div className="mobile-bar">
        <div className="brand-lockup">
          <div className="logo-mark brand-mark">K</div>
          <div>
            <div className="brand-name">Kosha Bank</div>
            <div className="brand-sub">Banking Management</div>
          </div>
        </div>
        <button
          type="button"
          className="icon-btn"
          aria-label="Open navigation menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <MenuIcon />
        </button>
      </div>

      {open && <div className="nav-backdrop" onClick={() => setOpen(false)} />}

      <aside className={open ? 'sidebar open' : 'sidebar'}>
        <div className="sidebar-head">
          <div className="logo-box">
            <div className="logo-mark">K</div>
            <div>
              <div className="logo-title">Kosha Bank</div>
              <div className="logo-sub">Banking Management</div>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn sidebar-close"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="nav-list">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
              >
                <Icon className="nav-icon" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {user && (
          <div className="sidebar-user">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="user-avatar">{user.name?.trim()?.charAt(0)?.toUpperCase() || 'U'}</div>
              <div className="user-meta">
                <div className="user-name">{user.name}</div>
                <div className="user-email">{user.email}</div>
              </div>
            </div>
            <button
              className="btn btn-secondary"
              style={{ width: '100%', marginTop: 12 }}
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
