import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/siteData';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigateSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    // Wait for mobile drawer to close so scroll position is correct on phones
    window.setTimeout(() => onNavigateSection(sectionId), mobileMenuOpen ? 120 : 0);
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 w-full z-50 backdrop-blur-xl border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? 'bg-surface/95 shadow-[0_8px_30px_rgba(14,28,47,0.08)] border-outline-variant/30'
          : 'bg-surface/90 shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-outline-variant/20'
      }`}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="h-[5.5rem] max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin flex items-center justify-between gap-4">
        <div className="flex items-center gap-space-md shrink-0">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center whitespace-nowrap shrink-0 py-1"
            aria-label="I Collect Solutions home"
          >
            <BrandMark className="h-[4.25rem] w-auto max-w-[7.5rem]" />
          </a>
          <div className="hidden 2xl:flex items-center gap-space-xs pl-space-sm border-l border-outline-variant/30 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-secondary shrink-0 pulse-dot" />
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              Serving Banks &amp; NBFCs Across India
            </span>
          </div>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative text-sm whitespace-nowrap shrink-0 transition-colors pb-1 ${
                  isActive
                    ? 'text-on-surface font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface font-medium'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-secondary"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center justify-center font-title-md text-sm font-semibold bg-primary text-on-primary px-5 py-2.5 rounded-lg hover:bg-inverse-surface hover:-translate-y-0.5 transition-all shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            Partner With Us
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-11 h-11 rounded-lg border border-outline-variant/50 flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden absolute left-0 right-0 top-full bg-surface-container-lowest border-b border-outline-variant/30 shadow-xl max-h-[min(75vh,520px)] overflow-y-auto"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1 px-margin-mobile py-space-md"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3.5 rounded-lg text-base font-medium transition-colors cursor-pointer min-h-[48px] ${
                      isActive
                        ? 'bg-surface-container text-on-surface font-semibold'
                        : 'text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="mt-2 w-full py-3.5 rounded-lg bg-primary text-on-primary font-title-md text-sm font-semibold min-h-[48px] cursor-pointer"
              >
                Partner With Us
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
