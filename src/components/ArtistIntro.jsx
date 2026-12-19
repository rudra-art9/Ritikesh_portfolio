import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { artist } from '../data/artist';
export default function ArtistIntro() { return <section className="artist-intro"><div className="intro-image"><img src={artist.portrait} alt="Temporary illustration of a sunlit artist's studio; artist portrait to be added" loading="lazy"/><span className="image-note">STUDIO PLACEHOLDER</span></div><div className="intro-copy"><span className="eyebrow">BEHIND THE CANVAS</span><h2>A practice in<br/>paying attention.</h2><p>{artist.statement}</p><span className="sample-copy">Sample artist statement</span><Link className="text-link" to="/artist">Meet the artist <ArrowUpRight size={17}/></Link></div></section>; }
