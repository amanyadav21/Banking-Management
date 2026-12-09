import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/create-account', label: 'Create Account' },
  { to: '/accounts', label: 'All Accounts' },
  { to: '/account-details', label: 'Account Details' },
  { to: '/money-action', label: 'Deposit / Withdraw / Transfer' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo-box">
        <div className="logo-mark">B</div>
        <div>
          <div className="logo-title">Banking</div>
          <div className="logo-sub">Management System</div>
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

      <div className="sidebar-note">
        Frontend: ReactJS<br />
        Backend: Spring Boot<br />
        Database: MySQL
      </div>
    </aside>
  );
}
