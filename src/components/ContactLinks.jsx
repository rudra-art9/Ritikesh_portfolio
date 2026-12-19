import { ArrowUpRight } from 'lucide-react';
import { artist } from '../data/artist';

export default function ContactLinks() {
  return (
    <div className="contact-links">
      {artist.instagram && (
        <a href={artist.instagram} target="_blank" rel="noreferrer">
          Instagram <ArrowUpRight size={14} />
        </a>
      )}
      {artist.email ? (
        <a href={`mailto:${artist.email}`}>
          Email <ArrowUpRight size={14} />
        </a>
      ) : (
        <span title="Add your email in src/data/artist.js">
          Email <span className="pending">coming soon</span>
        </span>
      )}
    </div>
  );
}
