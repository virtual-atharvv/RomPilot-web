import React, {useState} from 'react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {ROADMAP_MILESTONES} from '../data/rompilotData';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

export const Roadmap: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedVersion, setSelectedVersion] = useState<string>(ROADMAP_MILESTONES[0].version);

  const selectedMilestone =
    ROADMAP_MILESTONES.find((m) => m.version === selectedVersion) ?? ROADMAP_MILESTONES[0];

  return (
    <section id="roadmap" className="py-20 sm:py-28 border-t border-[#252A32] bg-[#101216]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              kicker="Development Roadmap"
              title="Building carefully. Shipping responsibly."
              subtitle="Every milestone is sequenced so discovery, verification, and stock recovery precede any destructive flashing operations."
            />

            <div className="shrink-0 rounded-xl border border-[#252A32] bg-[#08090B] px-4 py-3 space-y-1">
              <div className="font-mono text-[11px] text-[#9298A3]">Current Status</div>
              <div className="font-mono text-xs font-semibold text-[#B8F36A]">
                PLANNING / NOT STARTED
              </div>
            </div>
          </div>
        </Reveal>

        {/* Guiding Principle Callout */}
        <Reveal
          delay={0.05}
          className="mt-10 rounded-xl border border-[#252A32] bg-[#08090B] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <p className="font-display text-base sm:text-lg font-medium text-[#F4F5F7]">
            &ldquo;Build the way back before building the way forward.&rdquo;
          </p>
          <span className="font-mono text-xs text-[#9298A3]">
            v0.5 Lifeline precedes v0.6 First Flight
          </span>
        </Reveal>

        {/* Interactive Milestone Timeline */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Vertical Timeline Track */}
          <div className="lg:col-span-7 relative pl-6 sm:pl-8 space-y-2.5">
            {/* Continuous subtle vertical timeline rail */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-2.5 top-4 bottom-4 w-px bg-[#252A32]"
            />

            {ROADMAP_MILESTONES.map((milestone, idx) => {
              const isSelected = milestone.version === selectedMilestone.version;
              return (
                <motion.button
                  key={milestone.version}
                  type="button"
                  initial={prefersReducedMotion ? undefined : {opacity: 0, x: -10}}
                  whileInView={prefersReducedMotion ? undefined : {opacity: 1, x: 0}}
                  viewport={{once: true, amount: 0.2}}
                  transition={{duration: 0.32, delay: idx * 0.025, ease: [0.16, 1, 0.3, 1]}}
                  onClick={() => setSelectedVersion(milestone.version)}
                  className={`relative w-full rounded-xl border p-4 sm:p-5 text-left transition-colors duration-150 cursor-pointer flex items-start gap-4 ${
                    isSelected
                      ? 'bg-[#15181D] border-[#B8F36A]/70'
                      : 'bg-[#08090B] border-[#252A32] hover:bg-[#101216] hover:border-[#3A414D]'
                  }`}
                >
                  {/* Timeline node marker on left rail */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[21px] sm:-left-[27px] top-6 w-2.5 h-2.5 rounded-full border transition-colors ${
                      isSelected
                        ? 'bg-[#B8F36A] border-[#B8F36A]'
                        : 'bg-[#08090B] border-[#3A414D]'
                    }`}
                  />

                  <div className="shrink-0 pt-0.5">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#B8F36A]' : 'text-[#9298A3]'
                      }`}
                    >
                      {milestone.version}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-base font-semibold text-[#F4F5F7]">
                        {milestone.version} — {milestone.codename}
                      </span>
                      <span className="font-mono text-[11px] text-[#9298A3]">
                        Planned · {milestone.phase}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#9298A3] leading-relaxed">
                      {milestone.summary}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Sticky Milestone Inspector */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-[#252A32] bg-[#101216] p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMilestone.version}
                initial={prefersReducedMotion ? undefined : {opacity: 0, y: 8}}
                animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
                exit={prefersReducedMotion ? undefined : {opacity: 0, y: -6}}
                transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                className="space-y-6"
              >
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#252A32]">
                  <div>
                    <div className="font-mono text-xs text-[#B8F36A] tabular-nums">
                      {selectedMilestone.version} · {selectedMilestone.phase}
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#F4F5F7] mt-1">
                      {selectedMilestone.codename}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-[#9298A3]">Not Started</span>
                </div>

                <p className="text-sm text-[#9298A3] leading-relaxed">{selectedMilestone.summary}</p>

                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#F4F5F7]">
                    Planned Scope &amp; Deliverables
                  </p>
                  <ul className="space-y-2.5">
                    {selectedMilestone.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-[#252A32] bg-[#08090B] px-4 py-3 text-xs sm:text-sm text-[#F4F5F7]/90 leading-relaxed"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#252A32] flex items-center justify-between text-xs text-[#9298A3]">
                  <span>Milestone status</span>
                  <span className="font-mono text-[#F4F5F7]">PLANNING / NOT STARTED</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
