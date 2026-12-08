// Content model for S&S Travel Agent.
// Destination images are hotlinked from Unsplash's CDN (license-clean, free to use).
// Each has a gradient fallback so a failed image still renders as an intentional card.

const IMG = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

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
    img: IMG('1513635269975-59663e0ac1ad'),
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
    desc: 'The best available fares to any city in the world, booked and confirmed in minutes.',
    icon: svg('<path d="M2 16l20-7-9 20-2-9-9-4z"/>'),
  },
  {
    title: 'Domestic Flights',
    desc: 'Ethiopian Airlines routes across the country — Addis, Bahir Dar, Gondar, Lalibela and more.',
    icon: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>'),
  },
  {
    title: 'Ticket Changes & Refunds',
    desc: 'Date changes, rebooking and refunds handled quickly, so plans can shift without stress.',
    icon: svg('<path d="M3 12a9 9 0 1 0 3-6.7M3 4v4h4"/>'),
  },
  {
    title: 'Visa Assistance',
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
    desc: 'Curated local and international holiday packages — flights, stays and sights in one plan.',
    icon: svg('<circle cx="12" cy="12" r="9"/><path d="m8 8 6 2-2 6-2-4-2-4z"/>'),
  },
  {
    title: 'Travel Insurance',
    desc: 'Peace of mind for the unexpected, with cover arranged alongside your trip.',
    icon: svg('<path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-3z"/><path d="m9 12 2 2 4-4"/>'),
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
  name: 'S&S Travel Agent',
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
  address: 'Nudo Building, Somale Tera — 2nd floor, No. 209',
  addressCity: 'Addis Ababa, Ethiopia',
  mapsDirections: 'https://maps.app.goo.gl/4LyokebqoShu1Pkf8',
  mapsEmbed:
    'https://www.google.com/maps?q=S%26S+Travel+Agent,+Nudo+Building,+Somale+Tera,+Addis+Ababa&output=embed',
  reviewsLink: 'https://www.google.com/search?q=S%26S+Travel+Agent+Addis+Ababa+reviews',
  hours: [
    ['Monday', '8:00 AM – 7:00 PM'],
    ['Tuesday', '8:00 AM – 7:00 PM'],
    ['Wednesday', '8:00 AM – 7:00 PM'],
    ['Thursday', '8:00 AM – 7:00 PM'],
    ['Friday', '8:00 AM – 7:00 PM'],
    ['Saturday', '8:00 AM – 7:00 PM'],
    ['Sunday', 'Closed'],
  ],
};
