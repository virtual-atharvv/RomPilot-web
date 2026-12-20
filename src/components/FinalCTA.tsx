import React from 'react';
import {ArrowRight, ArrowUpRight, Tag} from 'lucide-react';
import {GITHUB_REPO_URL, GITHUB_RELEASES_URL, GITHUB_RELEASE_URL} from '../data/rompilotData';
import {Reveal} from './ui/MotionPrimitives';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 border-t border-[#252A32] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[720px] h-[280px] bg-[#B8F36A]/[0.06] blur-[120px] pointer-events-none"
      />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal className="space-y-6">
          <p className="font-mono text-xs text-[#B8F36A]">RomPilot · Built in the open</p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F4F5F7] leading-[1.1] text-balance">
            Take control of your Android journey.
          </h2>
          <p className="text-base sm:text-lg text-[#9298A3] max-w-2xl mx-auto leading-relaxed">
            Understand your device read-only. Explore official sources and help build a safer custom
            ROM experience. Writes Disabled (Nightly Safe) · 0 real phones flashed.
          </p>
          <p className="text-xs text-amber-200/90 max-w-2xl mx-auto leading-relaxed">
            Bootloader unlock, factory reset, and stock restore erase all user data. Planned Vault
            backup covers media and shared files only (/sdcard/DCIM, Pictures, Documents, Download) —
            not apps, settings, accounts, or keystore secrets/2FA.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#08090B] bg-[#B8F36A] hover:bg-[#c8f789] rounded-lg transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F5F7]"
            >
              <span>Explore the project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#B8F36A]/50 rounded-lg transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
            >
              <Tag className="w-4 h-4 text-[#B8F36A]" />
              <span>All Releases</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#9298A3]" />
            </a>
            <a
              href={GITHUB_RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#B8F36A]/50 rounded-lg transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
            >
              <span>Nightly Pre-release</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#9298A3]" />
            </a>
            <a
              href="#roadmap"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#3A414D] rounded-lg transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
            >
              <span>View the roadmap</span>
              <ArrowRight className="w-4 h-4 text-[#9298A3]" />
            </a>
          </div>
          <p className="font-mono text-[11px] text-[#9298A3]">
            Verify downloads with SHA256SUMS and GitHub SLSA build provenance (gh attestation verify).
            Nightly is unsigned and pre-release; default/Nightly builds keep real_flash_enabled: false.
          </p>
        </Reveal>
      </div>
    </section>
  );
};
