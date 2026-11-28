// Page titles, descriptions and the structured data search engines and AI assistants read.
// Used in the browser (components/Seo.jsx) and at build time (scripts/prerender-meta.mjs).
import { visibleEvents, findEvent } from './events.js';

export const siteUrl = 'https://tattva-ai.in';

export const pages = {
  '/': {
    title: 'Tattva AI: AI events, classes and hackathons for school students in Hyderabad',
    description: 'Tattva AI runs hands-on AI events for school students in Hyderabad: AI hackathons, AI summer camps, online AI classes and AI sessions for schools. Over 1,000 students so far.'
  },
  '/events': {
    title: 'AI hackathons, summer camps and AI classes in Hyderabad | Tattva AI',
    description: 'Upcoming AI hackathons, AI summer camps and online AI classes for school students in Hyderabad, plus photos from every past Tattva AI event.'
  },
  '/about': {
    title: 'About Tattva AI: AI education for school students in Hyderabad',
    description: 'Meet the educators and technologists behind Tattva AI, the Hyderabad team teaching school students how AI works through hands-on events.'
  },
  '/schools': {
    title: 'AI for schools in Hyderabad: sessions, camps and hackathons | Tattva AI',
    description: 'Bring AI to your school in Hyderabad. Tattva AI runs AI sessions, demos, summer camps and hackathons on campus, each ending with students presenting what they built.'
  },
  '/contact': {
    title: 'Contact Tattva AI, Hyderabad',
    description: 'Register a student for a Tattva AI event or book an AI session for your school in Hyderabad, on WhatsApp or by email.'
  }
};

export const faqs = [
  {
    q: 'Where can school students learn AI in Hyderabad?',
    a: 'Tattva AI runs hands-on AI events for school students in Hyderabad: hackathons, summer camps and sessions at partner schools, plus online classes. Students learn how AI works and build their own projects with AI tools.'
  },
  {
    q: 'Do you run online AI classes?',
    a: 'Yes. Our online summer camp brought together students from different schools over video call, and built their own projects with AI tools.'
  },
  {
    q: 'What is a Tattva AI hackathon?',
    a: 'Teams of students build a working AI project over two days, with Tattva mentors on hand, and present it at the end. The next one is in April 2027.'
  },
  {
    q: 'Can Tattva AI run an AI programme at our school?',
    a: 'Yes. We run AI sessions, demos, summer camps and hackathons on school campuses across Hyderabad. Srinidhi International, Sloka, Steps and St. Martin\'s have hosted us. Message us on WhatsApp to book.'
  },
  {
    q: 'What do students build?',
    a: 'Their own projects, built with the latest AI tools we teach during the event. Each student presents what they made at the end.'
  }
];

export const metaFor = (pathname) => {
  if (pathname.startsWith('/events/')) {
    const event = findEvent(pathname.split('/')[2]);
    if (event) {
      return {
        title: `${event.title} | Tattva AI, Hyderabad`,
        description: `${event.summary} ${event.when}, ${event.venue}.`
      };
    }
  }
  return pages[pathname] || pages['/'];
};

const organization = {
  '@type': 'EducationalOrganization',
  '@id': `${siteUrl}/#org`,
  name: 'Tattva AI',
  alternateName: ['tattva.ai', 'Tattva-AI'],
  url: `${siteUrl}/`,
  logo: `${siteUrl}/favicon.svg`,
  email: 'team@tattva-ai.in',
  description: 'Hands-on AI events for school students in Hyderabad: AI hackathons, AI summer camps, online AI classes and AI sessions for schools.',
  areaServed: { '@type': 'City', name: 'Hyderabad' },
  address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressRegion: 'Telangana', addressCountry: 'IN' },
  sameAs: ['https://www.instagram.com/tattvahq/'],
  knowsAbout: ['Artificial intelligence education', 'AI for school students', 'AI hackathons', 'AI summer camps', 'Online AI classes', 'AI for schools']
};

const eventSchema = (event) => ({
  '@type': 'Event',
  name: event.title,
  description: event.summary,
  startDate: event.date,
  eventAttendanceMode: event.venue === 'Online' ? 'https://schema.org/OnlineEventAttendanceMode' : 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  location: event.venue === 'Online'
    ? { '@type': 'VirtualLocation', url: `${siteUrl}/events/${event.slug}` }
    : { '@type': 'Place', name: event.venue, address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressCountry: 'IN' } },
  organizer: { '@id': `${siteUrl}/#org` },
  url: `${siteUrl}/events/${event.slug}`
});

export const structuredData = (pathname) => {
  const graph = [organization, { '@type': 'WebSite', name: 'Tattva AI', url: `${siteUrl}/`, publisher: { '@id': `${siteUrl}/#org` } }];
  if (pathname === '/') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    });
  }
  if (pathname === '/' || pathname === '/events') graph.push(...visibleEvents().map(eventSchema));
  if (pathname.startsWith('/events/')) {
    const event = findEvent(pathname.split('/')[2]);
    if (event) graph.push(eventSchema(event));
  }
  return { '@context': 'https://schema.org', '@graph': graph };
};

export const routes = () => ['/', '/events', '/about', '/schools', '/contact', ...visibleEvents().map((e) => `/events/${e.slug}`)];
