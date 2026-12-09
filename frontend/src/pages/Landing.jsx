import { Link } from 'react-router-dom';
import {
  BoltIcon,
  CardIcon,
  CheckIcon,
  ListIcon,
  LockIcon,
  ShieldIcon,
  TransferIcon,
  WalletIcon,
} from '../components/Icons.jsx';

const features = [
  {
    icon: <WalletIcon />,
    title: 'Account Management',
    text: 'Open and manage savings or current accounts from one clean dashboard.',
  },
  {
    icon: <TransferIcon />,
    title: 'Fast Money Transfers',
    text: 'Move money between accounts in seconds with built-in balance checks.',
  },
  {
    icon: <ListIcon />,
    title: 'Transaction History',
    text: 'Every deposit, withdrawal and transfer recorded with the balance after it.',
  },
  {
    icon: <ShieldIcon />,
    title: 'Secure by Design',
    text: 'JWT login, BCrypt-hashed passwords and protected APIs keep data safe.',
  },
];

const whyPoints = [
  {
    title: 'Full-stack banking app',
    text: 'React frontend, Spring Boot REST API backend and MySQL database, deployed on Vercel and Railway.',
  },
  {
    title: 'Layered, interview-ready code',
    text: 'Controller, Service and Repository layers with DTOs, validation and global error handling.',
  },
  {
    title: 'Safe money movement',
    text: 'Insufficient-balance checks and database transactions ensure money is never lost mid-transfer.',
  },
  {
    title: 'Built for clarity',
    text: 'Clean APIs, consistent responses and a complete transaction trail for every account.',
  },
];

export default function Landing() {
  return (
    <div className="landing">
      {/* ---------- Top navigation ---------- */}
      <header className="landing-nav">
        <div className="brand-lockup">
          <div className="logo-mark brand-mark">K</div>
          <div>
            <div className="brand-name">Kosha Bank</div>
            <div className="brand-sub">Banking Management</div>
          </div>
        </div>

        <nav className="landing-links">
          <a href="#features">Features</a>
          <a href="#security">Security</a>
          <a href="#why">Why Kosha Bank</a>
        </nav>

        <div className="nav-cta">
          <Link to="/login" className="btn btn-secondary btn-small">
            Login
          </Link>
          <Link to="/register" className="btn btn-primary btn-small">
            Create Account
          </Link>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <section className="landing-hero">
        <div className="hero-copy">
          <div className="hero-eyebrow">Kosha Bank &bull; Secure Digital Banking</div>
          <h1>
            Banking made simple, <span className="accent">secure</span> and fast.
          </h1>
          <p className="hero-lead">
            Open accounts, deposit and withdraw funds, transfer money instantly and track every
            transaction — all in one modern banking experience.
          </p>

          <div className="hero-cta">
            <Link to="/login" className="btn btn-primary">
              Login to Your Account
            </Link>
            <Link to="/register" className="btn btn-gold">
              Create Account
            </Link>
          </div>

          <div className="hero-points">
            <span className="hero-point">
              <span className="check-dot"><CheckIcon /></span> JWT Secure Login
            </span>
            <span className="hero-point">
              <span className="check-dot"><CheckIcon /></span> Instant Transfers
            </span>
            <span className="hero-point">
              <span className="check-dot"><CheckIcon /></span> Full Transaction History
            </span>
          </div>
        </div>

        <div className="bank-card-visual">
          <div className="bank-card">
            <div className="bc-top">
              <span className="bc-brand">Kosha Bank</span>
              <span className="bc-type">PLATINUM</span>
            </div>
            <div className="bc-chip"></div>
            <div className="bc-number">5242 &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; 2026</div>
            <div className="bc-bottom">
              <div>
                <div className="bc-label">Card Holder</div>
                <div className="bc-value">Valued Customer</div>
              </div>
              <div>
                <div className="bc-label">Valid Thru</div>
                <div className="bc-value">12 / 28</div>
              </div>
            </div>
          </div>

          <div className="float-card fc-success">
            <span className="float-icon success"><CheckIcon /></span>
            <span>
              Transfer
              <br />
              Successful
            </span>
          </div>

          <div className="float-card fc-balance">
            <span className="float-icon gold"><BoltIcon /></span>
            <span>
              Instant Transfers
              <br />
              <strong>24/7 Access</strong>
            </span>
          </div>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section className="landing-section" id="features">
        <div className="section-head">
          <div className="section-eyebrow">Banking Features</div>
          <h2>Everything you need to manage money</h2>
          <p>Core banking operations, thoughtfully designed and developer-proven.</p>
        </div>

        <div className="feature-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Why choose ---------- */}
      <section className="landing-section why-grid" id="why">
        <div>
          <div className="section-eyebrow">Why Choose Our Banking System?</div>
          <h2 className="section-heading">Modern banking benefits, built the right way</h2>
          <p className="section-lead">
            A complete full-stack application where the interface, APIs and database work together
            like a real banking product.
          </p>
          <div className="hero-cta">
            <Link to="/register" className="btn btn-primary">
              Get Started
            </Link>
            <a href="#security" className="btn btn-secondary">
              See Security
            </a>
          </div>
        </div>

        <div>
          {whyPoints.map((point) => (
            <div className="why-item" key={point.title}>
              <span className="check-dot big"><CheckIcon /></span>
              <div>
                <h4>{point.title}</h4>
                <p>{point.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Security ---------- */}
      <section className="landing-section" id="security">
        <div className="section-head">
          <div className="section-eyebrow">Secure &amp; Reliable Banking</div>
          <h2>Bank-grade security in every request</h2>
          <p>Your money and data stay protected at every layer of the application.</p>
        </div>
        <div className="security-band">
          <div className="security-item">
            <div className="security-icon"><LockIcon /></div>
            <h3>JWT Authentication</h3>
            <p>Login issues a secure token valid for 24 hours. Every banking request is verified with it.</p>
          </div>
          <div className="security-item">
            <div className="security-icon"><ShieldIcon /></div>
            <h3>Hashed Passwords</h3>
            <p>Passwords are stored with BCrypt hashing — plain passwords are never saved in the database.</p>
          </div>
          <div className="security-item">
            <div className="security-icon"><CardIcon /></div>
            <h3>Protected APIs</h3>
            <p>Banking endpoints require a valid token and return a clean 401 response without one.</p>
          </div>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="cta-band">
        <div className="cta-card">
          <h2>Ready to bank smarter?</h2>
          <p>Create your account in a minute and experience secure, modern digital banking.</p>
          <div className="hero-cta" style={{ justifyContent: 'center' }}>
            <Link to="/register" className="btn btn-gold">
              Create Account
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="landing-footer">
        <div className="footer-grid">
          <div>
            <div className="brand-lockup">
              <div className="logo-mark brand-mark">K</div>
              <div>
                <div className="brand-name">Kosha Bank</div>
                <div className="brand-sub">Banking Management</div>
              </div>
            </div>
            <p className="footer-about">
              A modern full-stack banking application built with React, Spring Boot and MySQL.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <Link to="/login">Login</Link>
            <Link to="/register">Create Account</Link>
            <a href="#features">Features</a>
            <a href="#security">Security</a>
            <a href="#why">Why Kosha Bank</a>
          </div>

          <div>
            <h4>Banking</h4>
            <Link to="/login">Dashboard</Link>
            <Link to="/login">Accounts</Link>
            <Link to="/login">Transfers</Link>
            <Link to="/login">Transaction History</Link>
          </div>
        </div>

        <div className="footer-bottom">&copy; 2026 Kosha Bank. Banking Management System.</div>
      </footer>
    </div>
  );
}
