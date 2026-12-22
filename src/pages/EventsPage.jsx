import { RevealText } from '../components/RevealText';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { UpcomingEvents, EventCards } from '../components/sections';
import { upcomingEvents, pastEvents } from '../content/events';

export default function EventsPage() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <header className="wrap page-head">
        <h1>Events</h1>
        <p>Hackathons, summer camps and school sessions for students in Hyderabad. Register for the next one, or open a past event to see its photos.</p>
      </header>
      <UpcomingEvents events={upcomingEvents()} heading="Coming up" />
      <section className="section section--surface" id="past" aria-labelledby="past-h">
        <div className="wrap">
          <div className="section-head"><RevealText id="past-h" text="Past events" /></div>
          <EventCards events={pastEvents()} />
        </div>
      </section>
    </>
  );
}
