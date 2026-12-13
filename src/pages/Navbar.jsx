import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';

const links = [
  ['/', 'Home'],
  ['/projects', 'Projects'],
  ['/about', 'About'],
  ['/blog', 'Blog'],
];

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  function toggle() {
    document.documentElement.classList.toggle('dark', !dark);
    localStorage.setItem('theme', dark ? 'light' : 'dark');
    setDark(!dark);
  }

  return (
    <button className="icon-link" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggle}>
      {dark ? <FiSun /> : <FiMoon />}
    </button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header" onKeyDown={event => event.key === 'Escape' && close()}>
      <div className="wrap top-bar">
        <Link to="/" onClick={close} className="brand">
          <img src="/mark.svg" width="35" height="35" alt="" />Rohaan
        </Link>
        <nav id="navigation" className={open ? 'is-open' : ''} aria-label="Main">
          {links.map(([url, name]) => (
            <NavLink key={url} to={url} onClick={close}>{name}</NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <a href="#contact" onClick={close} className="button contact-button">
            Contact <FiArrowUpRight />
          </a>
          <button aria-expanded={open} aria-controls="navigation" className="icon-link menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}
