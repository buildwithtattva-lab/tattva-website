import { Link } from 'react-router-dom';
import { Arrow } from '../components/TattvaMark';
import { UpcomingEvents, HowItRuns, NumbersBand, EventCards, InstagramPosts, Voices, Team, SchoolsOffer, Questions } from '../components/sections';
import { upcomingEvents, pastEvents } from '../content/events';
import { img } from '../lib/cld';

// The hero grid: eight event photos, each used only here on the home page.
const wall = [
  'WhatsApp_Image_2026-05-17_at_20.59.41_o2j09p',
  'IMG_3302_qpo4yy',
  'IMG_9330_fphvzq',
  'IMG20260618085005_bxgkn2',
  'IMG-20260618-WA0060_oady24',
  'IMG_3307_hmzbsh',
  'IMG-20260618-WA0054_avcoxb',
  'IMG_3316_z7tj6n'
];

// The phone hero: these photos cross-fade one after another (the grid above is desktop only).
const phoneSlides = [
  'IMG_3302_qpo4yy',
  'IMG_9330_fphvzq',
  'IMG20260618085005_bxgkn2',
  'IMG-20260618-WA0054_avcoxb',
  'WhatsApp_Image_2026-05-17_at_20.59.41_o2j09p'
];

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-h">
        <div className="hero__wall" aria-hidden="true">
          {wall.map((id, i) => (
            <img key={id} src={img(id, 'c_fill,g_auto:faces,w_720,h_900')} alt="" fetchPriority={i < 4 ? 'high' : 'auto'} />
          ))}
        </div>
        <div className="hero__phone" role="img" aria-label="Photos from Tattva AI events: students at sessions, camps and recognition days">
          {phoneSlides.map((id, i) => (
            <img key={id} src={img(id, 'c_fill,g_auto:faces,w_860,h_1000')} alt="" loading={i === 0 ? 'eager' : 'lazy'} style={{ '--i': i }} />
          ))}
        </div>
        <div className="wrap hero__inner">
          <div className="hero__box">
            <h1 id="hero-h">Hands-on AI events for students</h1>
            <p>Hackathons, summer camps and school sessions in Hyderabad where students build their own AI projects. Over 1,000 students so far.</p>
            <div className="btn-row">
              <Link className="btn btn--primary" to="/events">Register for an event<Arrow /></Link>
              <Link className="btn btn--soft" to="/schools">Book a school event</Link>
            </div>
          </div>
        </div>
      </section>

      <UpcomingEvents events={upcomingEvents()} />
      <HowItRuns />
      <NumbersBand />

      <section className="section section--surface" aria-labelledby="recent-h">
        <div className="wrap">
          <div className="section-head section-head--row">
            <div><h2 id="recent-h">Recent events</h2><p>Each event has its own photo gallery.</p></div>
            <Link className="link" to="/events#past">See all past events<Arrow /></Link>
          </div>
          <EventCards events={pastEvents().slice(0, 3)} />
        </div>
      </section>

      <InstagramPosts />
      <Voices />
      <Team intro="Educators and technologists who wanted school students to build with AI, not just hear about it." />
      <SchoolsOffer />
      <Questions />
    </>
  );
}
