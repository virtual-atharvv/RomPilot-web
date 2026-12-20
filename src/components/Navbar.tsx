import React, {useState, useEffect} from 'react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {Menu, X, ArrowUpRight, Tag} from 'lucide-react';
import {RomPilotLogo} from './ui/MotionPrimitives';
import {GITHUB_REPO_URL, GITHUB_RELEASES_URL, GITHUB_RELEASE_URL} from '../data/rompilotData';

interface NavbarProps {
  onOpenDocs: () => void;
}

const NAV_LINKS = [
  {label: 'Overview', href: '#overview'},
  {label: 'Technology', href: '#technology'},
  {label: 'Compatibility', href: '#compatibility'},
  {label: 'Roadmap', href: '#roadmap'},
  {label: 'Contribute', href: '#contribute'},
];

export const Navbar: React.FC<NavbarProps> = ({onOpenDocs}) => {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={prefersReducedMotion ? undefined : {opacity: 0, y: -12}}
      animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
      transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#08090B]/90 backdrop-blur-md border-b border-[#252A32]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark + logo */}
        <a
          href="#overview"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A] rounded-md group"
        >
          <RomPilotLogo className="w-7 h-7 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-display text-base font-semibold tracking-tight text-[#F4F5F7]">
            RomPilot
          </span>
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#9298A3] hover:text-[#F4F5F7] transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#B8F36A] hover:after:w-full after:transition-all after:duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A] rounded-sm"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenDocs}
            className="text-sm font-medium text-[#9298A3] hover:text-[#F4F5F7] transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#B8F36A] hover:after:w-full after:transition-all after:duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A] rounded-sm"
          >
            Documentation
          </button>
        </nav>

        {/* Zone 3: Action buttons */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#B8F36A]/50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
          >
            <Tag className="w-3.5 h-3.5 text-[#B8F36A]" />
            <span>Releases</span>
          </a>
          <a
            href={GITHUB_RELEASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#B8F36A]/50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
          >
            <span>Nightly</span>
          </a>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#3A414D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#9298A3]" />
          </a>
          <a
            href="#compatibility"
            className="inline-flex items-center px-4 py-2 text-xs font-semibold text-[#08090B] bg-[#B8F36A] hover:bg-[#c8f789] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F5F7]"
          >
            Get Started
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#252A32] bg-[#101216] text-[#F4F5F7] hover:bg-[#15181D] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? undefined : {opacity: 0, y: -8}}
            animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
            exit={prefersReducedMotion ? undefined : {opacity: 0, y: -8}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="lg:hidden border-t border-[#252A32] bg-[#08090B]/95 backdrop-blur-lg px-4 py-5 space-y-4"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="px-3 py-3 text-base font-medium text-[#F4F5F7] hover:bg-[#15181D] rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDocs();
                }}
                className="text-left px-3 py-3 text-base font-medium text-[#F4F5F7] hover:bg-[#15181D] rounded-lg transition-colors cursor-pointer"
              >
                Documentation
              </button>
            </nav>

            <div className="pt-3 border-t border-[#252A32] grid grid-cols-2 gap-2.5">
              <a
                href={GITHUB_RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-3 text-xs font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] rounded-lg"
              >
                <Tag className="w-3.5 h-3.5 text-[#B8F36A]" />
                <span>Releases</span>
              </a>
              <a
                href={GITHUB_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-3 text-xs font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] rounded-lg"
              >
                <span>Nightly</span>
              </a>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="inline-flex items-center justify-center gap-1 px-3 py-3 text-xs font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] rounded-lg"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#9298A3]" />
              </a>
              <a
                href="#compatibility"
                onClick={handleNavClick}
                className="inline-flex items-center justify-center px-3 py-3 text-xs font-semibold text-[#08090B] bg-[#B8F36A] rounded-lg"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
