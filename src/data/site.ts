// ─────────────────────────────────────────────────────────────
// ALL THE WEBSITE TEXT LIVES HERE.
// Edit this file to change company details, services and projects.
// Anything marked "PLACEHOLDER" should be replaced with real info.
// ─────────────────────────────────────────────────────────────

export const company = {
  name: 'Altara Builders',
  legalName: 'AltaraBuilders LLP',
  tagline: 'Built on trust, built to last',
  city: 'Mysuru',
  region: 'Mysuru, Karnataka',
  founded: 2026,
  email: 'info@altarabuilders.com',
  // PLACEHOLDER: real phone, address and office hours
  phone: '+91 00000 00000',
  address: 'Office address, Mysuru, Karnataka, PIN',
  hours: 'Mon to Sat, 9:30 AM to 6:30 PM',
};

export const about = {
  intro:
    'Founded in 2026, AltaraBuilders LLP is a Mysuru-based residential apartment construction and development firm dedicated to creating modern, durable and thoughtfully engineered living spaces.',
  body:
    'Structured as a Limited Liability Partnership, the firm is newly established, while our partners bring more than 10 years of hands-on experience in construction. They combine deep industry knowledge with strong technical, financial and administrative capabilities to deliver end-to-end residential apartment solutions grounded in transparency and long-term value.',
  overview:
    "From pre-construction planning and architectural design to full turnkey handover, we combine structural precision with disciplined project management. Guided by our partners' decade-plus construction expertise, every project is built on integrity, quality craftsmanship and timely delivery, earning the lasting confidence of homeowners, landowners and investors.",
  vision:
    'To be the most trusted standard for residential excellence, shaping communities that combine timeless architecture with sustainable, modern living.',
  mission:
    'To deliver thoughtfully designed, structurally superior homes with complete transparency, honouring every timeline, budget and promise we make to our homeowners.',
};

// Photos: put files in /public/photos/ and write their paths here.
// Until a photo is set, the site shows a drawing in the brand colours.
export const photos: { hero?: string; about?: string; why?: string } = {
  // hero: '/photos/hero.jpg',
  // about: '/photos/team-on-site.jpg',
  // why: '/photos/building.jpg',
};

// Numbers shown under About. Only use facts the client has confirmed.
export const stats = [
  { value: '10+', label: 'Years of partner experience in construction' },
  { value: '6', label: 'Core capabilities, under one roof' },
  { value: '100%', label: 'Turnkey, from planning to handover' },
  { value: `${company.founded}`, label: `Founded in ${company.region}` },
];

export type Service = {
  slug: string;
  title: string;
  short: string; // used in the scrolling strip
  description: string;
  points: string[];
  // which drawing to show until a photo is added
  drawing: 'apartment' | 'commercial' | 'house' | 'interior' | 'hero';
  image?: string; // optional photo, e.g. '/photos/apartments.jpg'
};

// The client's core capabilities
export const services: Service[] = [
  {
    slug: 'apartment-construction',
    title: 'Residential Apartment Construction',
    short: 'Apartment Construction',
    description:
      'Our core work. We build modern, durable apartment buildings either as complete turnkey projects or through contract execution on your land.',
    points: ['Turnkey projects', 'Contract execution', 'Durable materials', 'Modern finishes'],
    drawing: 'apartment',
  },
  {
    slug: 'architectural-design',
    title: 'Architectural & Structural Design',
    short: 'Architectural Design',
    description:
      'Thoughtful layouts with plenty of light and ventilation, backed by sound structural engineering so every building is safe and built to last.',
    points: ['Architectural planning', 'Structural engineering', 'Approval drawings'],
    drawing: 'hero',
  },
  {
    slug: 'pre-construction',
    title: 'Pre-Construction Planning & Feasibility',
    short: 'Planning & Feasibility',
    description:
      'Before ground is broken, we study the site, costs and approvals so landowners and investors know exactly what a project will take.',
    points: ['Site and feasibility study', 'Cost planning', 'Approvals', 'Schedules'],
    drawing: 'commercial',
  },
  {
    slug: 'interior-exterior',
    title: 'Interior & Exterior Design',
    short: 'Interior & Exterior Design',
    description:
      'Facades, common areas and apartment interiors designed and finished to a consistent, modern standard.',
    points: ['Facade design', 'Interiors', 'Common areas', 'Landscaping'],
    drawing: 'interior',
  },
  {
    slug: 'land-development',
    title: 'Land Development & Project Management',
    short: 'Land Development',
    description:
      'We develop land into residential projects and manage every stage with disciplined schedules, budgets and quality checks.',
    points: ['Land development', 'Joint development', 'Project management', 'Quality control'],
    drawing: 'house',
  },
  {
    slug: 'maintenance',
    title: 'Post-Handover Maintenance',
    short: 'Post-Handover Maintenance',
    description:
      'Our relationship continues after the keys are handed over, with support to keep your building in good shape for years.',
    points: ['Maintenance support', 'Repairs', 'Long-term care'],
    drawing: 'apartment',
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

// PLACEHOLDER projects: replace with Altara's real projects
export const projects: Project[] = [
  { title: 'Project name', size: '00 apartments', category: 'Residential Apartments', location: 'Mysuru', year: '2027', status: 'Ongoing' },
  { title: 'Project name', size: '00 apartments', category: 'Residential Apartments', location: 'Mysuru', year: '2027', status: 'Upcoming' },
  { title: 'Project name', size: '00 apartments', category: 'Residential Apartments', location: 'Mysuru', year: '2028', status: 'Upcoming' },
];

// "Why choose AltaraBuilders LLP", in the client's words
export const values = [
  { title: 'Proven leadership', text: 'Backed by partners with over 10 years of experience in the construction industry.' },
  { title: 'Quality craftsmanship', text: 'Focus on durable materials, structural integrity and modern residential finishes.' },
  { title: 'Transparent execution', text: 'Clear planning, honest communication and accountability at every construction milestone.' },
  { title: 'On-time delivery', text: 'Disciplined project management aimed at meeting committed schedules without compromising quality.' },
  { title: 'End-to-end solutions', text: 'Seamless support from initial design and approvals through final handover and maintenance.' },
];

export const nav = [
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Services' },
  { href: '/projects/', label: 'Projects' },
  { href: '/#process', label: 'Process' },
  { href: '/#contact', label: 'Contact' },
];

export const process = [
  { title: 'Planning and feasibility', text: 'We study the site, costs and approvals, so you know what the project will take.' },
  { title: 'Design and approvals', text: 'Architectural and structural design, with all statutory approvals in place.' },
  { title: 'Construction', text: 'Disciplined project management and quality checks at every milestone.' },
  { title: 'Interiors and exteriors', text: 'Facades, common areas and modern residential finishes.' },
  { title: 'Handover and maintenance', text: 'Turnkey handover, followed by support after you move in.' },
];
