import ContactLinks from './ContactLinks';
import { artist } from '../data/artist';
export default function Footer() { return <footer className="site-footer"><span>© {new Date().getFullYear()} {artist.name}</span><span className="footer-note"></span><ContactLinks /></footer>; }
