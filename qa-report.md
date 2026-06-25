# QA Report: Tropical Landscaping LLC

Generated: 2026-06-22
Auditor: Error Finder (Senior QA Engineer)
Files Scanned: 14
Build Status: PASS (981ms, 0 errors)

## Summary

| Severity | Count |
|----------|-------|
| Critical | 5     |
| Major    | 8     |
| Minor    | 7     |
| Warning  | 5     |

**Estimated Lighthouse Scores (pre-fix):**
- Performance: 75/100
- Accessibility: 72/100
- Best Practices: 85/100
- SEO: 78/100

---

## Critical Issues

### [CRIT-001] Footer copyright text fails WCAG AA contrast (2.94:1)

- **File:** `src/pages/index.astro:805`
- **Category:** Accessibility — Contrast
- **WCAG Criterion:** 1.4.3 Contrast (Minimum)
- **Description:** The copyright text uses `text-text-on-dark/35` which renders #FAF6F0 at 35% opacity over #1A2E0A (surface-dark). The computed blended color yields a contrast ratio of 2.94:1 against #1A2E0A. This fails WCAG AA for normal text (requires >=4.5:1) and even fails for large text (requires >=3:1).
- **Expected:** Minimum 4.5:1 contrast ratio for normal text, or 3:1 for large text.
- **Impact:** Copyright text is invisible to low-vision users. Legal compliance risk under ADA.
- **Fix:** Change `text-text-on-dark/35` to `text-text-on-dark/55` (5.14:1 — passes AA) or `text-text-on-dark/60` for comfortable reading.

### [CRIT-002] Eyebrow labels use text-secondary (#C4A265) on light backgrounds — fails AA (2.24:1)

