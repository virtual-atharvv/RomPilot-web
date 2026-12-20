import React, {useState} from 'react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {CheckCircle2, Cpu, ShieldCheck, Usb, Wifi, FileCheck2, Lock} from 'lucide-react';
import {FlagshipPhone3D, PhoneSceneMode} from './FlagshipPhone3D';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

interface SceneSpec {
  id: Exclude<PhoneSceneMode, 'hero'>;
  sceneLabel: string;
  title: string;
  subtitle: string;
  rotateY: number;
  rotateX: number;
  leftNodes: {kicker: string; label: string; value: string}[];
  rightNodes: {kicker: string; label: string; value: string; status: string}[];
}

const SCENES: SceneSpec[] = [
  {
    id: 'discovery',
    sceneLabel: 'Scene A · Device Discovery',
    title: 'Hardware identity resolved in read-only mode.',
    subtitle:
      'USB cable (first-class for < Android 11) or Wi-Fi ADB gathers exact codename, board variant, and bootloader capability—or import an offline CanIFlash report—without touching device storage.',
    rotateY: -10,
    rotateX: 4,
    leftNodes: [
      {kicker: 'Transport', label: 'USB / Wi-Fi / CanIFlash', value: 'Read-Only Inspection'},
      {kicker: 'Identifier', label: 'Codename & Variant', value: 'codename_ref · Global'},
      {kicker: 'Topology', label: 'Partition Scheme', value: 'Dynamic Virtual A/B'},
    ],
    rightNodes: [
      {kicker: 'System', label: 'Android Version', value: 'Android 14 · API 34', status: 'Verified'},
      {kicker: 'Security', label: 'Bootloader Policy', value: 'Unlockable SKU', status: 'Evaluated'},
      {kicker: 'Baseline', label: 'Vendor Firmware', value: 'FW-BASE-14.2.0', status: 'Recorded'},
    ],
  },
  {
    id: 'compatibility',
    sceneLabel: 'Scene B · Compatibility Analysis',
    title: 'Curated ROM metadata tested against real evidence.',
    subtitle:
      'Drop & Check (ADR 0011) and official HTTPS feeds (LineageOS, crDroid, /e/OS) evaluate local files and manifests into honest L3–L0 trust tiers without scraping Telegram.',
    rotateY: 11,
    rotateX: 5,
    leftNodes: [
      {kicker: 'Official Feed', label: 'LineageOS / crDroid / /e/OS', value: 'HTTPS + SHA-256'},
      {kicker: 'Drop & Check', label: 'Trust Levels (ADR 0011)', value: 'L3 · L2 · L1 · L0'},
      {kicker: 'Policy Rule', label: 'Telegram Path A / B', value: 'No Channel Scraping'},
    ],
    rightNodes: [
      {kicker: 'Evidence 01', label: 'Exact Codename Match', value: 'No SKU ambiguity', status: 'Pass'},
      {kicker: 'Evidence 02', label: 'Companion Coherency', value: 'Blocks L0Refused sets', status: 'Pass'},
      {kicker: 'Verdict', label: 'Illustrative Outcome', value: 'SUPPORTED (Example)', status: 'Demo'},
    ],
  },
  {
    id: 'safety',
    sceneLabel: 'Scene C · Safety Architecture',
    title: 'Verification, preflight, consent, and recovery.',
    subtitle:
      'Enforcing S1–S12 and R1–R6: Nightly and default builds keep writes disabled (real_flash_enabled: false). Step 5 restore/install logic sits behind opt-in --features test-flash builds (0 real phones flashed).',
    rotateY: -4,
    rotateX: 8,
    leftNodes: [
      {kicker: 'Trust (R1 / R3)', label: 'Pinned Keys Empty (&[])', value: 'Production Fails Closed'},
      {kicker: 'Preflight (S5)', label: 'Battery & Storage', value: 'Charge >= 60% · Host Disk Free'},
      {kicker: 'Transport (R2)', label: 'Nightly Builds Safe', value: 'real_flash_enabled: false'},
    ],
    rightNodes: [
      {kicker: 'Consent (S12)', label: 'Physical Confirmation', value: 'Plain-Language Erasure Gate', status: 'Required'},
      {kicker: 'Journal (S9)', label: 'Simulator Matrix (R6)', value: '20/20 Fault Matrix · Not HW', status: 'Sim Only'},
      {kicker: 'Lifeline (S4)', label: 'Stock Restore Image', value: 'On Disk Before Writes', status: 'Mandatory'},
    ],
  },
];

