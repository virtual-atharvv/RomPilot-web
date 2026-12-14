import React from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ArrowRight, ArrowDown} from 'lucide-react';
import {DeviceShowcase} from './DeviceShowcase';

export const Hero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="overview" className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
      {/* Subtle Ambient Background Lighting */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[920px] h-[420px] bg-[#B8F36A]/[0.05] blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[560px] bg-gradient-to-b from-[#101216]/40 to-transparent pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Hero Copy Column */}
          <motion.div
            initial={prefersReducedMotion ? undefined : {opacity: 0, y: 18}}
            animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 space-y-7"
          >
            {/* Status label — unboxed crisp typographic metadata */}
            <p className="font-mono text-xs tracking-wider text-[#B8F36A]">
              OPEN SOURCE · IN DEVELOPMENT
            </p>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-[#F4F5F7] leading-[1.06] text-balance">
              Your device.
              <br />
              Your ROM.
              <br />
              <span className="text-[#B8F36A]">Your decision.</span>
            </h1>

            {/* Supporting copy */}
            <p className="text-base sm:text-lg text-[#9298A3] leading-relaxed max-w-xl">
              Discover what&apos;s possible with your Android device. Explore custom ROMs,
              understand compatibility, and move towards safer installation with evidence-backed
              intelligence.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#technology"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#08090B] bg-[#B8F36A] hover:bg-[#c8f789] rounded-lg transition-colors duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F5F7]"
              >
                <span>Explore RomPilot</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#workflow"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#3A414D] rounded-lg transition-colors duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
              >
                <span>Discover how it works</span>
                <ArrowDown className="w-4 h-4 text-[#9298A3]" />
              </a>
            </div>

            {/* Three subtle value propositions */}
            <div className="pt-4 border-t border-[#252A32] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#9298A3]">
              <span>Device intelligence</span>
              <span aria-hidden="true" className="text-[#3A414D]">
                ·
              </span>
              <span>Evidence-backed compatibility</span>
              <span aria-hidden="true" className="text-[#3A414D]">
                ·
              </span>
              <span>Safety-first architecture</span>
            </div>
          </motion.div>

          {/* Hero Visual Column */}
          <motion.div
            initial={prefersReducedMotion ? undefined : {opacity: 0, y: 22}}
            animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
            transition={{duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <DeviceShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
