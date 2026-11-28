import { Link, useParams } from 'react-router-dom';
import Gallery from '../components/Gallery';
import { Arrow } from '../components/TattvaMark';
import { findEvent } from '../content/events';
import { links } from '../content/site';
import { photosFor } from '../lib/cld';
import NotFoundPage from './NotFoundPage';

export default function EventPage() {
  const { slug } = useParams();
  const event = findEvent(slug);
  if (!event) return <NotFoundPage />;

  const items = photosFor(event.slug);
  const upcoming = event.date >= new Date().toISOString().slice(0, 10);

  return (
    <>
      <header className="wrap page-head">
        <Link className="crumb" to="/events">← All events</Link>
        <h1>{event.title}</h1>
        <p>{event.summary}</p>
        <dl className="meta">
          <div><dt>When</dt><dd>{event.when}</dd></div>
          <div><dt>Where</dt><dd>{event.venue}</dd></div>
          <div><dt>Type</dt><dd>{event.type}</dd></div>
        </dl>
        {upcoming && (
          <div className="btn-row" style={{ marginTop: 32 }}>
            <a className="btn btn--primary" href={event.register || links.register(event.title)} target="_blank" rel="noreferrer">Register for this event<Arrow /></a>
          </div>
        )}
      </header>
      <section className="section" style={{ paddingTop: 0 }} aria-label="Photos">
        <div className="wrap">
          {items.length
            ? <Gallery items={items} label={event.title} />
            : <p className="empty">{upcoming ? 'Photos from this event will appear here after it happens.' : 'Photos from this event are coming soon.'}</p>}
        </div>
      </section>
    </>
  );
}
