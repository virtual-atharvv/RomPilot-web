import React from 'react';
import {motion, useReducedMotion, AnimatePresence} from 'motion/react';
import {Cpu, HardDrive, ShieldCheck, CheckCircle2} from 'lucide-react';

export type PhoneSceneMode = 'hero' | 'discovery' | 'compatibility' | 'safety';

interface FlagshipPhone3DProps {
  mode: PhoneSceneMode;
}

export const FlagshipPhone3D: React.FC<FlagshipPhone3DProps> = ({mode}) => {
  const prefersReducedMotion = useReducedMotion();

  const cardTitle =
    mode === 'compatibility'
      ? 'Compatibility Check'
      : mode === 'safety'
        ? 'Safety Preflight'
        : 'Hardware Fingerprint';

  return (
    <motion.div
      animate={prefersReducedMotion ? undefined : {y: [0, -4, 0]}}
      transition={{duration: 6, repeat: Infinity, ease: 'easeInOut'}}
      className="relative w-52 sm:w-56 rounded-[2rem] border-2 border-[#323945] bg-[#08090B] p-2.5 shadow-2xl select-none"
    >
      {/* Side hardware buttons */}
      <div
        aria-hidden="true"
        className="absolute -right-[4px] top-20 w-[3px] h-10 rounded-r bg-[#323945]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-[4px] top-34 w-[3px] h-14 rounded-r bg-[#323945]"
      />

      {/* Inner Screen */}
      <div className="relative rounded-[1.5rem] border border-[#252A32] bg-[#0D1014] px-3.5 py-4 space-y-3.5 overflow-hidden">
        {/* Subtle scanning sweep in compatibility mode */}
        {!prefersReducedMotion && mode === 'compatibility' && (
          <motion.div
            aria-hidden="true"
            initial={{y: '-10%', opacity: 0}}
            animate={{y: ['0%', '380%'], opacity: [0, 0.75, 0.75, 0]}}
            transition={{duration: 3, repeat: Infinity, ease: 'easeInOut'}}
            className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-[#B8F36A]/15 to-transparent border-b border-[#B8F36A]/40 pointer-events-none z-20"
          />
        )}

        {/* Camera punch-hole + top bar */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-[10px] text-[#9298A3] tabular-nums">ADB:5555</span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#15181D] border border-[#252A32]" />
          <span className="font-mono text-[10px] text-[#B8F36A]">READ-ONLY</span>
        </div>

        {/* Screen Schematic Diagram */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={prefersReducedMotion ? undefined : {opacity: 0, y: 4}}
            animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
            exit={prefersReducedMotion ? undefined : {opacity: 0, y: -4}}
            transition={{duration: 0.2}}
            className="relative z-10 rounded-xl border border-[#252A32] bg-[#12161C] p-3 space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#F4F5F7]">{cardTitle}</span>
              {mode === 'safety' ? (
                <ShieldCheck className="w-3.5 h-3.5 text-[#B8F36A]" />
              ) : mode === 'compatibility' ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#B8F36A]" />
              ) : (
                <Cpu className="w-3.5 h-3.5 text-[#B8F36A]" />
              )}
            </div>

            {mode === 'compatibility' ? (
              <div className="space-y-1.5 font-mono text-[10px] text-[#9298A3]">
                <div className="flex justify-between">
                  <span>Codename</span>
                  <span className="text-[#F4F5F7]">codename_ref</span>
                </div>
                <div className="flex justify-between">
                  <span>Target</span>
                  <span className="text-[#F4F5F7]">LineageOS</span>
                </div>
                <div className="flex justify-between">
                  <span>Registry</span>
                  <span className="text-[#F4F5F7]">Signed</span>
                </div>
                <div className="flex justify-between">
                  <span>Verdict</span>
                  <span className="text-[#B8F36A]">SUPPORTED</span>
                </div>
              </div>
            ) : mode === 'safety' ? (
              <div className="space-y-1.5 font-mono text-[10px] text-[#9298A3]">
                <div className="flex justify-between">
                  <span>Digest</span>
                  <span className="text-[#B8F36A]">SHA-256 OK</span>
                </div>
                <div className="flex justify-between">
                  <span>Restore</span>
                  <span className="text-[#F4F5F7]">Stock Staged</span>
                </div>
                <div className="flex justify-between">
                  <span>Preflight</span>
                  <span className="text-[#F4F5F7]">Battery 60%+</span>
                </div>
                <div className="flex justify-between">
                  <span>Transport</span>
                  <span className="text-[#F4F5F7]">USB Required</span>
                </div>
              </div>
            ) : (
              <div className="space-y-1.5 font-mono text-[10px] text-[#9298A3]">
                <div className="flex justify-between">
                  <span>ABI</span>
                  <span className="text-[#F4F5F7]">arm64-v8a</span>
                </div>
                <div className="flex justify-between">
                  <span>Slots</span>
                  <span className="text-[#F4F5F7]">Dynamic A/B</span>
                </div>
                <div className="flex justify-between">
                  <span>SPL</span>
                  <span className="text-[#F4F5F7] tabular-nums">2025-01-05</span>
                </div>
                <div className="flex justify-between">
                  <span>AVB</span>
                  <span className="text-[#F4F5F7]">Enforced</span>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Partition Map Visualization */}
        <div className="relative z-10 space-y-1.5">
          <div className="flex items-center justify-between text-[10px] text-[#9298A3]">
            <span className="inline-flex items-center gap-1">
              <HardDrive className="w-3 h-3" />
              <span>Partition Layout</span>
            </span>
            <span className="font-mono">_a / _b</span>
          </div>
          <div className="grid grid-cols-4 gap-1">
            <div className="h-2 rounded-sm bg-[#B8F36A]/75" title="boot_a" />
            <div className="h-2 rounded-sm bg-[#B8F36A]/45" title="init_boot_a" />
            <div className="h-2 rounded-sm bg-[#252A32]" title="vendor_boot" />
            <div className="h-2 rounded-sm bg-[#252A32]" title="super" />
          </div>
        </div>

        {/* Bottom Physical Consent Note */}
        <div className="relative z-10 pt-2 border-t border-[#252A32] flex items-center justify-between text-[10px]">
          <span className="text-[#9298A3]">Flash Consent</span>
          <span className="font-mono text-[#F4F5F7]">Physical Required</span>
        </div>
      </div>
    </motion.div>
  );
};
