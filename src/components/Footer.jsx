import { Link } from 'react-router-dom';
import TattvaMark, { Arrow } from './TattvaMark';
import { RevealText } from './RevealText';
import { links } from '../content/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-cta">
          <div>
            <RevealText text="Register for the next event" />
            <p>Send us a WhatsApp message and we reply with the dates and the form.</p>
          </div>
          <Link className="btn btn--primary" to="/events">Register for an event<Arrow /></Link>
        </div>

        <div className="footer-links">
          <div>
            <p>AI events for school students in Hyderabad.</p>
            <p style={{ marginTop: 16 }}><a className="link" href={links.chat} target="_blank" rel="noreferrer">WhatsApp us<Arrow /></a></p>
          </div>
          <div>
            <h3>Events</h3>
            <ul>
              <li><Link to="/events">Upcoming events</Link></li>
              <li><Link to="/events#past">Past events</Link></li>
              <li><Link to="/schools">For schools</Link></li>
            </ul>
          </div>
          <div>
            <h3>Tattva</h3>
            <ul>
              <li><Link to="/about">About and team</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>

        <p className="footer-word" aria-hidden="true"><TattvaMark />tattva.ai</p>
        <div className="footer-legal">
          <span>&copy; {new Date().getFullYear()} Tattva AI, Hyderabad</span>
          <a href={links.email}>team@tattva-ai.in</a>
        </div>
      </div>
    </footer>
  );
}
