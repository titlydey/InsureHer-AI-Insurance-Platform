import { HeartHandshake, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const nav = [
    ['/', 'Home'],
    ['/plans', 'Explore Plans'],
    ['/recommend', 'AI Match']
  ];

  return (
    <header className="navbar-shell">
      <nav className="navbar container">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="brand-icon"><HeartHandshake size={22} /></span>
          <span>Insure<span>Her</span></span>
        </Link>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {nav.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          {user ? (
            <>
              <NavLink to="/dashboard" onClick={() => setOpen(false)}>Dashboard</NavLink>
              <button className="nav-logout" onClick={() => { logout(); setOpen(false); }}><LogOut size={16} /> Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={() => setOpen(false)}>Login</NavLink>
              <Link className="button small" to="/register" onClick={() => setOpen(false)}>Get Started</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
