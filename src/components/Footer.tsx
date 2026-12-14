import React from 'react';
import {RomPilotLogo} from './ui/MotionPrimitives';
import {GITHUB_REPO_URL} from '../data/rompilotData';

interface FooterProps {
  onOpenDocs: () => void;
}

export const Footer: React.FC<FooterProps> = ({onOpenDocs}) => {
  return (
    <footer className="border-t border-[#252A32] bg-[#08090B] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          {/* Logo & Tagline */}
          <div className="space-y-2.5">
            <a
              href="#overview"
              className="inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A] rounded-md"
            >
              <RomPilotLogo className="w-7 h-7" />
              <span className="font-display text-base font-semibold tracking-tight text-[#F4F5F7]">
                RomPilot
              </span>
            </a>
            <p className="text-xs sm:text-sm text-[#9298A3]">
              Know your device. Find your ROM. Flash with confidence.
            </p>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#9298A3]"
          >
            <a href="#overview" className="hover:text-[#F4F5F7] transition-colors">
              Overview
            </a>
            <a href="#technology" className="hover:text-[#F4F5F7] transition-colors">
              Technology
            </a>
            <a href="#roadmap" className="hover:text-[#F4F5F7] transition-colors">
              Roadmap
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F4F5F7] transition-colors"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={onOpenDocs}
              className="hover:text-[#F4F5F7] transition-colors cursor-pointer"
            >
              Documentation
            </button>
            <a href="#safety" className="hover:text-[#F4F5F7] transition-colors">
              Security
            </a>
          </nav>
        </div>

        <div className="pt-8 border-t border-[#252A32] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9298A3]">
          <p>
            RomPilot is an independent open-source project and is not affiliated with Google,
            Android, or individual ROM developers.
          </p>
          <p className="shrink-0">© 2026 RomPilot. Built in the open.</p>
        </div>
      </div>
    </footer>
  );
};
