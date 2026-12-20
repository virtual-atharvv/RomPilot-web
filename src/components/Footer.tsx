import React from 'react';
import {RomPilotLogo} from './ui/MotionPrimitives';
import {AtharvSignature} from './AtharvSignature';
import {
  GITHUB_REPO_URL,
  GITHUB_RELEASE_URL,
  TELEGRAM_URL,
  TELEGRAM_HANDLE,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
} from '../data/rompilotData';

interface FooterProps {
  onOpenDocs: () => void;
}

export const Footer: React.FC<FooterProps> = ({onOpenDocs}) => {
  return (
    <footer className="border-t border-[#252A32] bg-[#08090B] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Replayable Animated ATHARV Signature Reveal */}
        <AtharvSignature variant="feature" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2 items-start">
          {/* RomPilot Branding & Status */}
          <div className="lg:col-span-5 space-y-3">
            <a
              href="#overview"
              className="inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A] rounded-md"
            >
              <RomPilotLogo className="w-7 h-7" />
              <span className="font-display text-base font-semibold tracking-tight text-[#F4F5F7]">
                RomPilot
              </span>
            </a>
            <p className="text-xs sm:text-sm text-[#9298A3] max-w-md leading-relaxed">
              An open-source (GNU GPL-3.0) Android device intelligence and ROM verification platform
              built with Tauri 2, Rust (11 crates), EN/हिन्दी/ES UI, and the CanIFlash Android Scout app.
            </p>
            <p className="font-mono text-[11px] text-[#B8F36A]">
              v0.0.1 PRE-ALPHA · READ-ONLY NIGHTLY · GNU GPL-3.0
            </p>
          </div>

          {/* Project Navigation & Social Profiles */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm">
            <div className="space-y-3">
              <p className="font-mono text-xs text-[#F4F5F7]">Project</p>
              <nav aria-label="Project footer links" className="flex flex-col space-y-2 text-[#9298A3]">
                <a href="#overview" className="hover:text-[#F4F5F7] transition-colors">
                  Overview
                </a>
                <a href="#technology" className="hover:text-[#F4F5F7] transition-colors">
                  Technology
                </a>
                <a href="#compatibility" className="hover:text-[#F4F5F7] transition-colors">
                  Compatibility
                </a>
                <a href="#roadmap" className="hover:text-[#F4F5F7] transition-colors">
                  Roadmap
                </a>
                <a href="#contribute" className="hover:text-[#F4F5F7] transition-colors">
                  Contribute
                </a>
              </nav>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs text-[#F4F5F7]">Resources</p>
              <nav aria-label="Resource footer links" className="flex flex-col space-y-2 text-[#9298A3]">
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F5F7] transition-colors"
                >
                  GitHub
                </a>
                <a
                  href={GITHUB_RELEASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B8F36A] transition-colors"
                >
                  Nightly Release
                </a>
                <button
                  type="button"
                  onClick={onOpenDocs}
                  className="text-left hover:text-[#F4F5F7] transition-colors cursor-pointer"
                >
                  Documentation
                </button>
                <a href="#safety" className="hover:text-[#F4F5F7] transition-colors">
                  Security
                </a>
                <a href="#faq" className="hover:text-[#F4F5F7] transition-colors">
                  FAQ
                </a>
              </nav>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <p className="font-mono text-xs text-[#F4F5F7]">Creator · ATHARV</p>
              <nav aria-label="Creator social links" className="flex flex-col space-y-2.5 text-[#9298A3]">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#29B6F6] transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                  <span>Telegram ({TELEGRAM_HANDLE})</span>
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#E1306C] transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span>Instagram ({INSTAGRAM_HANDLE})</span>
                </a>
              </nav>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#252A32] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9298A3]">
          <p>
            Licensed under GNU GPL-3.0. Not affiliated with Google or any phone maker. Android is a
            trademark of Google LLC. Modifying a phone&apos;s software may void its warranty and is
            done at your own risk.
          </p>
          <p className="shrink-0">© 2026 RomPilot · Designed &amp; built by ATHARV.</p>
        </div>
      </div>
    </footer>
  );
};
