import { Arrow } from '../components/TattvaMark';
import { links } from '../content/site';
import { img } from '../lib/cld';

export default function ContactPage() {
  return (
    <>
      <header className="wrap page-head">
        <h1>Contact Tattva</h1>
        <p>WhatsApp is the fastest way to reach us, for registrations and for school bookings.</p>
      </header>
      <section className="section" style={{ paddingTop: 0 }} aria-label="Ways to reach us">
        <div className="wrap split">
          <ul className="contact-list">
            <li>
              <div><strong>Register a student</strong><span>We send the dates, venue and form</span></div>
              <a className="btn btn--primary" href={links.register()} target="_blank" rel="noreferrer">Register on WhatsApp<Arrow /></a>
            </li>
            <li>
              <div><strong>Book an event at your school</strong><span>Sessions, demos, camps and hackathons</span></div>
              <a className="link" href={links.school} target="_blank" rel="noreferrer">Book a school event<Arrow /></a>
            </li>
            <li>
              <div><strong>Email</strong><span>For anything else</span></div>
              <a className="link" href={links.email}>team@tattva-ai.in</a>
            </li>
            <li>
              <div><strong>Instagram</strong><span>Photos and reels from our events</span></div>
              <a className="link" href={links.instagram} target="_blank" rel="noreferrer">@tattvahq</a>
            </li>
          </ul>
          <img className="photo-tall" src={img('IMG_9292_fb7oee', 'c_fill,g_auto:faces,w_1000,h_1250')} alt="A student being recognised at the Steps summer camp" loading="lazy" />
        </div>
      </section>
    </>
  );
}
