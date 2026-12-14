import React from 'react';
import {PROBLEM_AREAS} from '../data/rompilotData';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="The Problem"
            title="Custom ROMs are powerful. Finding the right one shouldn't be complicated."
            subtitle="Before a single image is flashed, users have to piece together hardware identifiers, variant quirks, and firmware prerequisites across scattered threads."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-px bg-[#252A32] border border-[#252A32] rounded-2xl overflow-hidden">
          {PROBLEM_AREAS.map((item, idx) => (
            <Reveal
              key={item.index}
              delay={idx * 0.06}
              className="bg-[#08090B] hover:bg-[#101216] transition-colors duration-200 p-7 sm:p-9 flex flex-col justify-between gap-8"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[#B8F36A] tabular-nums">
                    {item.index}
                  </span>
                  <span className="font-mono text-[11px] text-[#9298A3]">{item.signal}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F4F5F7]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#9298A3] leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Minimal technical schematic rule */}
              <div className="pt-5 border-t border-[#252A32]/70 flex items-center justify-between text-xs text-[#9298A3]">
                <span>Failure surface</span>
                <span className="font-mono text-[#F4F5F7]/80">Unverified workflow</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
