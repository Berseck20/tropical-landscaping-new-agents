// TypeScript interfaces for all data types
// Every field traces back to a specific section in research-tropical-landscaping.md

// ─── Navigation ───────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

// ─── Business / Site ───────────────────────────────────────────────

export interface BusinessInfo {
  name: string;                    // Section 1
  legalName: string;               // Section 1
  tagline: string;                 // Section 1
  description: string;             // Section 1
  yearFounded: number;             // Section 1
  yearsInBusiness: string;        // Section 1 — "22+"
  phone: string;                   // Section 4
  email: string;                   // Section 4
  address: Address;                // Section 3
  website: string;                 // Section 4
  quoteUrl: string;                // Section 4
  contactUrl: string;              // Section 4
  socialLinks: SocialLinks;        // Section 11
  googleReviewLink: string;       // Section 6
}

export interface Address {
  street: string;                  // Section 3
  suite: string;                   // Section 3
  city: string;                    // Section 3
  state: string;                   // Section 3
  zip: string;                     // Section 3
  full: string;                    // Computed
  mapsLink: string;                // Section 3
}

export interface SocialLinks {
  facebook: string | null;         // Section 11
  instagram: string | null;        // Section 11
  pinterest: string | null;        // Section 11
  youtube: string | null;         // Section 11
  linkedin: string | null;        // Section 11
}

// ─── Services ──────────────────────────────────────────────────────

export interface Service {
  id: string;                      // Computed slug
  name: string;                    // Section 2
  description: string;             // Section 2
  category: string;                // Section 2
  icon: string;                    // Mapped icon name
  ctaText: string;                 // Section 20
}

export interface Product {
  id: string;                      // Computed slug
  name: string;                    // Section 2
  description: string;             // Section 2
  category: string;                // Section 2
  ctaText: string;                 // Section 20
}

// ─── CTAs ──────────────────────────────────────────────────────────

export type CTALevel = 'primary' | 'secondary' | 'micro';

export interface CTA {
  text: string;                    // Section 20
  level: CTALevel;                  // Section 20
  placement: string;                // Section 20
  href: string;                    // Computed
  style: string;                   // Section 20
}

// ─── Objections ────────────────────────────────────────────────────

export interface Objection {
  id: number;                      // Section 21
  objection: string;               // Section 21
  counter: string;                 // Section 21
  evidence: string;                // Section 21
  placement: string;               // Section 21
  approach: string;                // Section 21
}

// ─── Testimonials ──────────────────────────────────────────────────

export interface Testimonial {
  quote: string;                   // Section 6 — verbatim
  reviewer: string;                // Section 6
  location: string;                // Section 6
  source: string;                  // Section 6
  starRating: number | null;       // Section 6 — [NOT FOUND]
  date: string | null;             // Section 6 — [NOT FOUND]
}

// ─── Founder / Team ────────────────────────────────────────────────

export interface Founder {
  name: string;                    // Section 7
  title: string;                   // Section 7
  bio: string;                     // Section 7 — verbatim
  familyStatement: string;         // Section 7
  yearsExperience: number;         // Section 7
  photoAlt: string;                // Section 24
}

// ─── Trust Signals ─────────────────────────────────────────────────

export interface TrustStat {
  icon: string;                    // Mapped
  value: string;                   // Section 22
  label: string;                   // Section 22
}

export interface TrustSignal {
  text: string;                    // Section 8
  source: string;                  // Section 8
}

// ─── FAQ ────────────────────────────────────────────────────────────

export interface FAQItem {
  question: string;                // Derived from Section 21 + niche
  answer: string;                  // Derived from research data
}

// ─── Service Area ──────────────────────────────────────────────────

export interface ServiceArea {
  counties: string[];              // Section 3
  cities: string[];                // Section 3
  neighborhoods: string[];         // Section 3
}

// ─── Gallery ────────────────────────────────────────────────────────

export interface GalleryImage {
  src: string;                     // Section 24
  alt: string;                     // Section 24
  category: string;                // Section 24
}

// ─── SEO ────────────────────────────────────────────────────────────

export interface SEOData {
  title: string;                   // Section 19
  description: string;             // Section 19
  primaryKeyword: string;          // Section 19
  secondaryKeywords: string[];     // Section 19
  longTailKeywords: string[];      // Section 19
  ogTitle: string;                 // Section 19
  ogDescription: string;           // Section 19
}

// ─── Hero ──────────────────────────────────────────────────────────

export interface HeroData {
  headline: string;                 // Section 17
  supportingText: string;          // Derived from Sections 1, 8, 9
  ctaText: string;                 // Section 20
  locationLine: string;            // Section 3
}
