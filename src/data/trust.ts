import type { TrustStat, TrustSignal } from './types';

// ─── Trust Stats (for Trust Bar) ────────────────────────────────────
// Source: research-tropical-landscaping.md Section 22

export const trustStats: TrustStat[] = [
  {
    icon: 'calendar',
    value: '22+',
    label: 'Years in Business',
  },
  {
    icon: 'shield-check',
    value: 'Certified',
    label: 'Town of Jupiter & Palm Beach County',
  },
  {
    icon: 'lock',
    value: 'Bonded',
    label: '& Insured',
  },
  {
    icon: 'wrench',
    value: '6',
    label: 'Core Services',
  },
];

// ─── Trust Signals (for About section + schema) ─────────────────────
// Source: research-tropical-landscaping.md Section 8

export const trustSignals: TrustSignal[] = [
  {
    text: 'Fully licensed and insured lawn care service landscaper',
    source: 'Website homepage',
  },
  {
    text: 'Certified contractor with the Town of Jupiter, Palm Beach County',
    source: 'Website — Family Owned page',
  },
  {
    text: 'Tropical Landscaping Services is bonded and insured',
    source: 'Website — Family Owned page',
  },
  {
    text: 'Family owned and operated since 2003',
    source: 'Website — multiple pages',
  },
];
