// Every Tattva event lives here. To add one, add an entry; the site sorts them by date and
// shows anything on or after today as "upcoming" and everything earlier as "past".
//
// slug     must match the Cloudinary folder "tattva ai/events/<slug>" that holds its photos
// date     the first day, YYYY-MM-DD (sorting and upcoming/past use it)
// when     how the date reads on the site
// cover    Cloudinary public id of the card photo (any photo, ideally from its own folder)
// register optional link for registration; without one the button opens WhatsApp
// news     optional line for the scrolling banner on the home page (upcoming events only)
// hidden   true keeps an event (and its photos) off the site

export const events = [
  {
    slug: 'ai-hackathon-2027',
    title: 'AI Hackathon',
    type: 'Hackathon',
    date: '2027-04-01',
    when: 'April 2027',
    venue: 'Hyderabad',
    summary: 'Teams build a working AI project in two days and present it to the judges. We will share the dates and open registration soon.',
    cover: 'file3_ndjme3',
    news: 'Dates and registration coming soon'
  },
  {
    slug: 'ai-summer-camp-2027',
    title: 'AI Summer Camp 2027',
    type: 'Summer camp',
    date: '2027-04-24',
    when: 'End of April 2027',
    venue: 'A partner school in Hyderabad, plus an online group',
    summary: 'Students learn how AI works and build their own projects with AI tools. Registration opens soon.',
    cover: '/events/summer-camp-2027.jpg',
    coverFit: 'contain',
    news: 'Registration opens shortly'
  },
  {
    slug: 'srinidhi-2026-11',
    title: 'AI session at Srinidhi International School',
    type: 'School session',
    date: '2026-11-04',
    when: '4 November 2026',
    venue: 'Srinidhi International School, Hyderabad',
    summary: 'A hands-on session on how AI works and where students already use it.',
    cover: 'IMG_3294_s0hsq5'
  },
  {
    slug: 'sloka-ceremony',
    title: 'Student recognition day at Sloka The School',
    type: 'Ceremony',
    date: '2026-06-18',
    when: '18 June 2026',
    venue: 'Sloka The School, Manikonda',
    summary: 'Students who finished the Tattva AI programme were recognised in front of the school.',
    cover: 'file5_ipg4l5'
  },
  {
    slug: 'summer-camp-steps',
    title: 'AI Summer Camp at Steps The School',
    type: 'Summer camp',
    date: '2026-06-01',
    when: 'June 2026',
    venue: 'Steps The School, Miyapur',
    summary: 'The on-campus summer camp. It ended with project demos and a recognition ceremony on stage.',
    cover: 'IMG_9333_imm86p'
  },
  {
    slug: 'summer-camp-online',
    title: 'AI Summer Camp, online',
    type: 'Summer camp',
    date: '2026-05-20',
    when: 'May 2026',
    venue: 'Online',
    summary: 'Students from different schools joined over video call and built their own models and websites.',
    cover: 'IMG_1685_o5oz2i'
  },
  {
    slug: 'st-martins-demo',
    title: "AI demo at St. Martin's High School",
    type: 'Demo',
    date: '2026-05-15',
    when: 'May 2026',
    venue: "St. Martin's High School, Hyderabad",
    summary: 'A live AI demo for the whole school in the assembly hall.',
    cover: 'file1_r5ij4q'
  },
  { slug: 'principal-meetings', title: 'Principal meetings', date: '2026-05-01', hidden: true },
  { slug: 'home-classes', title: 'Home classes', date: '2026-05-01', hidden: true }
];

const today = () => new Date().toISOString().slice(0, 10);

export const visibleEvents = () => events.filter((event) => !event.hidden);
export const upcomingEvents = () =>
  visibleEvents().filter((event) => event.date >= today()).sort((a, b) => a.date.localeCompare(b.date));
export const pastEvents = () =>
  visibleEvents().filter((event) => event.date < today()).sort((a, b) => b.date.localeCompare(a.date));
export const findEvent = (slug) => visibleEvents().find((event) => event.slug === slug);
