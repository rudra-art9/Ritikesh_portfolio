import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import ArtworkGallery from '../components/ArtworkGallery';
import ArtistIntro from '../components/ArtistIntro';
import { artworks } from '../data/artworks';
export default function Home({ onSelect }) { return <><section className="home-heading"><div><p className="eyebrow"><span className="tiny-line"/> PAINTINGS & OBSERVATIONS</p><h1>Finding poetry<br/>in the <em>ordinary.</em></h1></div><div className="heading-aside"><p>A collection of moments,<br/>held in colour and form.</p><a className="selected-anchor" href="#selected">SELECTED WORKS <ArrowDown size={15}/></a></div></section><section id="selected" aria-label="Selected paintings"><ArtworkGallery items={artworks.filter(a => a.featured)} onSelect={onSelect} editorial/><div className="collection-link-row"><span className="eyebrow">A SELECTION OF WORKS</span><Link className="text-link" to="/painting">Explore all paintings <ArrowUpRight size={18}/></Link></div></section><ArtistIntro/></>; }
