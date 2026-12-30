import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { LinkedInIcon } from './BrandIcons';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? 'bg-obsidian/90 backdrop-blur-md border-b border-hairline/70'
          : 'bg-obsidian border-b border-transparent'
      }`}
    >
      <div className="section-container flex h-20 items-center justify-between gap-3">
        {/* Left brand logo */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="inline-flex shrink-0 items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cement/50 rounded-full"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-charcoal font-heading text-xs font-semibold tracking-wide text-cementLight">
            {PROFILE.initials}
          </span>
          <span className="font-heading text-base font-semibold tracking-tight text-cement transition-colors duration-200 hover:text-softWhite">
            {PROFILE.brandName}
          </span>
        </a>

        {/* Center/Right rounded charcoal navigation container */}
        <div className="hidden lg:flex items-center gap-3">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-1 rounded-full border border-hairline bg-charcoal/95 p-1.5"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cement/50 ${
                    isActive
                      ? 'text-softWhite'
                      : 'text-cement hover:text-softWhite'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-hoverSurface border border-[#3e4147]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Tejaswini Sushma Chamana on LinkedIn"
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-charcoal px-4 py-2 text-sm font-medium text-softWhite transition-all duration-200 hover:bg-hoverSurface hover:border-[#4a4d52] focus:outline-none focus-visible:ring-2 focus-visible:ring-cement/50"
          >
            <LinkedInIcon className="h-4 w-4 text-softWhite" />
            <span className="font-heading tracking-tight">LinkedIn</span>
          </a>
        </div>

        {/* Tablet/Mobile right actions */}
        <div className="flex lg:hidden items-center gap-2.5">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Tejaswini Sushma Chamana on LinkedIn"
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-charcoal px-3.5 py-2 text-xs sm:text-sm font-medium text-softWhite transition-all duration-200 hover:bg-hoverSurface hover:border-[#4a4d52]"
          >
            <LinkedInIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-softWhite" />
            <span className="hidden sm:inline font-heading tracking-tight">LinkedIn</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center rounded-full border border-hairline bg-charcoal p-2.5 text-softWhite transition-colors hover:bg-hoverSurface"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet navigation panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden border-t border-hairline bg-obsidian/98 backdrop-blur-md"
          >
            <div className="section-container py-4">
              <div className="flex flex-col gap-1 rounded-2xl border border-hairline bg-charcoal p-2">
                {NAV_LINKS.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={() => handleNavClick(link.id)}
                      className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-hoverSurface text-softWhite border border-[#3e4147]'
                          : 'text-cement hover:bg-elevated hover:text-softWhite border border-transparent'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
