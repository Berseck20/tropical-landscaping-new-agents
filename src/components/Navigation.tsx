import { useState, useEffect, useCallback, useRef } from 'react';
import type { NavLink } from '../data/types';

interface NavigationProps {
  businessName: string;
  phone: string;
  ctaText: string;
  navLinks: NavLink[];
}

export default function Navigation({
  businessName,
  phone,
  ctaText,
  navLinks,
}: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);
  // Focus trap + Escape key for mobile menu (CRIT-005)
  useEffect(() => {
    if (!isMobileOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key !== 'Tab') return;

      const menu = menuRef.current;
      if (!menu) return;

      const focusable = menu.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // Focus the first focusable element when menu opens
    const menu = menuRef.current;
    if (menu) {
      const firstFocusable = menu.querySelector('a[href], button');
      requestAnimationFrame(() => firstFocusable?.focus());
    }

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen]);

  const phoneFormatted = phone.replace(/\s/g, '');
  const telLink = `tel:+1${phoneFormatted.replace(/[()\-]/g, '')}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-surface shadow-sm'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav
        className="mx-auto flex items-center justify-between px-6 py-4 lg:px-8"
        aria-label="Primary navigation"
      >
        {/* Logo — with warm accent on scroll */}
        <a
          href="#"
          className={`font-heading text-xl font-bold transition-colors duration-300 ${
            isScrolled ? 'text-text-primary' : 'text-text-on-primary'
          }`}
          aria-label={businessName + ' — Home'}
        >
          {businessName}
        </a>

        {/* Desktop Nav Links — with underline animation */}
        <ul className="hidden lg:flex items-center gap-8" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-semibold transition-colors duration-200 hover:text-primary-light ${
                  isScrolled ? 'text-text-secondary' : 'text-text-on-primary/85'
                }`}
                style={{
                  textDecoration: 'none',
                  backgroundImage: `linear-gradient(currentColor, currentColor)`,
                  backgroundSize: '0% 1px',
                  backgroundPosition: '0 100%',
                  backgroundRepeat: 'no-repeat',
                  transition: 'background-size 300ms ease-out, color 200ms ease-out',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundSize = '100% 1px';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundSize = '0% 1px';
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop: Phone + CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={telLink}
            className={`text-sm font-semibold transition-colors duration-200 hover:text-primary-light ${
              isScrolled ? 'text-text-primary' : 'text-text-on-primary'
            }`}
            aria-label={`Call us at ${phone}`}
          >
            {phone}
          </a>
          <a
            href="#contact"
            className={isScrolled ? 'btn-outline' : 'btn-outline-light'}
          >
            {ctaText}
          </a>
        </div>

        {/* Mobile: Phone icon + Hamburger */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href={telLink}
            className={`p-2 transition-colors duration-200 ${
              isScrolled ? 'text-text-primary' : 'text-text-on-primary'
            }`}
            aria-label={`Call us at ${phone}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
          </a>
          <button
            ref={menuButtonRef}
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className={`p-2 transition-colors duration-200 ${
              isScrolled ? 'text-text-primary' : 'text-text-on-primary'
            }`}
            aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
          >
            {isMobileOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay — smooth slide-down with backdrop blur */}
      <div
        ref={menuRef}
        id="mobile-menu"
        className={`fixed inset-0 top-0 z-40 bg-surface/95 lg:hidden transition-all duration-300 ${
          isMobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        style={{ backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
      >
        <div className="flex items-center justify-between px-6 py-4">
          <a
            href="#"
            className="font-heading text-xl font-bold text-text-primary"
            onClick={() => setIsMobileOpen(false)}
          >
            {businessName}
          </a>
          <button
            onClick={() => setIsMobileOpen(false)}
            className="p-2 text-text-primary"
            aria-label="Close navigation menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <nav
          className={`flex flex-col px-6 pt-8 transition-all duration-300 ${
            isMobileOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-6" role="list">
            {navLinks.map((link, index) => (
              <li
                key={link.href}
                style={{
                  transition: `opacity 300ms ease-out ${index * 50}ms, transform 300ms ease-out ${index * 50}ms`,
                  opacity: isMobileOpen ? 1 : 0,
                  transform: isMobileOpen ? 'translateY(0)' : 'translateY(8px)',
                }}
              >
                <a
                  href={link.href}
                  className="text-lg font-semibold text-text-primary transition-colors duration-200 hover:text-primary-light"
                  onClick={() => setIsMobileOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-4">
            <a
              href={telLink}
              className="text-lg font-semibold text-text-primary"
              onClick={() => setIsMobileOpen(false)}
            >
              {phone}
            </a>
            <a
              href="#contact"
              className="btn-primary text-center"
              onClick={() => setIsMobileOpen(false)}
            >
              {ctaText}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
