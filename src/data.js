// Content model for S&S Travel Agency.
// Destination images are hotlinked from Unsplash's CDN (license-clean, free to use).
// Each has a gradient fallback so a failed image still renders as an intentional card.

// Full-bleed hero background: crisp but light enough to stay smooth on mobile.
const IMG = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=78`;
// Smaller source for the service showcase panels.
const SIMG = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

export const destinations = [
  {
    city: 'Paris',
    country: 'France',
    emoji: '🗼',
    tagline: 'Boulevards, lights and the Eiffel skyline.',
    note: '~7h direct from Addis',
    img: IMG('1502602898657-3e91760cbb34'),
    grad: ['#7c3aed', '#c026d3'],
  },
  {
    city: 'London',
    country: 'United Kingdom',
    emoji: '🎡',
    tagline: 'Timeless streets and the Thames at dusk.',
    note: '~8h direct from Addis',
    img: IMG('1546885692-8e7c1b59da2c'),
    grad: ['#4c1d95', '#2563eb'],
  },
  {
    city: 'Dubai',
    country: 'UAE',
    emoji: '🏙️',
    tagline: 'Desert glamour and sky-high ambition.',
    note: '~4h direct from Addis',
    img: IMG('1512453979798-5ea266f8880c'),
    grad: ['#b45309', '#c026d3'],
  },
  {
    city: 'Rome',
    country: 'Italy',
    emoji: '🏛️',
    tagline: 'Ancient stone, espresso and golden light.',
    note: '~6h from Addis',
    img: IMG('1552832230-c0197dd311b5'),
    grad: ['#9d174d', '#7c3aed'],
  },
  {
    city: 'Tokyo',
    country: 'Japan',
    emoji: '🏯',
    tagline: 'Neon nights and quiet temple mornings.',
    note: '~13h via connection',
    img: IMG('1540959733332-eab4deabeeaf'),
    grad: ['#6d28d9', '#db2777'],
  },
  {
    city: 'New York',
    country: 'USA',
    emoji: '🗽',
    tagline: 'The city that never slows down.',
    note: '~16h via connection',
    img: IMG('1496442226666-8d4d0e62e6e9'),
    grad: ['#1e3a8a', '#7c3aed'],
  },
  {
    city: 'Mecca',
    country: 'Saudi Arabia',
    emoji: '🕋',
    tagline: 'For Umrah and Hajj, the journey of a lifetime.',
    note: '~4h direct from Addis',
    img: IMG('1592326871020-04f58c1a52f3'),
    grad: ['#0f766e', '#b45309'],
  },
  {
    city: 'Jerusalem',
    country: 'Israel',
    emoji: '✝️',
    tagline: 'Pilgrimage to the sacred heart of the Holy Land.',
    note: '~4h via connection',
    img: IMG('1686950109008-5cfd6bdff925'),
    grad: ['#b45309', '#7c3aed'],
  },
  {
    city: 'Shanghai',
    country: 'China',
    emoji: '🏙️',
    tagline: 'Where business and the future meet.',
    note: '~11h via connection',
    img: IMG('1538428494232-9c0d8a3ab403'),
    grad: ['#7c3aed', '#db2777'],
  },
];

export const moreDestinations = [
  'Istanbul', 'Jeddah', 'Doha', 'Guangzhou', 'Nairobi', 'Washington D.C.',
  'Frankfurt', 'Bangkok', 'Toronto', 'Riyadh', 'Cairo', 'Johannesburg',
];

const svg = (inner) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

export const services = [
  {
    title: 'International Flight Tickets',
    img: SIMG('1512453979798-5ea266f8880c'),
    desc: 'The best available fares to any city in the world, booked and confirmed in minutes.',
    icon: svg('<path d="M2 16l20-7-9 20-2-9-9-4z"/>'),
  },
  {
    title: 'Domestic Flights',
    img: SIMG('1580320209809-a0c51e645872'),
    desc: 'Ethiopian Airlines routes across the country, including Addis, Bahir Dar, Gondar, Lalibela and more.',
    icon: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>'),
  },
  {
    title: 'Ticket Changes & Refunds',
    img: SIMG('1454496406107-dc34337da8d6'),
    desc: 'Date changes, rebooking and refunds handled quickly, so plans can shift without stress.',
    icon: svg('<path d="M3 12a9 9 0 1 0 3-6.7M3 4v4h4"/>'),
  },
  {
    title: 'Visa Assistance',
    img: SIMG('1581553673739-c4906b5d0de8'),
    desc: 'Clear guidance and document support to give your visa application its best chance.',
    icon: svg('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h6M8 11h8M8 15h5"/>'),
  },
  {
    title: 'Hotel Booking',
    desc: 'Comfortable, well-located stays arranged at your destination for any budget.',
    icon: svg('<path d="M3 21V7l9-4 9 4v14M3 11h18M9 21v-4h6v4"/>'),
  },
  {
    title: 'Tour Packages',
    desc: 'Curated local and international holiday packages with flights, stays and sights in one plan.',
    icon: svg('<circle cx="12" cy="12" r="9"/><path d="m8 8 6 2-2 6-2-4-2-4z"/>'),
  },
  {
    title: 'Travel Insurance',
    desc: 'Peace of mind for the unexpected, with cover arranged alongside your trip.',
    icon: svg('<path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-3z"/><path d="m9 12 2 2 4-4"/>'),
  },
];

// Home "what we do" showcase: the 4 core services + 3 featured travel packages.
export const homeServices = [
  services[0], // International Flight Tickets
  services[1], // Domestic Flights
  services[2], // Ticket Changes & Refunds
  services[3], // Visa Assistance
  {
    title: 'Mecca Travel',
    img: SIMG('1592326871020-04f58c1a52f3'),
    desc: 'Umrah and Hajj packages with flights, visas and accommodation arranged for you.',
  },
  {
    title: 'Religious Travel to Israel',
    img: SIMG('1686950109008-5cfd6bdff925'),
    desc: 'Guided Christian pilgrimage tours to Jerusalem and the Holy Land.',
  },
  {
    title: 'Business Trips',
    img: SIMG('1524231757912-21f4fe3a7200'),
    desc: 'Trade and business travel to Dubai, China and Turkey, arranged end to end.',
  },
];

export const airlines = [
  'Ethiopian Airlines',
  'Emirates',
  'Qatar Airways',
  'Turkish Airlines',
  'flydubai',
];

export const business = {
  name: 'S&S Travel Agency',
  slogan: 'Your connection to your favorite destination.',
  category: 'Airline Ticket Agency',
  city: 'Addis Ababa, Ethiopia',
  rating: '5.0',
  reviews: '9',
  phonePrimary: { display: '091 579 7717', intl: '+251 91 579 7717', tel: '+251915797717' },
  phoneSecondary: { display: '093 054 0573', intl: '+251 93 054 0573', tel: '+251930540573' },
  whatsapp: '251915797717',
  tiktok: 'https://www.tiktok.com/@s_and_s_travel',
  tiktokHandle: '@s_and_s_travel',
  address: 'Nudo Building, Somale Tera, 2nd floor, No. 209',
  addressCity: 'Addis Ababa, Ethiopia',
  mapsDirections: 'https://maps.app.goo.gl/4LyokebqoShu1Pkf8',
  mapsEmbed:
    'https://www.google.com/maps?q=S%26S+Travel+Agent,+Nudo+Building,+Somale+Tera,+Addis+Ababa&output=embed',
  reviewsLink: 'https://www.google.com/search?q=S%26S+Travel+Agent+Addis+Ababa+reviews',
  hours: [
    ['Monday', '8:00 AM to 7:00 PM'],
    ['Tuesday', '8:00 AM to 7:00 PM'],
    ['Wednesday', '8:00 AM to 7:00 PM'],
    ['Thursday', '8:00 AM to 7:00 PM'],
    ['Friday', '8:00 AM to 7:00 PM'],
    ['Saturday', '8:00 AM to 7:00 PM'],
    ['Sunday', 'Closed'],
  ],
};
