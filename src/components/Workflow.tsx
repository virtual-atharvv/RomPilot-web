import React, {useState} from 'react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {Wifi, Usb, ArrowRight} from 'lucide-react';
import {WORKFLOW_STEPS} from '../data/rompilotData';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

export const Workflow: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = WORKFLOW_STEPS[activeIndex];

  return (
    <section id="workflow" className="py-20 sm:py-28 border-t border-[#252A32] bg-[#101216]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              kicker="How RomPilot Works"
              title="Five deliberate stages from scan to safety-gated flash."
              subtitle="USB cable (first-class for < Android 11 or any phone) and Wi-Fi power strictly read-only discovery. Flashing requires wired USB and stays compiled out of default and Nightly builds."
            />

            {/* Transport distinction note */}
            <div className="shrink-0 rounded-xl border border-[#252A32] bg-[#101216] px-4 py-3 text-xs space-y-1.5">
              <div className="flex items-center gap-2 text-[#F4F5F7]">
                <Wifi className="w-3.5 h-3.5 text-[#B8F36A]" />
                <span>Stages 01–04: USB or Wi-Fi Scan, Drop &amp; Check (L0–L3), Verdict &amp; Dry Run</span>
              </div>
              <div className="flex items-center gap-2 text-[#9298A3]">
                <Usb className="w-3.5 h-3.5 text-[#9298A3]" />
                <span>Stage 05: USB-Only Flashing (Disabled in Nightly · --features test-flash only)</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Desktop Interactive 5-Stage Pipeline */}
        <Reveal delay={0.08} className="hidden lg:block mt-14">
          <div className="grid grid-cols-5 gap-3">
            {WORKFLOW_STEPS.map((step, idx) => {
              const isSelected = idx === activeIndex;
              const isFutureFlash = idx === 4;
              return (
                <motion.button
                  key={step.number}
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : {y: -2}}
                  whileTap={prefersReducedMotion ? undefined : {scale: 0.98}}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative rounded-xl border p-5 text-left transition-colors duration-150 cursor-pointer flex flex-col justify-between min-h-[168px] ${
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
                        <ArrowRight className="w-3.5 h-3.5 text-[#3A414D] group-hover:text-[#9298A3] transition-colors" />
                      )}
                    </div>
                    <div className="mt-3 font-display text-lg font-semibold text-[#F4F5F7]">
                      {step.title}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#252A32]/70 space-y-1">
                    <div className="font-mono text-[11px] text-[#9298A3] truncate">
                      {step.transport}
                    </div>
                    <div
                      className={`font-mono text-[11px] truncate ${
                        isFutureFlash ? 'text-amber-400/90' : 'text-[#B8F36A]/90'
                      }`}
                    >
                      {step.milestoneScope}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Step Inspector Panel */}
          <div className="mt-4 rounded-xl border border-[#252A32] bg-[#101216] p-6 flex items-center justify-between gap-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.number}
                initial={prefersReducedMotion ? undefined : {opacity: 0, x: -8}}
                animate={prefersReducedMotion ? undefined : {opacity: 1, x: 0}}
                exit={prefersReducedMotion ? undefined : {opacity: 0, x: 8}}
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                className="space-y-1.5 max-w-3xl"
              >
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="text-[#B8F36A]">Stage {activeStep.number}</span>
                  <span className="text-[#3A414D]">/</span>
                  <span className="text-[#F4F5F7]">{activeStep.transport}</span>
                  <span className="text-[#3A414D]">/</span>
                  <span className="text-[#9298A3]">{activeStep.milestoneScope}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#F4F5F7]">
                  {activeStep.title}
                </h3>
                <p className="text-sm text-[#9298A3] leading-relaxed">{activeStep.description}</p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (prev) => (prev - 1 + WORKFLOW_STEPS.length) % WORKFLOW_STEPS.length,
                  )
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
                Next stage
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
                    Stage {step.number}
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
