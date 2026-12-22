import { RevealText } from '../components/RevealText';
import { HowItRuns, SchoolsOffer, EventCards } from '../components/sections';
import { pastEvents } from '../content/events';

export default function SchoolsPage() {
  return (
    <>
      <header className="wrap page-head">
        <h1>Tattva events for schools</h1>
        <p>Bring a hands-on AI session, demo, summer camp or hackathon to your campus. We bring the mentors and the tools. Your students leave with a project they built and presented.</p>
      </header>
      <SchoolsOffer id="book" />
      <HowItRuns />
      <section className="section section--surface" aria-labelledby="hosted-h">
        <div className="wrap">
          <div className="section-head"><RevealText id="hosted-h" text="Schools that have hosted us" /></div>
          <EventCards events={pastEvents().filter((e) => e.venue !== 'Online')} />
        </div>
      </section>
    </>
  );
}
