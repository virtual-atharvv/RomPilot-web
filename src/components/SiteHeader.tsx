import React, {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {CompassMark} from './CompassMark';
import {GITHUB_REPO_URL} from '../data/siteData';

interface SiteHeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({currentPath, onNavigate}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (path.startsWith('http')) return;
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  const navItems = [
    {label: 'Download', href: '/#download'},
    {label: 'Verify', href: '/verify'},
    {label: 'Status', href: '/status'},
    {label: 'Press', href: '/press'},
    {label: 'GitHub', href: GITHUB_REPO_URL, external: true},
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#2E2938] bg-[#100E14]/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="inline-flex items-center gap-2.5 text-[#EDE3CC] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
        >
          <CompassMark className="w-7 h-7" />
          <span className="font-display text-lg font-medium tracking-tight">RomPilot</span>
        </a>

        {/* Zone 2: 5 concise single-line links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm">
          {navItems.map((item) => {
            const isActive = !item.external && currentPath === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                onClick={item.external ? undefined : (e) => handleLink(e, item.href)}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#EDE3CC] hover:underline underline-offset-4 ${
                  isActive ? 'text-[#C49B52]' : 'text-[#B2A896]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="/#download"
            onClick={(e) => handleLink(e, '/#download')}
            className="px-4 py-2 text-sm font-medium bg-[#C49B52] text-[#100E14] hover:bg-[#d2ac67] transition-colors whitespace-nowrap shrink-0"
          >
            Download preview
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#EDE3CC] border border-[#2E2938]"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#2E2938] bg-[#17141D] px-5 py-4 space-y-1"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              onClick={item.external ? undefined : (e) => handleLink(e, item.href)}
              className="block py-2.5 text-sm text-[#EDE3CC] border-b border-[#2E2938]/70 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/#download"
            onClick={(e) => handleLink(e, '/#download')}
            className="mt-3 block text-center py-2.5 px-4 text-sm font-medium bg-[#C49B52] text-[#100E14]"
          >
            Download preview
          </a>
        </nav>
      )}
    </header>
  );
};
