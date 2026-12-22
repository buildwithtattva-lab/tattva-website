import { RevealText } from '../components/RevealText';
import { NumbersBand, Team, Voices } from '../components/sections';
import { img } from '../lib/cld';

export default function AboutPage() {
  return (
    <>
      <header className="wrap page-head">
        <h1>About Tattva AI</h1>
        <p>Tattva AI was founded by educators and technologists who saw that schools needed practical AI education, taught by doing. So we run events where students learn how AI works and then build with it.</p>
      </header>
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="why-h">
        <div className="wrap split">
          <div>
            <div className="section-head">
              <RevealText id="why-h" text="Why we teach through events" />
              <p>Students already use AI every day. At a Tattva event they find out how it works, make something of their own with AI tools, and show it to the class.</p>
            </div>
            <ul className="rows">
              <li><strong>Hackathons</strong><span>Teams build and present a working AI project</span></li>
              <li><strong>Summer camps</strong><span>On a partner campus, with an online group</span></li>
              <li><strong>School sessions and demos</strong><span>For one class or the whole school</span></li>
            </ul>
          </div>
          <img className="photo-tall" src={img('IMG_9303_ghvfjw', 'c_fill,g_auto:faces,w_1000,h_1250')} alt="Students at the Steps summer camp" loading="lazy" />
        </div>
      </section>
      <NumbersBand />
      <Team heading="The team" />
      <Voices />
    </>
  );
}
