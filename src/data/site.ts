import type { BusinessInfo, SEOData, HeroData, NavLink, ServiceArea } from './types';

// ─── Business Info ─────────────────────────────────────────────────
// Source: research-tropical-landscaping.md Sections 1, 3, 4, 11

export const businessInfo: BusinessInfo = {
  name: 'Tropical Landscaping LLC',
  legalName: 'Tropical Landscapes LLC',
  tagline: 'Elegant Landscape Design. Exceptional Service.',
  description:
    'As a fully licensed and insured lawn care service landscaper, Tropical Landscaping offering residential and commercial properties a full range of outdoor landscape solutions. Whether you are in need of landscaping renovation, a monthly lawn maintenance package or tree trimming service, our qualified landscapers will work for you. Our experienced and highly skilled landscapers are committed to completing and providing you project with timely completion, utmost professionalism and the detail to quality South Florida residents desire.',
  yearFounded: 2003,
  yearsInBusiness: '22+',
  phone: '(561) 932-6611',
  email: 'info@tropicallandscapingllc.com',
  address: {
    street: '6650 West Indiantown Road',
    suite: 'Suite 325',
    city: 'Jupiter',
    state: 'FL',
    zip: '33458',
    full: '6650 West Indiantown Road, Suite 325, Jupiter, FL 33458',
    mapsLink: 'https://maps.app.goo.gl/AJj5LoZGnR9LMLfr8',
  },
  website: 'https://www.tropicallandscapingllc.com/',
  quoteUrl: 'https://www.tropicallandscapingllc.com/request-a-qoute/',
  contactUrl: 'https://www.tropicallandscapingllc.com/contact-us/',
  socialLinks: {
    facebook: 'https://www.facebook.com/tropicallandscapingllc/',
    instagram: 'https://www.instagram.com/tropicallandscaping6164/',
    pinterest: 'https://www.pinterest.com/tropicallandscaping6164/',
    youtube: null,
    linkedin: null,
  },
  googleReviewLink: 'https://g.page/r/Cfi7xe1T9RAmEAg/review',
};

// ─── SEO Data ──────────────────────────────────────────────────────
// Source: research-tropical-landscaping.md Section 19

export const seoData: SEOData = {
  title: 'Landscaping in Jupiter FL | Tropical Landscaping LLC',
  description:
    'Transform your yard with Jupiter\'s trusted landscaper. 22+ years, certified contractor, bonded & insured. Free quotes for design, lawn care & more.',
  primaryKeyword: 'landscaping Jupiter FL',
  secondaryKeywords: [
    'lawn care Palm Beach Gardens',
    'landscape design Jupiter Florida',
    'tree trimming Jupiter FL',
    'irrigation repair Palm Beach County',
    'artificial turf installation Jupiter',
  ],
  longTailKeywords: [
    'affordable landscaping service near Jupiter FL',
    'family owned landscaper Palm Beach County',
    'commercial lawn maintenance Northern Palm Beach County',
  ],
  ogTitle: 'Landscaping in Jupiter FL | Tropical Landscaping LLC',
  ogDescription:
    'Transform your yard with Jupiter\'s trusted landscaper. 22+ years, certified contractor, bonded & insured. Free quotes for design, lawn care & more.',
};

// ─── Hero Data ─────────────────────────────────────────────────────
// Source: research-tropical-landscaping.md Sections 17, 20, 3

export const heroData: HeroData = {
  headline: 'Transform Your Jupiter Yard Into a Tropical Oasis',
  supportingText:
    'Family-owned since 2003. Certified contractor. Fully licensed, bonded & insured.',
  ctaText: 'Get Your Free Quote',
  locationLine:
    'Serving Jupiter, Palm Beach Gardens & Northern Palm Beach County',
};

// ─── Navigation Links ──────────────────────────────────────────────
// Source: Derived from architecture section plan

export const navLinks: NavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Service Area', href: '#service-area' },
  { label: 'FAQ', href: '#faq' },
];

// ─── Service Area ──────────────────────────────────────────────────
// Source: research-tropical-landscaping.md Section 3

export const serviceArea: ServiceArea = {
  counties: ['Northern Palm Beach County', 'Martin County'],
  cities: [
    'Jupiter',
    'Palm Beach Gardens',
    'Tequesta',
    'Palm Beach',
    'Juno Beach',
    'Singer Island',
    'North Palm Beach',
  ],
  neighborhoods: [
    'Jupiter Country Club',
    'Abacoa',
    'Sonoma',
    'Prada',
    'Rialto',
    "Jonathan's Landing",
    "Admiral's Cove",
    'The Heights',
    'Jupiter Farms',
    'Evergrene',
    'Eastpointe',
  ],
};
