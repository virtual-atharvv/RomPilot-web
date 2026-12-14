import React from 'react';
import {motion, useReducedMotion, AnimatePresence} from 'motion/react';
import {Smartphone, ShieldCheck} from 'lucide-react';

export type PhoneSceneMode = 'hero' | 'discovery' | 'compatibility' | 'safety';

interface FlagshipPhone3DProps {
  mode: PhoneSceneMode;
}

export const FlagshipPhone3D: React.FC<FlagshipPhone3DProps> = ({mode}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={prefersReducedMotion ? undefined : {y: [0, -5, 0]}}
      transition={{duration: 6.5, repeat: Infinity, ease: 'easeInOut'}}
      className="relative w-[268px] sm:w-[292px] rounded-[2.75rem] border-[6px] border-[#1A1D24] ring-1 ring-white/[0.1] bg-[#0B0D10] p-3.5 shadow-[0_32px_90px_rgba(0,0,0,0.85)] select-none"
    >
      {/* Subtle Side Hardware Buttons */}
      <div
        aria-hidden="true"
        className="absolute -right-[8px] top-24 w-[2.5px] h-10 rounded-r bg-[#282D37]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-[8px] top-38 w-[2.5px] h-14 rounded-r bg-[#282D37]"
      />

      {/* Inner AMOLED Screen Canvas */}
      <div className="relative rounded-[2.1rem] bg-[#0B0D10] px-1.5 py-2 space-y-3 overflow-hidden">
        {/* Subtle scanning sweep in compatibility mode */}
        {!prefersReducedMotion && mode === 'compatibility' && (
          <motion.div
            aria-hidden="true"
            initial={{y: '-10%', opacity: 0}}
            animate={{y: ['0%', '430%'], opacity: [0, 0.7, 0.7, 0]}}
            transition={{duration: 3.1, repeat: Infinity, ease: 'easeInOut'}}
            className="absolute inset-x-0 top-0 h-9 bg-gradient-to-b from-transparent via-[#B8F36A]/15 to-transparent border-b border-[#B8F36A]/35 pointer-events-none z-20"
          />
        )}

        {/* Top Preview Bar inside Screen */}
        <div className="relative z-10 flex items-center justify-between px-1.5 pt-1 text-[10px] font-mono tracking-wider text-[#6D7480]">
          <span>ROMPILOT / PREVIEW</span>
          <span>DEMO</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={prefersReducedMotion ? undefined : {opacity: 0, y: 5}}
            animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
            exit={prefersReducedMotion ? undefined : {opacity: 0, y: -5}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 space-y-3"
          >
            {/* Card 1: Device Profile */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#111419]/90 p-3.5 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg border border-[#B8F36A]/30 bg-[#B8F36A]/[0.08] flex items-center justify-center text-[#B8F36A] shrink-0">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#F4F5F7]">Device profile</div>
                  <div className="font-mono text-[9.5px] tracking-wider text-[#6D7480]">
                    CONCEPTUAL UI
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 text-left">
                <div>
                  <div className="font-mono text-[9px] tracking-wider text-[#6D7480]">MODEL</div>
                  <div className="text-[11px] font-medium text-[#F4F5F7] mt-0.5">
                    Example device
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[9px] tracking-wider text-[#6D7480]">CODENAME</div>
                  <div className="font-mono text-[11px] text-[#F4F5F7] mt-0.5">demo-device</div>
                </div>
                <div>
                  <div className="font-mono text-[9px] tracking-wider text-[#6D7480]">ANDROID</div>
                  <div className="text-[11px] text-[#9298A3] mt-0.5">Illustrative</div>
                </div>
                <div>
                  <div className="font-mono text-[9px] tracking-wider text-[#6D7480]">
                    CONNECTION
                  </div>
                  <div className="text-[11px] text-[#9298A3] mt-0.5">
                    {mode === 'safety' ? 'USB planned' : 'Not connected'}
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Compatibility / Safety Verdict Box */}
            {mode === 'safety' ? (
              <div className="rounded-2xl border border-[#B8F36A]/25 bg-[#12180E]/80 p-4 space-y-2">
                <div className="flex items-center justify-between font-mono text-[9.5px] tracking-wider text-[#6D7480]">
                  <span>SAFETY GATES</span>
                  <span>DEMO ONLY</span>
                </div>
                <div className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-[#B8F36A]">
                  <ShieldCheck className="w-5 h-5" />
                  <span>FAIL-CLOSED</span>
                </div>
                <p className="text-[10.5px] text-[#9298A3] leading-snug">
                  SHA-256 verification &amp; stock restore required
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#B8F36A]/25 bg-[#12180E]/80 p-4 space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[9.5px] tracking-wider text-[#6D7480]">
                  <span>COMPATIBILITY</span>
                  <span>DEMO ONLY</span>
                </div>
                <div className="font-display text-2xl font-bold tracking-tight text-[#B8F36A]">
                  SUPPORTED
                </div>
                <p className="text-[10.5px] text-[#9298A3] leading-snug">
                  Illustrative interface state — not a real result
                </p>
              </div>
            )}

            {/* Bottom 3 Evidence Lines */}
            <ul className="px-1.5 pb-1 space-y-1.5 text-[11px] text-[#9298A3]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B8F36A]/80 shrink-0" />
                <span>Exact device match · example</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B8F36A]/80 shrink-0" />
                <span>Firmware requirements · example</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B8F36A]/80 shrink-0" />
                <span>Installation guidance · planned</span>
              </li>
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
