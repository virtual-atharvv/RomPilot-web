import React, {useState} from 'react';
import {Wifi, Usb, ArrowRight} from 'lucide-react';
import {WORKFLOW_STEPS} from '../data/rompilotData';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

export const Workflow: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = WORKFLOW_STEPS[activeIndex];

  return (
    <section id="workflow" className="py-20 sm:py-28 border-t border-[#252A32] bg-[#101216]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              kicker="How RomPilot Works"
              title="From device discovery to informed decisions."
              subtitle="Steps 01–05 focus on read-only discovery and evidence-backed evaluation. Steps 06–08 belong to later safety-gated milestones."
            />

            {/* Transport distinction note */}
            <div className="shrink-0 rounded-xl border border-[#252A32] bg-[#101216] px-4 py-3 text-xs space-y-1.5">
              <div className="flex items-center gap-2 text-[#F4F5F7]">
                <Wifi className="w-3.5 h-3.5 text-[#B8F36A]" />
                <span>Steps 01–03: Wireless ADB (Read-only scan)</span>
              </div>
              <div className="flex items-center gap-2 text-[#9298A3]">
                <Usb className="w-3.5 h-3.5 text-[#9298A3]" />
                <span>Steps 07–08: Wired USB Required (Planned flashing)</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Desktop Interactive Horizontal Pipeline */}
        <Reveal delay={0.08} className="hidden lg:block mt-14">
          <div className="grid grid-cols-8 gap-2.5">
            {WORKFLOW_STEPS.map((step, idx) => {
              const isSelected = idx === activeIndex;
              const isFutureFlash = idx >= 5;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer flex flex-col justify-between min-h-[156px] ${
                    isSelected
                      ? 'bg-[#15181D] border-[#B8F36A]'
                      : 'bg-[#08090B] border-[#252A32] hover:bg-[#101216] hover:border-[#3A414D]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#B8F36A]' : 'text-[#9298A3]'
                        }`}
                      >
                        {step.number}
                      </span>
                      {idx < WORKFLOW_STEPS.length - 1 && (
                        <ArrowRight className="w-3 h-3 text-[#3A414D] group-hover:text-[#9298A3] transition-colors" />
                      )}
                    </div>
                    <div className="mt-3 font-display text-base font-semibold text-[#F4F5F7]">
                      {step.title}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#252A32]/70 space-y-1">
                    <div className="font-mono text-[10px] text-[#9298A3] truncate">
                      {step.transport}
                    </div>
                    <div
                      className={`font-mono text-[10px] truncate ${
                        isFutureFlash ? 'text-amber-400/90' : 'text-[#B8F36A]/90'
                      }`}
                    >
                      {step.milestoneScope}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Inspector Panel */}
          <div className="mt-4 rounded-xl border border-[#252A32] bg-[#101216] p-6 flex items-center justify-between gap-8">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-[#B8F36A]">Step {activeStep.number}</span>
                <span className="text-[#3A414D]">/</span>
                <span className="text-[#F4F5F7]">{activeStep.transport}</span>
                <span className="text-[#3A414D]">/</span>
                <span className="text-[#9298A3]">{activeStep.milestoneScope}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#F4F5F7]">
                {activeStep.title}
              </h3>
              <p className="text-sm text-[#9298A3] leading-relaxed">{activeStep.description}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + WORKFLOW_STEPS.length) % WORKFLOW_STEPS.length)
                }
                className="px-3.5 py-2 text-xs font-medium text-[#F4F5F7] border border-[#252A32] bg-[#08090B] hover:bg-[#15181D] rounded-lg transition-colors cursor-pointer"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % WORKFLOW_STEPS.length)}
                className="px-3.5 py-2 text-xs font-medium text-[#08090B] bg-[#B8F36A] hover:bg-[#c8f789] rounded-lg transition-colors cursor-pointer"
              >
                Next step
              </button>
            </div>
          </div>
        </Reveal>

        {/* Mobile / Tablet Vertical Workflow */}
        <div className="lg:hidden mt-10 space-y-3">
          {WORKFLOW_STEPS.map((step, idx) => (
            <Reveal
              key={step.number}
              delay={idx * 0.03}
              className="rounded-xl border border-[#252A32] bg-[#08090B] p-5"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-[#B8F36A] tabular-nums">
                    Step {step.number}
                  </span>
                  <span className="text-base font-display font-semibold text-[#F4F5F7]">
                    {step.title}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#9298A3]">{step.milestoneScope}</span>
              </div>
              <p className="text-sm text-[#9298A3] leading-relaxed">{step.description}</p>
              <p className="mt-3 pt-2.5 border-t border-[#252A32]/70 font-mono text-[11px] text-[#9298A3]">
                Transport: <span className="text-[#F4F5F7]">{step.transport}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
