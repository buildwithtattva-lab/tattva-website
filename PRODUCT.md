# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Parents and school leaders, weighted equally. Parents decide whether their child joins a Tattva event (summer camp, hackathon, session). Principals and school management decide whether to host Tattva at their school. Students (school age, roughly grades 4–12) are the subject of the site, shown through their work and events, but not its primary reader.

## Product Purpose

Tattva AI (Hyderabad) runs hands-on AI events for school students: summer camps (on-site and online), hackathons, and in-school sessions and demos. The aim is that students understand how AI practically works and can build their own things with it. Success: visitors register for upcoming events, and schools ask to host one.

## Positioning

Events where students build working things with AI, not lectures about AI. Proof is the students' own projects (websites, image-recognition models trained in Teachable Machine) and certificate ceremonies held at partner schools.

## Operating Context

- Three actions, all must be reachable from every page: register for an upcoming event (primary); message Tattva on WhatsApp (+91 88869 45890); book an event for a school.
- Events change often. The team updates them by asking Claude to edit a single events data file; past-event photos live in Cloudinary folders `tattva ai/events/<event-slug>/` (cloud `douykqzxx`). Adding a folder and an entry must be enough to publish a new event.
- Deployed on Vercel as a Vite + React SPA.

## Capabilities and Constraints

- Pages: Home, Events (upcoming + past, each past event with its photo gallery), About, Contact.
- Dropped: separate pages for Student Programs, Faculty Training, For Schools. Hosting at a school becomes one call to action.
- Public past events: Srinidhi International School AI session (4 Nov 2026); Sloka The School certificate ceremony; AI Summer Camp closing ceremony at Steps The School; AI Summer Camp (online); St. Martin's High School AI demo.
- Not public: principal meetings, home classes (photos kept in Cloudinary only).
- Upcoming events: none confirmed yet (an AI hackathon and AI summer camp are planned types).
- Copy says "students", not "kids".

## Brand Commitments

- Name: Tattva AI (wordmark "tattva.ai"); logo at `public/assets/icons/updated logoo (1).png`.
- Existing palette from the logo: deep teal #002B2B, teal #008080, ivory #FBFAF3. The user has not said these are binding.
- Reference the user shared: telli.com (short declarative headlines, one primary CTA plus a text-link secondary, proof early).

## Evidence on Hand

- Numbers (user-confirmed, from the current site): 10+ partner schools, 1000+ students.
- Testimonials (user-confirmed real): Principal Tanusree, Sloka The School; Dean, Steps The School; a parent, Hyderabad. Text in `src/pages/HomePage.jsx` (`testimonials`).
- Student work: project videos and screenshots in the Cloudinary event folders (summer-camp-online).
- Event photos: ~56 public photos across five event folders.
- Not approved for display: school logos. Do not show logo strips. Do not invent other numbers, quotes or partners.

## Product Principles

1. Show students building, not slogans about AI.
2. The next event is always one tap away.
3. Every claim is backed by a real photo, project or quote.
4. Updating events must never need a designer or a code change beyond one data entry.
