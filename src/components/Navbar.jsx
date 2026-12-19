import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { artist } from '../data/artist';
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { if (!open) return; const close = e => { if (e.key === 'Escape') setOpen(false); }; window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close); }, [open]);
  return <header className="site-header"><Link className="wordmark" to="/">{artist.name}<span className="wordmark-dot">.</span></Link><button className="menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X size={23}/> : <Menu size={23}/>}</button><nav id="navigation" aria-label="Main navigation" className={open ? 'navigation is-open' : 'navigation'}>{[['/', 'Home'], ['/painting', 'Painting'], ['/artist', 'Artist']].map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}</nav></header>;
}
