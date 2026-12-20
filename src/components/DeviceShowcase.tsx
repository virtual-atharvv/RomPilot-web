import React from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {Smartphone, Layers} from 'lucide-react';
import {FlagshipPhone3D} from './FlagshipPhone3D';

export const DeviceShowcase: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex flex-col items-center lg:items-end justify-center py-4 lg:py-0">
      <div className="relative flex items-center justify-center w-full max-w-[490px] py-4">
        {/* Subtle studio radial aura directly behind phone */}
        <div
          aria-hidden="true"
          className="absolute inset-0 m-auto w-80 h-80 rounded-full bg-[#B8F36A]/[0.07] blur-[100px] pointer-events-none"
        />

        {/* Delicate elliptical orbital trace ring */}
        <svg
          aria-hidden="true"
          viewBox="0 0 480 180"
          className="hidden sm:block absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-44 pointer-events-none"
        >
          <ellipse
            cx="240"
            cy="90"
            rx="215"
            ry="54"
            fill="none"
            stroke="rgba(184, 243, 106, 0.14)"
            strokeWidth="1"
          />
          <circle cx="96" cy="54" r="2.2" fill="#B8F36A" opacity="0.85" />
          <circle cx="436" cy="112" r="2" fill="#B8F36A" opacity="0.7" />
        </svg>

        {/* Main Center Smartphone */}
        <motion.div
          initial={prefersReducedMotion ? undefined : {opacity: 0, y: 18, scale: 0.96}}
          animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0, scale: 1}}
          transition={{duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
          className="relative z-10"
        >
          <FlagshipPhone3D mode="hero" />
        </motion.div>

        {/* Left Overlapping Floating Card — Device Identity */}
        <motion.div
          initial={prefersReducedMotion ? undefined : {opacity: 0, x: -16, y: 8}}
          animate={prefersReducedMotion ? undefined : {opacity: 1, x: 0, y: 0}}
          transition={{duration: 0.55, delay: 0.35, ease: [0.16, 1, 0.3, 1]}}
          className="hidden sm:block absolute left-0 lg:-left-4 top-16 z-20 w-[205px] rounded-2xl border border-white/[0.1] bg-[#111419]/92 backdrop-blur-md p-4 shadow-[0_18px_45px_rgba(0,0,0,0.65)] -rotate-2"
        >
          <div className="w-8 h-8 rounded-lg border border-[#B8F36A]/25 bg-[#B8F36A]/[0.08] flex items-center justify-center text-[#B8F36A] mb-3">
            <Smartphone className="w-4 h-4" />
          </div>
          <p className="font-mono text-[10px] tracking-widest text-[#B8F36A] mb-1">
            DEVICE IDENTITY
          </p>
          <p className="font-display text-sm font-semibold text-[#F4F5F7]">Example device</p>
          <p className="text-[11px] text-[#9298A3] leading-snug mt-1">
            Illustrative profile · no scan connected
          </p>
        </motion.div>

        {/* Right Overlapping Floating Card — Evidence, not guesses */}
        <motion.div
          initial={prefersReducedMotion ? undefined : {opacity: 0, x: 16, y: 8}}
          animate={prefersReducedMotion ? undefined : {opacity: 1, x: 0, y: 0}}
          transition={{duration: 0.55, delay: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="hidden sm:block absolute right-0 lg:-right-2 bottom-16 z-20 w-[225px] rounded-2xl border border-white/[0.1] bg-[#111419]/92 backdrop-blur-md p-4 shadow-[0_18px_45px_rgba(0,0,0,0.65)] rotate-2"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg border border-[#B8F36A]/25 bg-[#B8F36A]/[0.08] flex items-center justify-center text-[#B8F36A]">
              <Layers className="w-4 h-4" />
            </div>
            <span className="px-2 py-0.5 rounded-md border border-[#B8F36A]/25 bg-[#B8F36A]/[0.06] font-mono text-[9.5px] tracking-wider text-[#B8F36A]">
              ILLUSTRATIVE
            </span>
          </div>
          <p className="font-display text-sm font-semibold text-[#F4F5F7]">
            Evidence, not guesses.
          </p>
          <p className="text-[11px] text-[#9298A3] leading-snug mt-1">
            A future compatibility view with sources made visible.
          </p>
        </motion.div>
      </div>

      {/* Caption directly below right composition */}
      <p className="mt-2 sm:mr-4 font-mono text-[11px] text-[#6D7480]">
        Conceptual preview · 2/10 real Linux scans · 0 real phones flashed · Writes Disabled (Nightly Safe)
      </p>
    </div>
  );
};
