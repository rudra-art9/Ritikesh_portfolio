import { useEffect, useState } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ArtworkLightbox from './components/ArtworkLightbox';
import Home from './pages/Home';
import Painting from './pages/Painting';
import Artist from './pages/Artist';
import { artworks } from './data/artworks';
export default function App() {
 const [selected, setSelected] = useState(null); const { pathname } = useLocation();
 useEffect(() => { window.scrollTo(0, 0); setSelected(null); document.title = `${pathname === '/artist' ? 'The Artist' : pathname === '/painting' ? 'Selected Paintings' : 'Paintings & Observations'} — Artist Name`; }, [pathname]);
 return <><a className="skip-link" href="#main">Skip to content</a><div className="site-shell"><Navbar/><main id="main" key={pathname}><Routes><Route path="/" element={<Home onSelect={setSelected}/>}/><Route path="/painting" element={<Painting onSelect={setSelected}/>}/><Route path="/artist" element={<Artist/>}/><Route path="*" element={<section className="page-heading"><p className="eyebrow">PAGE NOT FOUND</p><h1>A little <em>lost?</em></h1><Link className="text-link" to="/">Return to the gallery →</Link></section>}/></Routes></main><Footer/></div>{selected && <ArtworkLightbox items={artworks} selected={selected} onSelect={setSelected} onClose={() => setSelected(null)}/>}</>;
}
