export const whatsappNumber = '918886945890';
export const whatsapp = (message) =>
  `https://wa.me/${whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const links = {
  register: (eventTitle) => whatsapp(`Hi Tattva, I want to register for ${eventTitle || 'an event'}.`),
  school: whatsapp('Hi Tattva, we want to book an AI event at our school.'),
  chat: whatsapp(),
  instagram: 'https://www.instagram.com/tattvahq/',
  email: 'mailto:team@tattva-ai.in'
};

export const stats = { students: '1,000+', schools: '10+' };

// Post links from instagram.com/tattvahq. Replace them to show newer posts.
export const instagramPosts = [
  'https://www.instagram.com/reel/Dfh50Wnh8JL/',
  'https://www.instagram.com/reel/DbFky8ShB2Q/',
  'https://www.instagram.com/p/DbpcgBlBY6L/'
];

export const testimonials = [
  {
    quote: 'The AI program by Tattva AI has transformed the way our students learn. The hands-on projects and workshops are exceptional.',
    name: 'Tanusree',
    role: 'Principal, Sloka The School'
  },
  {
    quote: 'My son loved the AI workshop. He built his own app and came home excited every day.',
    name: 'Indu',
    role: 'Parent, Sainikpuri, Hyderabad'
  }
];

const crop = (transform, id) => `https://res.cloudinary.com/douykqzxx/image/upload/f_auto,q_auto,${transform}/${id}`;

export const team = [
  {
    name: 'Vamgipuram Sudha Harikishan',
    role: 'Education leader, 33+ years of experience',
    image: '/team/sudha.png'
  },
  {
    name: 'Ms. M. Swapna',
    role: 'Educator, 19 years of experience',
    image: '/team/swapna.png'
  },
  {
    name: 'Nagaprasad',
    image: crop('c_thumb,g_face,z_0.55,w_600,h_750', 'IMG_3316_z7tj6n')
  },
  {
    name: 'Tejaswini',
    image: '/team/tejaswini.jpg'
  }
];
export const moreTeam = [
  { names: 'Akanksha and Manoj' },
  { names: 'Navtej and Hari', role: 'Photography, video editing and event coordination' }
];

export const partnerSchools = ['Srinidhi International', 'Sloka', 'Steps', "St. Martin's"];
