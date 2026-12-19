import { artist } from '../data/artist';
import ContactLinks from '../components/ContactLinks';

export default function Artist() {
  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">BEHIND THE CANVAS</p>
        <h1>
          The <em>artist.</em>
        </h1>
      </section>

      <section className="artist-profile">
        <div className="profile-image">
          <img src={artist.portrait} alt={`Portrait of ${artist.name}`} />
        </div>

        <div className="profile-copy">
          <p className="eyebrow">{artist.title}</p>
          <h2>{artist.name}</h2>
          <p className="profile-lead">{artist.introduction}</p>
          <p>{artist.statement}</p>
          <span className="sample-copy">
            Temporary introduction and artist statement
          </span>
          <dl>
            {Object.entries(artist.information).map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="artist-story">
        <p className="eyebrow">A LITTLE MORE</p>
        <div>
          <h2>A life in looking.</h2>
          <p>{artist.biography}</p>
          <p>{artist.technique}</p>
        </div>
      </section>

      <section className="contact-section">
        <div>
          <p className="eyebrow">LET’S CONNECT</p>
          <h2>
            Every conversation
            <br />
            is a new <em>beginning.</em>
          </h2>
        </div>

        <div>
          <p>
            For artwork enquiries, collaborations,
            <br />
            or simply to say hello.
          </p>
          <ContactLinks />
          <p className="sample-copy">Contact details will be added soon.</p>
        </div>
      </section>
    </>
  );
}
