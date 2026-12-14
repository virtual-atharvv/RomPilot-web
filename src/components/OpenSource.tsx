import React from 'react';
import {ArrowUpRight, Tag} from 'lucide-react';
import {CONTRIBUTION_AREAS, GITHUB_REPO_URL, GITHUB_RELEASE_URL} from '../data/rompilotData';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

export const OpenSource: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 border-t border-[#252A32]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              kicker="Open Source · GNU GPL-3.0"
              title="A mistake here can brick a phone. Careful work wins."
              subtitle="RomPilot is licensed under GNU GPL-3.0. Automated tests run offline in crates/sim—never on real phones—and safety-critical PRs require S1–S12 evidence."
            />
            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              <a
                href={GITHUB_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#B8F36A]/50 rounded-lg transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
              >
                <Tag className="w-4 h-4 text-[#B8F36A]" />
                <span>Nightly Release</span>
                <ArrowUpRight className="w-4 h-4 text-[#9298A3]" />
              </a>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#08090B] bg-[#B8F36A] hover:bg-[#c8f789] rounded-lg transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F5F7]"
              >
                <span>Explore the GitHub repository</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CONTRIBUTION_AREAS.map((area, idx) => (
            <Reveal
              key={area.title}
              delay={idx * 0.04}
              className="rounded-xl border border-[#252A32] bg-[#101216] hover:bg-[#15181D] transition-colors p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <p className="font-mono text-[11px] text-[#B8F36A]">{area.scope}</p>
                <h3 className="font-display text-lg font-semibold text-[#F4F5F7]">{area.title}</h3>
                <p className="text-xs sm:text-sm text-[#9298A3] leading-relaxed">
                  {area.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[#252A32]/70 flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="text-[#9298A3]">Hardware requirement</span>
                <span
                  className={
                    area.sparePhone === 'Needs a spare phone'
                      ? 'text-amber-300'
                      : area.sparePhone === 'Any phone for read-only scan'
                        ? 'text-[#F4F5F7]'
                        : 'text-[#B8F36A]'
                  }
                >
                  {area.sparePhone}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
