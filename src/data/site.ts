// ─────────────────────────────────────────────────────────────
// ALL THE WEBSITE TEXT LIVES HERE.
// Edit this file to change company details, services and projects.
// Anything marked "PLACEHOLDER" should be replaced with real info.
// ─────────────────────────────────────────────────────────────

export const company = {
  name: 'Altara Builders',
  tagline: 'Built on trust, built to last',
  // PLACEHOLDER: real phone, address, city and year founded
  phone: '+91 00000 00000',
  email: 'info@altarabuilders.com',
  address: 'Office address, City, State, PIN',
  city: 'Your City',
  founded: 2010,
  hours: 'Mon to Sat, 9:30 AM to 6:30 PM',
};

// Photos: put files in /public/photos/ and write their paths here.
// Until a photo is set, the site shows a drawing in the brand colours.
export const photos: { hero?: string; about?: string; why?: string } = {
  // hero: '/photos/hero.jpg',
  // about: '/photos/team-on-site.jpg',
  // why: '/photos/building.jpg',
};

export const stats = [
  // PLACEHOLDER numbers
  { value: '15+', label: 'Years of experience' },
  { value: '120+', label: 'Projects delivered' },
  { value: '2M+', label: 'Sq. ft. constructed' },
  { value: '98%', label: 'On-time handovers' },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  image?: string; // optional photo, e.g. '/photos/apartments.jpg'
};

export const services: Service[] = [
  {
    slug: 'residential-apartments',
    title: 'Residential Apartments',
    short: 'Multi-storey apartment projects planned for comfort, safety and long-term value.',
    description:
      'From land planning and approvals to structure, finishing and handover, we deliver apartment projects that families are proud to call home. Every building is designed for natural light, ventilation and efficient use of space.',
    points: [
      'Site planning and statutory approvals',
      'RCC structures built to code',
      'Amenities: parking, lifts, power backup, landscaping',
      'Transparent timelines and quality checks',
    ],
  },
  {
    slug: 'commercial-complexes',
    title: 'Commercial Complexes',
    short: 'Office buildings, retail and mixed-use spaces built for business.',
    description:
      'We build commercial spaces that work hard for their owners and tenants: efficient floor plates, strong frontage, reliable services and finishes that hold up to daily use.',
    points: [
      'Office, retail and mixed-use buildings',
      'Large-span structures and facades',
      'MEP coordination: electrical, plumbing, HVAC, fire safety',
      'Delivery on fixed schedules',
    ],
  },
  {
    slug: 'residential-houses',
    title: 'Residential Houses',
    short: 'Independent homes and villas, built around the way you live.',
    description:
      'Whether it is a family home on your own plot or a villa, we take care of design coordination, construction and finishing, so you deal with one team from foundation to keys.',
    points: [
      'Independent houses, duplexes and villas',
      'Design support with your architect or ours',
      'Clear, itemised cost estimates',
      'Regular site updates for the owner',
    ],
  },
  {
    slug: 'interior-work',
    title: 'Interior Work',
    short: 'Complete interiors for homes, offices and shops.',
    description:
      'Our interior team handles everything inside the four walls: layouts, false ceilings, modular kitchens, wardrobes, flooring, lighting and furniture, delivered turnkey.',
    points: [
      'Modular kitchens and wardrobes',
      'False ceilings, lighting and flooring',
      'Office and retail fit-outs',
      'Turnkey execution with a single point of contact',
    ],
  },
];

export type Project = {
  title: string;
  category: string;
  location: string;
  year: string;
  status: 'Completed' | 'Ongoing' | 'Upcoming';
  size?: string; // e.g. '48 apartments' or '12,000 sq. ft.'
  // Optional: put a photo in /public/projects/ and write its path here,
  // e.g. image: '/projects/green-heights.jpg'
  image?: string;
};

// PLACEHOLDER projects: replace with Altara's real work
export const projects: Project[] = [
  { title: 'Altara Residency', size: '48 apartments', category: 'Residential Apartments', location: 'City', year: '2024', status: 'Completed' },
  { title: 'Altara Business Park', size: '1,20,000 sq. ft.', category: 'Commercial Complexes', location: 'City', year: '2025', status: 'Ongoing' },
  { title: 'Lakeview Villa', size: '4,500 sq. ft.', category: 'Residential Houses', location: 'City', year: '2023', status: 'Completed' },
  { title: 'Corporate Office Fit-out', size: '18,000 sq. ft.', category: 'Interior Work', location: 'City', year: '2024', status: 'Completed' },
  { title: 'Altara Heights', size: '96 apartments', category: 'Residential Apartments', location: 'City', year: '2026', status: 'Upcoming' },
  { title: 'Market Square Plaza', size: '60 shops', category: 'Commercial Complexes', location: 'City', year: '2022', status: 'Completed' },
];

export const values = [
  { title: 'Quality first', text: 'Tested materials, skilled workmanship and checks at every stage of construction.' },
  { title: 'Honest pricing', text: 'Clear estimates up front, with no hidden costs added later.' },
  { title: 'On-time delivery', text: 'Realistic schedules that we plan carefully and stick to.' },
  { title: 'One team', text: 'Construction and interiors under one roof, so you have one point of contact.' },
];

export const nav = [
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Services' },
  { href: '/projects/', label: 'Projects' },
  { href: '/#process', label: 'Process' },
  { href: '/#contact', label: 'Contact' },
];

export const process = [
  { title: 'Consultation', text: 'We visit the site and understand your needs, timeline and budget.' },
  { title: 'Design and estimate', text: 'Drawings, approvals and a clear, itemised quote.' },
  { title: 'Construction', text: 'Skilled crews, quality checks at every stage and regular updates.' },
  { title: 'Finishing and interiors', text: 'Flooring, fixtures, kitchens, lighting and furniture.' },
  { title: 'Handover', text: 'Final inspection, documents and the keys to your new space.' },
];
