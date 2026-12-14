import React, {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {CheckCircle2, ShieldCheck, Wifi, Usb} from 'lucide-react';
import {FlagshipPhone3D, PhoneSceneMode} from './FlagshipPhone3D';

export const DeviceShowcase: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeLayer, setActiveLayer] = useState<PhoneSceneMode>('hero');

  return (
    <div className="relative w-full">
      {/* Conceptual Preview Framing Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
        <span className="font-mono text-[11px] text-[#9298A3] tracking-wide">
          Conceptual Interface Preview · Illustrative Telemetry
        </span>
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#101216] border border-[#252A32]">
          {(
            [
              {id: 'hero', label: 'Device Profile'},
              {id: 'compatibility', label: 'Verdict Layer'},
              {id: 'safety', label: 'Transport Rules'},
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveLayer(tab.id)}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                activeLayer === tab.id
                  ? 'bg-[#15181D] text-[#B8F36A] border border-[#252A32]'
                  : 'text-[#9298A3] hover:text-[#F4F5F7] border border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Architectural Stage */}
      <div className="relative rounded-2xl border border-[#252A32] bg-[#101216]/95 p-5 sm:p-7 overflow-hidden">
        {/* Subtle technical grid & ambient lime wash */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-engineering-grid opacity-45 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-[#B8F36A]/[0.07] blur-[80px] pointer-events-none"
        />

        {/* SVG Signal Traces connecting center handset to floating interface panels */}
        <svg
          aria-hidden="true"
          viewBox="0 0 640 420"
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
        >
          <path d="M 190 120 L 245 120 L 270 155" stroke="#252A32" strokeWidth="1.25" fill="none" />
          <path d="M 185 305 L 245 305 L 270 270" stroke="#252A32" strokeWidth="1.25" fill="none" />
          <path
            d="M 450 115 L 395 115 L 370 150"
            stroke={activeLayer === 'compatibility' ? '#B8F36A' : '#252A32'}
            strokeOpacity={activeLayer === 'compatibility' ? 0.65 : 1}
            strokeWidth="1.25"
            fill="none"
          />
          <path d="M 450 295 L 395 295 L 370 265" stroke="#252A32" strokeWidth="1.25" fill="none" />
          {!prefersReducedMotion && (
            <>
              <motion.circle
                r="2.5"
                fill="#B8F36A"
                initial={{cx: 270, cy: 155, opacity: 0.9}}
                animate={{cx: [270, 245, 190], cy: [155, 120, 120], opacity: [0, 1, 0]}}
                transition={{duration: 2.8, repeat: Infinity, ease: 'linear'}}
              />
              <motion.circle
                r="2.5"
                fill="#B8F36A"
                initial={{cx: 370, cy: 150, opacity: 0.9}}
                animate={{cx: [370, 395, 450], cy: [150, 115, 115], opacity: [0, 1, 0]}}
                transition={{duration: 2.8, delay: 1.4, repeat: Infinity, ease: 'linear'}}
              />
            </>
          )}
        </svg>

        {/* Three-Column Responsive Interface Layout */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Left Floating Technical Panels */}
          <div className="lg:col-span-4 space-y-4 order-2 lg:order-1">
            <motion.div
              initial={prefersReducedMotion ? undefined : {opacity: 0, x: -14}}
              animate={prefersReducedMotion ? undefined : {opacity: 1, x: 0}}
              transition={{duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
              className={`rounded-xl bg-[#15181D]/95 border p-4 transition-colors duration-200 ${
                activeLayer === 'hero' ? 'border-[#B8F36A]/50' : 'border-[#252A32]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-medium text-[#F4F5F7]">Device Identity</span>
                <span className="font-mono text-[11px] text-[#9298A3]">Read-Only</span>
              </div>
              <dl className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#9298A3]">Codename</dt>
                  <dd className="font-mono text-[#B8F36A] tabular-nums">codename_ref</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#9298A3]">Android</dt>
                  <dd className="font-mono text-[#F4F5F7] tabular-nums">14 (API 34)</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#9298A3]">Bootloader</dt>
                  <dd className="font-mono text-[#F4F5F7]">Unlockable</dd>
                </div>
              </dl>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? undefined : {opacity: 0, x: -14}}
              animate={prefersReducedMotion ? undefined : {opacity: 1, x: 0}}
              transition={{duration: 0.45, delay: 0.35, ease: [0.16, 1, 0.3, 1]}}
              className={`rounded-xl bg-[#15181D]/95 border p-4 transition-colors duration-200 ${
                activeLayer === 'safety' ? 'border-[#B8F36A]/50' : 'border-[#252A32]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-medium text-[#F4F5F7]">Transport Boundary</span>
                <span className="font-mono text-[11px] text-[#9298A3]">Scoped</span>
              </div>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2 text-[#F4F5F7]">
                  <span className="inline-flex items-center gap-2 text-[#9298A3]">
                    <Wifi className="w-3.5 h-3.5 text-[#B8F36A]" />
                    <span>Wireless ADB</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#F4F5F7]">Discovery Only</span>
                </div>
                <div className="flex items-center justify-between gap-2 text-[#F4F5F7]">
                  <span className="inline-flex items-center gap-2 text-[#9298A3]">
                    <Usb className="w-3.5 h-3.5 text-[#9298A3]" />
                    <span>USB Fastboot</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#9298A3]">Planned Flashing</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Center Android Smartphone Schematic */}
          <motion.div
            initial={prefersReducedMotion ? undefined : {opacity: 0, scale: 0.96, y: 12}}
            animate={prefersReducedMotion ? undefined : {opacity: 1, scale: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-4 flex justify-center order-1 lg:order-2 py-2"
          >
            <FlagshipPhone3D mode={activeLayer} />
          </motion.div>

          {/* Right Floating Technical Panels */}
          <div className="lg:col-span-4 space-y-4 order-3">
            <motion.div
              initial={prefersReducedMotion ? undefined : {opacity: 0, x: 14}}
              animate={prefersReducedMotion ? undefined : {opacity: 1, x: 0}}
              transition={{duration: 0.45, delay: 0.3, ease: [0.16, 1, 0.3, 1]}}
              className={`rounded-xl bg-[#15181D]/95 border p-4 transition-colors duration-200 ${
                activeLayer === 'compatibility' ? 'border-[#B8F36A]/50' : 'border-[#252A32]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-medium text-[#F4F5F7]">ROM Compatibility</span>
                <span className="font-mono text-[11px] text-[#9298A3]">Example</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-[#B8F36A] shrink-0" />
                <span className="font-mono text-xs font-semibold text-[#B8F36A]">SUPPORTED</span>
              </div>
              <p className="text-xs text-[#9298A3] leading-relaxed">
                Exact codename &amp; firmware baseline matched against signed metadata schema.
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? undefined : {opacity: 0, x: 14}}
              animate={prefersReducedMotion ? undefined : {opacity: 1, x: 0}}
              transition={{duration: 0.45, delay: 0.4, ease: [0.16, 1, 0.3, 1]}}
              className="rounded-xl bg-[#15181D]/95 border border-[#252A32] p-4"
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-medium text-[#F4F5F7]">Verification Gate</span>
                <ShieldCheck className="w-4 h-4 text-[#B8F36A]" />
              </div>
              <dl className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#9298A3]">Registry</dt>
                  <dd className="font-mono text-[#F4F5F7]">Signed Manifest</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#9298A3]">Digest</dt>
                  <dd className="font-mono text-[#F4F5F7]">SHA-256 Verified</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#9298A3]">Restore Path</dt>
                  <dd className="font-mono text-[#F4F5F7]">Stock Image Staged</dd>
                </div>
              </dl>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
