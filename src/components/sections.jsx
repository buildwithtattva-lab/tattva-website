import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import TattvaMark, { Arrow } from './TattvaMark';
import { RevealText, CountUp } from './RevealText';
import { img } from '../lib/cld';
import { faqs } from '../content/seo';
import { links, stats, instagramPosts, testimonials, team, moreTeam, partnerSchools } from '../content/site';

/* Upcoming events: rows beside one photo that changes to the row in focus. */
export function UpcomingEvents({ events, heading = 'Upcoming events' }) {
  const [active, setActive] = useState(0);
  if (!events.length) {
    return (
      <section className="section" id="upcoming" aria-labelledby="upcoming-h">
        <div className="wrap">
          <div className="section-head"><RevealText id="upcoming-h" text={heading} /></div>
          <p className="empty">New dates are coming soon. <a className="link" href={links.chat} target="_blank" rel="noreferrer">Message us on WhatsApp</a> and we tell you first.</p>
        </div>
      </section>
    );
  }
  return (
    <section className="section" id="upcoming" aria-labelledby="upcoming-h">
      <div className="wrap">
        <div className="section-head">
          <RevealText id="upcoming-h" text={heading} />
          <p>Message us on WhatsApp to register. We send the dates, the venue and the form.</p>
        </div>
        <div className="peek">
          <div>
            <ul className="peek__list">
              {events.map((event, i) => (
                <li key={event.slug}>
                  <button
                    type="button"
                    className="peek__row"
                    aria-pressed={i === active}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                  >
                    <strong>{event.title}</strong>
                    <span>{event.summary}</span>
                    <span className="peek__when">{event.when}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="peek__actions">
              <a className="btn btn--primary" href={events[active].register || links.register(events[active].title)} target="_blank" rel="noreferrer">
                Register for {events[active].title}<Arrow />
              </a>
            </div>
          </div>
          <div className={`peek__photo${events[active].coverFit === 'contain' ? ' is-poster' : ''}`}>
            {events.map((event, i) => (
              <img
                key={event.slug}
                className={[i === active ? 'is-on' : '', event.coverFit === 'contain' ? 'is-contain' : ''].join(' ').trim() || undefined}
                src={img(event.cover, 'c_fill,g_auto:faces,w_1200,h_960')}
                alt={i === active ? event.title : ''}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* How an event runs: three steps; the photo beside them follows the step in view. */
const steps = [
  {
    title: 'Learn the AI basics',
    text: 'What a model is, how it learns from examples, and where students already run into AI every day.',
    photo: img('WhatsApp_Image_2026-05-17_at_20.59.38_czgmxz', 'c_fill,g_auto:faces,w_900,h_675'),
    alt: "A Tattva mentor teaching a hall of students at St. Martin's"
  },
  {
    title: 'Build with AI tools',
    text: 'Students build their own projects with the latest AI tools we teach in the session.',
    photo: img('IMG_1671_izyot2', 'c_fill,w_900,h_675'),
    alt: 'A student training an image model on his webcam in Teachable Machine'
  },
  {
    title: 'Present and get recognised',
    text: 'Each student shows what they built. The best work is recognised in front of the class and the school.',
    photo: img('student-presenting-websites-with-ai', 'c_fill,g_auto:faces,w_900,h_675'),
    alt: 'A student presenting his project on building websites with AI'
  }
];

export function HowItRuns() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    el.classList.add('flow--wait');
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-in'); observer.disconnect(); }
    }, { threshold: 0.25 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="how" aria-labelledby="how-h">
      <div className="wrap">
        <div className="section-head">
          <RevealText id="how-h" text="How a Tattva event runs" />
          <p>A camp runs over several days and a hackathon over two, but the path is the same.</p>
        </div>
        <ol className="flow" ref={ref}>
          {steps.map((s, i) => (
            <li key={s.title} style={{ '--i': i }}>
              <img src={s.photo} alt={s.alt} loading="lazy" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* The green band: the numbers, and the logo drawing itself once it comes into view. */
export function NumbersBand() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    document.documentElement.classList.add('js-draw');
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-drawn'); observer.disconnect(); }
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section section--green" aria-labelledby="numbers-h">
      <div className="wrap band">
        <div>
          <div className="section-head" style={{ marginBottom: 0 }}>
            <RevealText id="numbers-h" text="Over 1,000 students have built with AI at Tattva events." />
            <p>Across more than 10 partner schools in Hyderabad, on campus and online.</p>
          </div>
          <dl className="band__facts">
            <div><dt>Students</dt><dd><CountUp value={stats.students} /></dd></div>
            <div><dt>Partner schools</dt><dd><CountUp value={stats.schools} /></dd></div>
          </dl>
        </div>
        <div className="band__mark" ref={ref}><TattvaMark className="" /></div>
      </div>
    </section>
  );
}

/* Event cards linking to each event's gallery page. */
export function EventCards({ events }) {
  return (
    <div className="cards">
      {events.map((event) => (
        <Link className="card" to={`/events/${event.slug}`} key={event.slug}>
          <div className="card__img">
            <img src={img(event.cover, 'c_fill,g_auto:faces,w_900,h_675')} alt="" loading="lazy" />
          </div>
          <span className="card__tag">{event.type}</span>
          <h3>{event.title}</h3>
          <p>{event.when}</p>
        </Link>
      ))}
    </div>
  );
}

/* Instagram: Instagram's own embeds of the posts listed in content/site.js. */
export function InstagramPosts() {
  useEffect(() => {
    if (window.instgrm) { window.instgrm.Embeds.process(); return; }
    if (document.querySelector('script[src="https://www.instagram.com/embed.js"]')) return;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.instagram.com/embed.js';
    document.body.appendChild(script);
  }, []);

  return (
    <section className="section" aria-labelledby="ig-h">
      <div className="wrap">
        <div className="section-head section-head--row">
          <div><RevealText id="ig-h" text="Tattva on Instagram" /><p>Reels and photos from our latest sessions and camps.</p></div>
          <a className="link" href={links.instagram} target="_blank" rel="noreferrer">See @tattvahq on Instagram<Arrow /></a>
        </div>
        <div className="ig">
          {instagramPosts.map((url) => (
            <div className="ig__item" key={url}>
              <blockquote className="instagram-media" data-instgrm-permalink={url} data-instgrm-version="14">
                <a href={url} target="_blank" rel="noreferrer">View this post on Instagram</a>
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Voices() {
  return (
    <section className="section section--green voices-section" aria-labelledby="voices-h">
      <div className="wrap">
        <h2 id="voices-h" className="voices__label">What schools and parents say</h2>
        <div className="voices">
          {testimonials.map((t) => (
            <figure className="voice" key={t.name}>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption><strong>{t.name}</strong>, {t.role}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Team({ heading = 'The people behind Tattva', intro }) {
  return (
    <section className="section" aria-labelledby="team-h">
      <div className="wrap">
        <div className="section-head">
          <RevealText id="team-h" text={heading} />
          {intro && <p>{intro}</p>}
        </div>
        <div className="team" style={{ '--n': team.length }}>
          {team.map((person) => (
            <figure key={person.name}>
              <img src={person.image} alt={`Portrait of ${person.name}`} loading="lazy" />
              <h3>{person.name}</h3>
              {person.role && <p>{person.role}</p>}
            </figure>
          ))}
        </div>
        <ul className="team-more">
          {moreTeam.map((g) => (
            <li key={g.names}><strong>{g.names}</strong>{g.role && <span>{g.role}</span>}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Booking Tattva for a school. */
export function SchoolsOffer({ id }) {
  return (
    <section className="section" id={id} aria-labelledby="schools-h">
      <div className="wrap split split--flip">
        <div>
          <div className="section-head">
            <RevealText id="schools-h" text="Tattva events at your school" />
            <p>We bring AI sessions, demos, summer camps and hackathons to your campus, and end each one with students presenting their work. {partnerSchools.slice(0, -1).join(', ')} and {partnerSchools.at(-1)} have hosted us.</p>
          </div>
          <ul className="rows">
            <li><strong>AI session or demo</strong><span>For one class or the whole school, in your hall</span></li>
            <li><strong>Summer camp</strong><span>Over the holidays, on your campus</span></li>
            <li><strong>Hackathon</strong><span>Teams from your school build and present</span></li>
          </ul>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <a className="btn btn--soft" href={links.school} target="_blank" rel="noreferrer">Book a school event<Arrow /></a>
          </div>
        </div>
        <img className="photo-tall" src={img('file1_r5ij4q', 'c_fill,g_auto,w_1000,h_1250')} alt="A Tattva mentor presenting on screen to students at St. Martin's High School" loading="lazy" />
      </div>
    </section>
  );
}

export function Questions() {
  return (
    <section className="section section--surface" aria-labelledby="faq-h">
      <div className="wrap">
        <div className="section-head"><RevealText id="faq-h" text="Questions parents and schools ask" /></div>
        <div className="faq">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
