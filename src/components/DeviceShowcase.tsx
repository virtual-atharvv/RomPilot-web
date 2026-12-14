import React, {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {CheckCircle2, ShieldCheck, Wifi, Usb, Cpu, HardDrive} from 'lucide-react';

type InspectionMode = 'identity' | 'compatibility' | 'safety';

export const DeviceShowcase: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeLayer, setActiveLayer] = useState<InspectionMode>('identity');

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
              {id: 'identity', label: 'Device Profile'},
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
          <path
            d="M 190 120 L 245 120 L 270 155"
            stroke="#252A32"
            strokeWidth="1.25"
            fill="none"
          />
          <path
            d="M 185 305 L 245 305 L 270 270"
            stroke="#252A32"
            strokeWidth="1.25"
            fill="none"
          />
          <path
            d="M 450 115 L 395 115 L 370 150"
            stroke={activeLayer === 'compatibility' ? '#B8F36A' : '#252A32'}
            strokeOpacity={activeLayer === 'compatibility' ? 0.65 : 1}
            strokeWidth="1.25"
            fill="none"
          />
          <path
            d="M 450 295 L 395 295 L 370 265"
            stroke="#252A32"
            strokeWidth="1.25"
            fill="none"
          />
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
            {/* Device Identity Panel */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      borderColor:
                        activeLayer === 'identity' ? 'rgba(184, 243, 106, 0.5)' : 'rgba(37, 42, 50, 1)',
                    }
              }
              transition={{duration: 0.2}}
              className="rounded-xl bg-[#15181D]/95 border border-[#252A32] p-4"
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

            {/* Connection Visualization Panel */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      borderColor:
                        activeLayer === 'safety' ? 'rgba(184, 243, 106, 0.5)' : 'rgba(37, 42, 50, 1)',
                    }
              }
              transition={{duration: 0.2}}
              className="rounded-xl bg-[#15181D]/95 border border-[#252A32] p-4"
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
          <div className="lg:col-span-4 flex justify-center order-1 lg:order-2 py-2">
            <motion.div
              animate={prefersReducedMotion ? undefined : {y: [0, -4, 0]}}
              transition={{duration: 6, repeat: Infinity, ease: 'easeInOut'}}
              className="relative w-52 sm:w-56 rounded-[2rem] border-2 border-[#323945] bg-[#08090B] p-2.5 shadow-2xl"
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
              <div className="rounded-[1.5rem] border border-[#252A32] bg-[#0D1014] px-3.5 py-4 space-y-3.5">
                {/* Camera punch-hole + top bar */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[#9298A3] tabular-nums">ADB:5555</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#15181D] border border-[#252A32]" />
                  <span className="font-mono text-[10px] text-[#B8F36A]">READ-ONLY</span>
                </div>

                {/* Screen Schematic Diagram */}
                <div className="rounded-xl border border-[#252A32] bg-[#12161C] p-3 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#F4F5F7]">
                      {activeLayer === 'identity'
                        ? 'Hardware Fingerprint'
                        : activeLayer === 'compatibility'
                          ? 'Compatibility Check'
                          : 'Safety Preflight'}
                    </span>
                    <Cpu className="w-3.5 h-3.5 text-[#B8F36A]" />
                  </div>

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
                </div>

                {/* Partition Map Visualization */}
                <div className="space-y-1.5">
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
                <div className="pt-2 border-t border-[#252A32] flex items-center justify-between text-[10px]">
                  <span className="text-[#9298A3]">Flash Consent</span>
                  <span className="font-mono text-[#F4F5F7]">Physical Required</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Floating Technical Panels */}
          <div className="lg:col-span-4 space-y-4 order-3">
            {/* ROM Compatibility Panel */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      borderColor:
                        activeLayer === 'compatibility'
                          ? 'rgba(184, 243, 106, 0.5)'
                          : 'rgba(37, 42, 50, 1)',
                    }
              }
              transition={{duration: 0.2}}
              className="rounded-xl bg-[#15181D]/95 border border-[#252A32] p-4"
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

            {/* Verification & Integrity Metadata */}
            <div className="rounded-xl bg-[#15181D]/95 border border-[#252A32] p-4">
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