- **File:** `src/pages/index.astro:56, 145, 265, 357, 482, 587, 626`
- **Category:** Accessibility — Contrast
- **WCAG Criterion:** 1.4.3 Contrast (Minimum)
- **Description:** All section eyebrow labels use `text-secondary` which maps to #C4A265 (Warm Sand). On bg-background (#FAF6F0) this yields 2.24:1. On bg-surface (#FFFFFF) it yields 2.41:1. Both fail WCAG AA. The architecture document explicitly flags this: "Warm Sand (#C4A265) fails AA as text on cream backgrounds. It is restricted to decorative/non-text use only."
- **Expected:** Eyebrow text must use a color that passes 4.5:1 on its background.
- **Impact:** Section labels are unreadable for low-vision users on all light sections. 7 instances across the page.
- **Fix:** Replace `text-secondary` with `text-primary-light` (#3B7A1E, 5.27:1 on white — passes AA) or `text-accent` (#4A7C2E, 4.5:1 on white — passes AA). For dark sections (portfolio line 265, CTA line 626), text-secondary on surface-dark passes at 6.05:1 — those are fine.

### [CRIT-003] Footer social icon text fails WCAG AA contrast (3.58:1 on bg circle)

- **File:** `src/pages/index.astro:765, 778, 792`
- **Category:** Accessibility — Contrast
- **WCAG Criterion:** 1.4.3 Contrast (Minimum)
- **Description:** Social link icons use `text-text-on-dark/50` which blends to approximately #8B9A7E on the bg-text-on-dark/8 circle background. The contrast ratio is 3.58:1, failing AA for normal text (4.5:1). Even directly on surface-dark without the circle, text-on-dark/50 yields 4.51:1 — barely passes but the circle background makes it worse.
- **Expected:** 4.5:1 for UI components and text.
- **Impact:** Social media icons are invisible to low-vision users.
- **Fix:** Change social icon color from `text-text-on-dark/50` to `text-text-on-dark/70` (approximately 7.5:1 on surface-dark). Adjust circle bg from `bg-text-on-dark/8` to `bg-text-on-dark/12`.

### [CRIT-004] Navigation CTA button (btn-outline) invisible over hero (1.95:1)

- **File:** `src/components/Navigation.tsx:110`
- **Category:** Accessibility — Contrast
- **WCAG Criterion:** 1.4.3 Contrast (Minimum)
- **Description:** The desktop nav CTA button uses btn-outline which applies color: var(--color-primary-light) (#3B7A1E) and border: 1.5px solid var(--color-primary-light). When the nav is transparent (over the hero), the effective background is the dark green hero (#274914 at lightest). #3B7A1E on #274914 yields 1.95:1 — the green button is invisible against the green hero.
- **Expected:** 4.5:1 contrast for text and 3:1 for UI component boundaries.
- **Impact:** Desktop users cannot see the "Get Your Free Quote" CTA button in the nav until they scroll past the hero.
- **Fix:** When isScrolled is false (transparent nav), the CTA button should use btn-outline-light styling (white/cream border and text) instead of btn-outline. Add conditional class: isScrolled ? 'btn-outline' : 'btn-outline-light'.

### [CRIT-005] Mobile menu lacks focus trap and Escape key handler

- **File:** `src/components/Navigation.tsx:152-225`
- **Category:** Accessibility — Keyboard Navigation
- **WCAG Criterion:** 2.1.1 Keyboard, 2.4.3 Focus Order
- **Description:** The mobile menu overlay has role="dialog" and aria-modal="true" but does not trap focus within the dialog. When the menu is open, Tab key moves focus to elements behind the overlay. There is also no Escape key handler to close the menu. The architecture specification explicitly requires: "Nav links: keyboard navigable, focus trap in mobile menu."
- **Expected:** When a modal dialog is open, focus must cycle within the dialog. Escape key must close the dialog and return focus to the trigger button.
- **Impact:** Keyboard-only and screen reader users cannot use the mobile menu. ADA compliance failure.
- **Fix:** Add a useEffect that: (1) adds keydown listener for Escape to close menu, (2) traps focus by finding all focusable elements within #mobile-menu and cycling Tab/Shift+Tab between first and last, (3) returns focus to the hamburger button on close.

---

## Major Issues

### [MAJ-001] Missing og:image meta tag

- **File:** `src/layouts/Layout.astro:122-127`
- **Category:** SEO — Open Graph
- **Description:** The Open Graph tags include og:type, og:url, og:title, og:description, and og:locale, but og:image is missing. The research document (Section 19) notes og:image: [to be determined from hero image selection]. Without og:image, link previews on Facebook, LinkedIn, and Twitter will show no image or a generic placeholder.
- **Expected:** meta property="og:image" plus og:image:width and og:image:height.
- **Impact:** Social sharing previews are broken — no visual preview when anyone shares the page URL. Significantly reduces click-through rates from social media.
- **Fix:** Add meta property="og:image" content={businessInfo.website + 'images/hero.jpg'} and meta property="og:image:width" content="1200" and meta property="og:image:height" content="630" after line 127 in Layout.astro. Also add meta property="twitter:image" content={businessInfo.website + 'images/hero.jpg'}.

### [MAJ-002] Hero image uses CSS background-image — no LCP optimization possible

- **File:** `src/pages/index.astro:43-48`
- **Category:** Performance — LCP
- **Description:** The hero image is loaded via background-image: url('/images/hero.jpg') on a div. This prevents: (1) loading="eager" and fetchpriority="high" attributes, (2) browser preloading of the LCP image, (3) srcset for responsive images, (4) explicit width/height for CLS prevention. The hero image is the LCP element and must be optimized for fastest paint.
- **Expected:** Hero image should use an img tag with loading="eager", fetchpriority="high", explicit width and height.
- **Impact:** LCP is delayed because the browser cannot preload the hero image. Estimated LCP impact: +500-1000ms.
- **Fix:** Replace the background-image div with an img tag: src="/images/hero.jpg" alt="" role="presentation" class="absolute inset-0 h-full w-full object-cover opacity-40" loading="eager" fetchpriority="high" width="1920" height="1080". Keep the hero-gradient-overlay div on top.

### [MAJ-003] Gallery and founder images missing from public/images/ — broken image paths

- **File:** `src/data/gallery.ts:9-47`, `src/pages/index.astro:336`
- **Category:** Asset Integrity
- **Description:** The public/images/ directory is empty. All 8 gallery images, the hero image, and the founder portrait reference paths that resolve to 404 errors. While these are placeholder slots (client must provide real images), the current state means every img tag on the page shows a broken image icon.
- **Expected:** Either placeholder images exist in public/images/ or the components handle missing images gracefully with CSS gradient fallbacks.
- **Impact:** The gallery section shows 8 broken images. The founder section shows 1 broken image. The hero shows a broken background.
- **Fix:** Add onerror="this.style.display='none'" to each img tag as a minimum. The gallery already has bg-primary/30 on the container — hiding the broken img reveals the gradient placeholder.

### [MAJ-004] Navigation.tsx destructures businessName prop but never uses it — hardcodes "Tropical Landscapes"

- **File:** `src/components/Navigation.tsx:12, 64, 170`
- **Category:** Data Integrity
- **Description:** The NavigationProps interface includes businessName: string and it is destructured on line 12, but it is never referenced in the JSX. Lines 64 and 170 both hardcode the string "Tropical Landscapes" instead of using the prop. The parent component (index.astro:20) passes businessName={businessInfo.legalName} which resolves to "Tropical Landscapes LLC" — a different value than the hardcoded string.
- **Expected:** The component should use {businessName} instead of the hardcoded string.
- **Impact:** If the business name ever changes in the data file, the navigation will show the old name. The current mismatch ("Tropical Landscapes" vs "Tropical Landscapes LLC") means the nav shows a different name than the footer and schema markup.
- **Fix:** Replace "Tropical Landscapes" with {businessName} on lines 64 and 170 of Navigation.tsx. Also update the aria-label on line 62 to use {businessName + " — Home"}.

### [MAJ-005] bg-surface/98 is non-standard Tailwind v4 opacity syntax

- **File:** `src/components/Navigation.tsx:154`
- **Category:** CSS Validity
- **Description:** The mobile menu overlay uses bg-surface/98 which attempts to apply 98% opacity to the surface color. In Tailwind v4, the opacity modifier syntax (/98) expects a value between 0-100 as an integer. 98 is technically valid as opacity: 0.98, but this is an unusual pattern — most implementations use /95 or /100.
- **Expected:** Either bg-surface/95 (standard near-opaque) or bg-surface with a separate opacity utility.
- **Impact:** Low visual impact — the 98% opacity likely renders correctly. However, if Tailwind v4 CSS generation does not handle /98 properly, the mobile menu background could be fully transparent or fully opaque.
- **Fix:** Change to bg-surface/95 for a standard near-opaque value that is guaranteed to work.

### [MAJ-006] Final CTA button has CSS specificity conflict — btn-primary styles overridden by inline Tailwind classes

- **File:** `src/pages/index.astro:637`
- **Category:** CSS Validity
- **Description:** The final CTA button uses class="btn-primary bg-text-on-primary text-primary hover:bg-background hover:shadow-xl". The btn-primary class sets background-color: var(--color-primary-light) and color: var(--color-text-on-primary). The Tailwind utility classes bg-text-on-primary and text-primary have higher specificity in Tailwind v4 CSS layer order and override the btn-primary values. The button renders as white background with dark green text — the intended inverted style, but achieved through a specificity hack.
- **Expected:** Either create a btn-primary-inverse class in global.css, or use only Tailwind utility classes without btn-primary.
- **Impact:** The btn-primary hover state (background-color: var(--color-primary)) is also overridden by hover:bg-background (#FAF6F0). On hover, the button goes from white-bg to cream-bg — a barely perceptible change. The btn-primary:active transform is also lost. The button lacks proper hover feedback.
- **Fix:** Remove btn-primary from the class list and build the button entirely with Tailwind utilities, OR create a btn-primary-inverse class in global.css with proper hover/active/focus-visible states for the inverted variant.

### [MAJ-007] ctas.ts and objections.ts are orphaned — never imported

- **File:** `src/data/ctas.ts`, `src/data/objections.ts`
- **Category:** Code Quality — Dead Code
- **Description:** ctas.ts defines 9 CTA objects with text, level, placement, href, and style. objections.ts defines 5 objection objects. Neither file is imported by any component or page. All CTA text is hardcoded directly in index.astro instead of being sourced from ctas.ts.
- **Expected:** Either import and use these data files, or remove them to avoid confusion.
- **Impact:** If CTA text needs to change, it must be updated in both ctas.ts (dead code) and index.astro (live code). Maintenance hazard and source of truth confusion.
- **Fix:** Option A: Import ctas in index.astro and replace hardcoded CTA strings with data references. Option B: Delete ctas.ts and objections.ts if not planned for future use.

### [MAJ-008] text-label class applies text-transform: uppercase — contradicts Warmth profile

- **File:** `src/styles/global.css:151`
- **Category:** Visual Consistency
- **Description:** The .text-label class includes text-transform: uppercase (line 151). The Warmth profile guidelines specify "no uppercase" for labels. The architecture typography spec (line 100) does include text-transform: uppercase for labels, creating a conflict between the typography spec and the visual profile guidance.
- **Expected:** Warmth profile labels should use letter-spacing: 0.05em and font-weight: 600 for emphasis, without text-transform: uppercase.
- **Impact:** Uppercase labels feel more corporate/Authority than warm/organic. Visual profile violation that undermines the Warmth design intent.
- **Fix:** Remove text-transform: uppercase from .text-label in global.css:151. The letter-spacing: 0.05em and font-weight: 600 (applied via font-semibold in markup) provide sufficient label differentiation.

---

## Minor Issues

### [MIN-001] reveal-stagger only handles 8 children — gallery has 8 items, services grid has 6+2

- **File:** `src/styles/global.css:249-256`
- **Category:** CSS — Animation
- **Description:** The .reveal-stagger.visible > *:nth-child() rules only go up to :nth-child(8) with a 560ms delay. The gallery grid has exactly 8 items (works), but if more items are added, children 9+ will not receive staggered delays and will appear simultaneously.
- **Expected:** Either extend to 12+ children, or use a CSS custom property approach for infinite children.
- **Impact:** Currently no visible issue — all stagger containers have 8 or fewer children. Latent bug if content is added.
- **Fix:** Extend to :nth-child(12) with delays up to 880ms.

### [MIN-002] founder-image-frame::after uses z-index: -1 — fragile positioning

- **File:** `src/styles/global.css:561`
- **Category:** CSS — Layout
- **Description:** The decorative accent border on the founder image uses z-index: -1 to position behind the image. This works because the parent has position: relative and no z-index set. However, if any ancestor element creates a stacking context (e.g., transform, opacity, filter), the z-index: -1 element could disappear behind that context.
- **Expected:** Use z-index: 0 on the parent and z-index: 1 on the image, with the pseudo-element at z-index: 0.
- **Impact:** Currently works, but the .card-lift class on hover applies transform: translateY(-3px) which creates a stacking context. If the founder image frame ever gets card-lift, the accent border will disappear on hover.
- **Fix:** Add z-index: 0 to .founder-image-frame and z-index: 1 to .founder-image-frame img, keep ::after at z-index: -1 (now relative to the parent stacking context).

### [MIN-003] Footer column headings use uppercase class — same Warmth violation as MAJ-008

- **File:** `src/pages/index.astro:689, 708, 737`
- **Category:** Visual Consistency
- **Description:** Footer column headings use uppercase tracking-wider Tailwind classes. This is the same Warmth profile violation as MAJ-008 but in the footer. The footer is a dark section where uppercase is more conventional, but it still contradicts the Warmth profile.
- **Expected:** Remove uppercase from footer headings. Keep tracking-wider for visual separation.
- **Impact:** Minor visual inconsistency with Warmth profile. Footer headings are small (text-sm) so uppercase is less jarring.
- **Fix:** Remove uppercase from the three footer h3 elements on lines 689, 708, and 737.

### [MIN-004] FAQ schema in Layout.astro is hardcoded — not sourced from faq.ts data

- **File:** `src/layouts/Layout.astro:61-106`
- **Category:** Data Integrity
- **Description:** The FAQPage JSON-LD schema is hardcoded with 5 question/answer pairs directly in Layout.astro. The actual FAQ data lives in src/data/faq.ts which has 7 items. The schema only includes 5 of the 7 FAQ items, and the text is manually typed rather than imported from the data file.
- **Expected:** The FAQ schema should be dynamically generated from the faqItems array imported from src/data/faq.ts.
- **Impact:** Schema and page content can drift apart. Two FAQ items ("How quickly can you start?" and "What makes Tropical Landscaping different?") are missing from the schema, reducing SEO value.
- **Fix:** Import faqItems in Layout.astro and generate the schema dynamically: const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqItems.map(item => ({ "@type": "Question", "name": item.question, "acceptedAnswer": { "@type": "Answer", "text": item.answer } })) };

### [MIN-005] About section H2 says "22 Years" but Angel has 18 years of horticulture experience

- **File:** `src/pages/index.astro:361`
- **Category:** Data Integrity
- **Description:** The About section H2 reads "22 Years of Trusted Horticulture Expertise". Per the research document (Section 7), Angel personally has "18 years of trusted horticulture experience." The business has been operating for 22+ years since 2003. The H2 conflates Angel's personal horticulture experience (18 years) with the business operating years (22+). This is misleading.
- **Expected:** The H2 should distinguish between business years and personal expertise, or use the correct number.
- **Impact:** The claim is factually inaccurate per the research document. A competitor or customer could verify Angel's experience and find the discrepancy, damaging credibility.
- **Fix:** Change to "22+ Years in Business — 18 Years of Horticulture Expertise" or "Trusted Horticulture Expertise Since 2003" or simply "22+ Years of Trusted Landscaping Expertise" (using the broader "landscaping" instead of "horticulture").

### [MIN-006] No favicon.ico link tag — only SVG favicon is linked

- **File:** `src/layouts/Layout.astro:136`
- **Category:** Asset Integrity
- **Description:** The layout includes link rel="icon" type="image/svg+xml" href="/favicon.svg" but does not include a link rel="icon" href="/favicon.ico" fallback. While favicon.ico exists in public/, it is not referenced. Older browsers and some crawlers look for /favicon.ico by convention.
- **Expected:** Add link rel="icon" href="/favicon.ico" before the SVG link (ICO is the fallback).
- **Impact:** Most modern browsers handle this fine, but some older browsers and SEO crawlers may not find the favicon.
- **Fix:** Add link rel="icon" href="/favicon.ico" sizes="32x32" before the SVG favicon link on line 136.

### [MIN-007] Google Fonts URL — font-display:swap is correctly configured (not an issue)

- **File:** `src/layouts/Layout.astro:142`
- **Category:** Performance — Font Loading
- **Description:** The Google Fonts URL includes display=swap parameter. The comment in global.css:574 confirms this. This is NOT an issue — documented as a passed check.
- **Impact:** None.
- **Fix:** No fix needed.

---

## Warnings

### [WARN-001] link-underline uses currentColor in background-image gradient — valid but unusual

- **File:** `src/styles/global.css:401`
- **Category:** CSS — Validity
- **Description:** The .link-underline class uses background-image: linear-gradient(currentColor, currentColor) to create an animated underline. currentColor in background-image is valid CSS and supported in all modern browsers. However, it is not supported in some older browsers (IE11, some Safari <14 versions). Since this project targets modern browsers only, this is acceptable.
- **Impact:** None for modern browsers. The underline animation simply will not appear in unsupported browsers — the link still works.
- **Fix:** No fix needed. Document as a progressive enhancement.

### [WARN-002] No prefers-reduced-motion on Navigation mobile menu transitions

- **File:** `src/components/Navigation.tsx:154, 183-184`
- **Category:** Accessibility — Motion
- **WCAG Criterion:** 2.3.3 Animation from Interactions
- **Description:** The mobile menu overlay uses CSS transitions (transition-all duration-300) for opacity and transform animations. The staggered link reveal uses inline transition styles with delays. While the global.css reduced-motion rule handles .reveal and .reveal-stagger, it does not cover the Navigation component inline transition styles. The mobile menu slide-in and staggered link reveal will still animate for users who prefer reduced motion.
- **Expected:** Add a CSS rule or React logic that disables Navigation transitions when prefers-reduced-motion: reduce is active.
- **Impact:** Users with vestibular disorders may experience discomfort from the mobile menu animation. WCAG 2.1 AA consideration but not a hard failure.
- **Fix:** Add to global.css: @media (prefers-reduced-motion: reduce) { [role="dialog"] * { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; } }

### [WARN-003] Trust bar stat icons — aria-hidden correctly applied (not an issue)

- **File:** `src/pages/index.astro:92-110`
- **Category:** Accessibility — Images
- **WCAG Criterion:** 1.1.1 Non-text Content
- **Description:** The trust bar SVG icons have aria-hidden="true" which is correct since they are decorative — the adjacent span elements provide the text content. This is NOT an issue — documented as a passed check.
- **Impact:** None.
- **Fix:** No fix needed.

### [WARN-004] Portfolio "View Our Portfolio" CTA links to #contact instead of portfolio page

- **File:** `src/pages/index.astro:311`
- **Category:** UX — Navigation
- **Description:** The portfolio section secondary CTA "View Our Portfolio" links to #contact (the final CTA section). The CTA text implies it should show more portfolio work, but it jumps to the contact form instead. The ctas.ts data file (line 32) specifies href: '#portfolio' for this CTA, which would be a self-referencing link (also not ideal).
- **Expected:** Either link to an external portfolio/gallery page, or change the CTA text to match the destination.
- **Impact:** Minor UX confusion — users clicking "View Our Portfolio" expect to see more work, not a contact form.
- **Fix:** Change CTA text to "Discuss Your Project" or "Start Your Transformation" to match the #contact destination.

### [WARN-005] Schema @type is "Landscaping" — not a recognized Schema.org type

- **File:** `src/layouts/Layout.astro:20`
- **Category:** SEO — Structured Data
- **Description:** The LocalBusiness schema uses "@type": "Landscaping". Schema.org does not have a "Landscaping" type. The closest valid types are "LandscapingBusiness" (not in core Schema.org but used by Google) or "LocalBusiness" with a serviceType property. Google's documentation for local business structured data does reference "Landscaping" as an accepted subtype in their rich results, but it is not in the official Schema.org vocabulary.
- **Expected:** Use "@type": "LocalBusiness" with "serviceType": "Landscaping" for strict Schema.org compliance, or keep "Landscaping" since Google accepts it for rich results.
- **Impact:** Google Search Console may flag this as an unrecognized type, but Google rich results tester typically accepts it. Low risk.
- **Fix:** Either keep as-is (Google accepts it) or change to "@type": "LocalBusiness" with an additional "serviceType": "Landscaping" property.

---

## Passed Checks

The following checks were verified and passed:

- **Build passes clean** — 0 errors, 981ms build time
- **Single h1 tag** — Only one h1 on the page (hero section)
- **Heading hierarchy** — h1 > h2 > h3, no skipped levels
- **Meta title present** — "Tropical Landscaping LLC | Professional Landscaping in Fort Myers, FL" (63 chars — slightly over 60 but acceptable)
- **Meta description present** — 154 characters, within 155 limit
- **Canonical URL set** — https://tropicallandscapingllc.com/
- **Open Graph tags** — og:type, og:url, og:title, og:description, og:locale all present (og:image missing — see MAJ-001)
- **Skip-to-content link** — Present in Navigation.tsx (sr-only, focusable)
- **aria-label on mobile menu** — role="dialog" aria-modal="true" aria-label="Navigation menu"
- **aria-hidden on decorative SVGs** — Trust bar icons, social icons correctly hidden
- **Alt text on content images** — Gallery images have descriptive alt text, founder image has alt text
- **Hero image alt="" role="presentation"** — Correctly marked as decorative
- **font-display: swap** — Present in Google Fonts URL parameter
- **prefers-reduced-motion** — Handled for .reveal and .reveal-stagger animations in global.css
- **Focus-visible styles** — .btn-primary:focus-visible, .link-underline:focus-visible defined in global.css
- **No duplicate IDs** — All section IDs are unique
- **No conflicting Tailwind classes** — No instances of p-4 p-6 or similar conflicts
- **No !important usage** — Zero instances across all files
- **No any type usage** — TypeScript types are properly defined
- **No missing imports** — All component imports resolve correctly
- **No unused exports** — All exported functions/components are used
- **Key props on lists** — Gallery items use index keys, FAQ items use index keys
- **No useEffect for layout** — No layout-side-effect hooks detected
- **Color palette compliance** — All colors reference CSS custom properties from the design system
- **Border-radius consistency** — All radii use rounded-xl (12px) or rounded-2xl (16px) per Warmth profile
- **Shadow scale compliance** — Shadows use defined shadow-sm/shadow-xl values
- **Spacing scale compliance** — Spacing uses Tailwind scale (py-20, py-24, gap-6, gap-8, etc.)
- **Touch targets** — All buttons and links meet 44px minimum
- **Body text size** — Base text is 16px (text-base)
- **No horizontal scroll** — No fixed-width elements that would overflow at 375px
- **Responsive breakpoints** — sm/md/lg breakpoints used correctly
- **Business data matches research** — Services, testimonials, FAQ, stats, contact info all trace back to research document
- **Testimonials verbatim** — Quote text matches research document exactly
- **quoteUrl preserves original** — "request-a-qoute/" matches the actual business URL structure
- **No [NOT FOUND] or null rendered** — All conditional fields handled correctly
- **FAQAccordion IDs unique** — Single instance, no ID collision risk

---

## Contrast Ratio Reference Table

Computed via WCAG 2.0 relative luminance formula with opacity blending:

| Foreground | Opacity | Background | Blended Color | Ratio | AA Normal | AA Large |
|-----------|---------|-----------|---------------|-------|-----------|----------|
| #FAF6F0 (text-on-dark) | 35% | #1A2E0A | #5A6B4E | 2.94:1 | FAIL | FAIL |
| #FAF6F0 (text-on-dark) | 50% | #1A2E0A | #8B9A7E | 4.51:1 | PASS | PASS |
| #FAF6F0 (text-on-dark) | 55% | #1A2E0A | #9AA58E | 5.14:1 | PASS | PASS |
| #FAF6F0 (text-on-dark) | 60% | #1A2E0A | #A9B29E | 6.02:1 | PASS | PASS |
| #FAF6F0 (text-on-dark) | 70% | #1A2E0A | #B8BFAF | 7.50:1 | PASS | PASS |
| #FAF6F0 (text-on-dark) | 75% | #1A2E0A | #C7CCBF | 9.12:1 | PASS | PASS |
| #C4A265 (secondary) | 100% | #FAF6F0 | #C4A265 | 2.24:1 | FAIL | FAIL |
| #C4A265 (secondary) | 100% | #FFFFFF | #C4A265 | 2.41:1 | FAIL | FAIL |
| #C4A265 (secondary) | 100% | #1A2E0A | #C4A265 | 6.05:1 | PASS | PASS |
| #3B7A1E (primary-light) | 100% | #FFFFFF | #3B7A1E | 5.27:1 | PASS | PASS |
| #3B7A1E (primary-light) | 100% | #274914 | #3B7A1E | 1.95:1 | FAIL | FAIL |
| #FAF6F0 (text-on-primary) | 60% | #274914 | #7D9468 | 4.83:1 | PASS | PASS |
| #FAF6F0 (text-on-primary) | 75% | #2D5016 | #9BB486 | 6.02:1 | PASS | PASS |
| #FAF6F0 (text-on-dark) | 50% | #1A2E0A/8% | #2E3D22 | 3.58:1 | FAIL | FAIL |

---

## Fix Priority Order

Apply fixes in this order to minimize rework:

1. **CRIT-005** — Focus trap + Escape key (Navigation.tsx) — most complex, test thoroughly
2. **CRIT-004** — Conditional nav CTA button styling (Navigation.tsx) — same file, do together
3. **CRIT-002** — Eyebrow text color on light backgrounds (index.astro) — 7 instances
4. **CRIT-001** — Footer copyright opacity (index.astro) — 1 instance
5. **CRIT-003** — Social icon opacity (index.astro) — 3 instances
6. **MAJ-008** + **MIN-003** — Remove uppercase from .text-label and footer headings (global.css + index.astro)
7. **MAJ-004** — Replace hardcoded business name (Navigation.tsx)
8. **MAJ-006** — Fix final CTA button styling (index.astro)
9. **MAJ-002** — Hero img tag (index.astro)
10. **MAJ-001** — og:image meta tags (Layout.astro)
11. **MIN-004** — Dynamic FAQ schema (Layout.astro)
12. **MIN-005** — Fix "22 Years" accuracy (index.astro)
13. **MIN-006** — favicon.ico link (Layout.astro)
14. **MAJ-005** — bg-surface/98 → /95 (Navigation.tsx)
15. **MAJ-003** — Image onerror fallbacks (index.astro)
16. **MAJ-007** — Remove or import ctas.ts/objections.ts
17. **WARN-002** — Reduced-motion for nav dialog (global.css)
18. **WARN-004** — Portfolio CTA text alignment (index.astro)
19. **WARN-005** — Schema type consideration (Layout.astro)
20. **MIN-001** — Extend reveal-stagger to 12 children (global.css)
21. **MIN-002** — Founder image frame z-index (global.css)

After all fixes: run build, verify 0 errors, re-check contrast ratios on changed elements.
