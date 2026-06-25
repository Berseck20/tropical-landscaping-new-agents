import type { Service, Product } from './types';

// ─── Core Services ─────────────────────────────────────────────────
// Source: research-tropical-landscaping.md Section 2 (Services table)

export const services: Service[] = [
  {
    id: 'artificial-turf',
    name: 'Artificial Turf',
    description:
      'Imagine a world where mowing, edging, watering, and slaving over your lawn didn\'t exist. With our help, you can make this vision a reality! Implementing artificial turf into your outdoor space will keep the exterior of your home pristine during every season and relieve you of hours of unnecessary labor.',
    category: 'Installation',
    icon: 'grass',
    ctaText: 'Ask About Artificial Turf',
  },
  {
    id: 'irrigation-drainage',
    name: 'Irrigation and Drainage',
    description:
      'The foundation of any healthy lawn begins with the proper irrigation necessary to ensure that your greenery stays lush all year long. We offer automated irrigation systems, sprinkler repair, and drainage mechanisms for even water distribution and lower water bills.',
    category: 'Installation/Maintenance',
    icon: 'droplets',
    ctaText: 'Ask About Irrigation & Drainage',
  },
  {
    id: 'landscape-design',
    name: 'Landscape Design',
    description:
      'One should never overlook the great impact thoughtful landscaping can have on the face of a home. Transform your exterior from a simple shell to an oasis abundant in lush textures and greenery that is guaranteed to increase your curb appeal.',
    category: 'Design/Installation',
    icon: 'palette',
    ctaText: 'Ask About Landscape Design',
  },
  {
    id: 'landscape-lighting',
    name: 'Landscape Lighting',
    description:
      'Let landscape lightings enhance your oasis. Our professional landscape team increases your outdoor living space day and night. Our state of the art landscape systems allows homeowners and businesses alike to enhance their foliage and increase their property value.',
    category: 'Installation',
    icon: 'sun',
    ctaText: 'Ask About Landscape Lighting',
  },
  {
    id: 'lawn-care',
    name: 'Lawn Care',
    description:
      'Based out of Jupiter, Florida, Tropical Landscaping offers affordable lawn care maintenance services throughout Northern Palm Beach and Martin Counties. Includes weed control, fertilization, and monthly landscaping services.',
    category: 'Maintenance',
    icon: 'leaf',
    ctaText: 'Ask About Lawn Care',
  },
  {
    id: 'tree-trimming',
    name: 'Tree Trimming & Stump Removal',
    description:
      'For years, our company has kept Jupiter\'s trees in top shape. Services include trimming, stump grinding, and removal. Experienced with royal palms, live oak, and mahogany trees. Safety-focused with the latest and most efficient technology.',
    category: 'Maintenance/Removal',
    icon: 'tree-pine',
    ctaText: 'Ask About Tree Trimming',
  },
];

// ─── Products ───────────────────────────────────────────────────────
// Source: research-tropical-landscaping.md Section 2 (Products table)

export const products: Product[] = [
  {
    id: 'decorative-pebbles',
    name: 'Decorative Pebbles and Stones',
    description:
      'Installation of decorative rocks and stones in a wide range of colors, shapes, and sizes — from boulders to pebbles. Sourced from local businesses. Longer lifetime than mulch, withstands Florida storms.',
    category: 'Hardscape Materials',
    ctaText: 'Ask About Decorative Pebbles',
  },
  {
    id: 'patios-walkways',
    name: 'Patios and Walkways',
    description:
      'Paver and walkway installation including driveway paving and patio installation. Includes sod bordering and irrigation management. Pavers are replaceable if stained.',
    category: 'Hardscape Installation',
    ctaText: 'Ask About Patios & Walkways',
  },
];
