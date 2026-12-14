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
              kicker="Open Source"
              title="Open source by philosophy. Community-driven by design."
              subtitle="RomPilot is being built with transparency, verifiable engineering, and community participation at its core."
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

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONTRIBUTION_AREAS.map((area, idx) => (
            <Reveal
              key={area.title}
              delay={idx * 0.04}
              className={`rounded-xl border border-[#252A32] bg-[#101216] hover:bg-[#15181D] transition-colors p-5 flex flex-col justify-between gap-4 ${
                idx === 0 ? 'sm:col-span-2' : ''
              }`}
            >
              <div className="space-y-2">
                <p className="font-mono text-[11px] text-[#B8F36A]">{area.scope}</p>
                <h3 className="font-display text-lg font-semibold text-[#F4F5F7]">{area.title}</h3>
                <p className="text-xs sm:text-sm text-[#9298A3] leading-relaxed">
                  {area.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[#252A32]/70 font-mono text-[11px] text-[#9298A3]">
                Open contribution track
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