export const CinematicPhoneScenes: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeSceneId, setActiveSceneId] = useState<SceneSpec['id']>('discovery');

  const activeScene = SCENES.find((s) => s.id === activeSceneId) ?? SCENES[0];

  return (
    <section
      id="phone-scenes"
      className="relative py-20 sm:py-28 border-t border-[#252A32] bg-[#0A0C0F]/90 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              kicker="Interactive Hardware Architecture"
              title="One device. Three stages of verified intelligence."
              subtitle="Switch through RomPilot's core stages to see how the same physical handset moves from discovery to compatibility and fail-closed safety."
            />

            {/* Scene Selector Tabs */}
            <div
              role="tablist"
              aria-label="Phone presentation scenes"
              className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#101216] border border-[#252A32] self-start lg:self-auto"
            >
              {SCENES.map((scene, idx) => {
                const isSelected = scene.id === activeScene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveSceneId(scene.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-[#15181D] text-[#B8F36A] border border-[#252A32]'
                        : 'text-[#9298A3] hover:text-[#F4F5F7] border border-transparent'
                    }`}
                  >
                    {idx === 0 ? 'Scene A · Discovery' : idx === 1 ? 'Scene B · Compatibility' : 'Scene C · Safety'}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Unified 3D Scene Stage */}
        <Reveal delay={0.08} className="mt-12">
          <div className="rounded-2xl border border-[#252A32] bg-[#08090B] p-6 sm:p-10 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-engineering-grid opacity-35 pointer-events-none"
            />

            {/* Scene Header Readout */}
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#252A32]">
              <div className="space-y-1.5 max-w-2xl">
                <p className="font-mono text-xs text-[#B8F36A]">{activeScene.sceneLabel}</p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F5F7]">
                  {activeScene.title}
                </h3>
                <p className="text-sm text-[#9298A3] leading-relaxed">{activeScene.subtitle}</p>
              </div>
              <span className="font-mono text-[11px] text-[#9298A3] shrink-0">
                DEMO DATA · Conceptual Illustration
              </span>
            </div>

            {/* Center 3D Phone + Emerging Connected Telemetry Nodes */}
            <div className="relative z-10 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Emerging Nodes */}
              <div className="lg:col-span-4 space-y-3.5 order-2 lg:order-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeScene.id}-left`}
                    initial={prefersReducedMotion ? undefined : {opacity: 0, x: -16}}
                    animate={prefersReducedMotion ? undefined : {opacity: 1, x: 0}}
                    exit={prefersReducedMotion ? undefined : {opacity: 0, x: -10}}
                    transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
                    className="space-y-3.5"
                  >
                    {activeScene.leftNodes.map((node, i) => (
                      <motion.div
                        key={node.label}
                        initial={prefersReducedMotion ? undefined : {opacity: 0, y: 10}}
                        animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
                        transition={{duration: 0.3, delay: i * 0.08, ease: [0.16, 1, 0.3, 1]}}
                        className="rounded-xl border border-[#252A32] bg-[#101216] p-4 flex items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="font-mono text-[10px] text-[#9298A3]">{node.kicker}</div>
                          <div className="text-sm font-medium text-[#F4F5F7]">{node.label}</div>
                          <div className="font-mono text-xs text-[#B8F36A]">{node.value}</div>
                        </div>
                        <span className="shrink-0 text-[#9298A3]">
                          {activeScene.id === 'discovery' ? (
                            <Wifi className="w-4 h-4 text-[#B8F36A]" />
                          ) : activeScene.id === 'compatibility' ? (
                            <FileCheck2 className="w-4 h-4 text-[#B8F36A]" />
                          ) : (
                            <Usb className="w-4 h-4 text-[#B8F36A]" />
                          )}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Consistent Phone Handset */}
              <div className="lg:col-span-4 flex justify-center order-1 lg:order-2 py-2">
                <FlagshipPhone3D mode={activeScene.id} />
              </div>

              {/* Right Sequential Evidence / Verification Nodes */}
              <div className="lg:col-span-4 space-y-3.5 order-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeScene.id}-right`}
                    initial={prefersReducedMotion ? undefined : {opacity: 0, x: 16}}
                    animate={prefersReducedMotion ? undefined : {opacity: 1, x: 0}}
                    exit={prefersReducedMotion ? undefined : {opacity: 0, x: 10}}
                    transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
                    className="space-y-3.5"
                  >
                    {activeScene.rightNodes.map((node, i) => (
                      <motion.div
                        key={node.label}
                        initial={prefersReducedMotion ? undefined : {opacity: 0, y: 10}}
                        animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
                        transition={{duration: 0.3, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1]}}
                        className="rounded-xl border border-[#252A32] bg-[#101216] p-4 flex items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="font-mono text-[10px] text-[#9298A3]">{node.kicker}</div>
                          <div className="text-sm font-medium text-[#F4F5F7]">{node.label}</div>
                          <div className="font-mono text-xs text-[#F4F5F7]/85">{node.value}</div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {activeScene.id === 'safety' ? (
                            <Lock className="w-3.5 h-3.5 text-[#B8F36A]" />
                          ) : activeScene.id === 'compatibility' ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#B8F36A]" />
                          ) : (
                            <Cpu className="w-3.5 h-3.5 text-[#B8F36A]" />
                          )}
                          <span className="font-mono text-[11px] text-[#B8F36A]">{node.status}</span>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Scene Progress Indicator */}
            <div className="relative z-10 mt-10 pt-5 border-t border-[#252A32] flex flex-wrap items-center justify-between gap-4 text-xs text-[#9298A3]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#B8F36A]" />
                <span>Consistent hardware profile across discovery, analysis, and recovery planning</span>
              </div>
              <div className="flex items-center gap-2">
                {SCENES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Switch to ${s.sceneLabel}`}
                    onClick={() => setActiveSceneId(s.id)}
                    className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      s.id === activeScene.id ? 'w-8 bg-[#B8F36A]' : 'w-3 bg-[#252A32] hover:bg-[#3A414D]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
