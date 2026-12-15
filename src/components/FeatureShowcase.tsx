import React, {useState} from 'react';
import {CheckCircle2, Lock, Usb, FileCheck2, ShieldAlert, RotateCcw} from 'lucide-react';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

type PillarKey = 'device' | 'rom' | 'install';

const PILLARS: {id: PillarKey; index: string; label: string}[] = [
  {id: 'device', index: '01', label: 'Device Intelligence'},
  {id: 'rom', index: '02', label: 'ROM Intelligence'},
  {id: 'install', index: '03', label: 'Installation Intelligence'},
];

export const FeatureShowcase: React.FC = () => {
  const [selectedInstallStep, setSelectedInstallStep] = useState(0);

  const installStages = [
    {
      name: 'Preflight',
      status: 'Check Battery >= 60%, Storage >= 8 GB',
      note: 'Blocks execution if host disk or device power is insufficient.',
    },
    {
      name: 'Backup',
      status: 'Stock Restore Staged + Media Backup (App Data Excluded)',
      note: 'Verifies stock restore SHA-256 before writes; Vault covers media/files and explicitly states app data is not fully backed up.',
    },
    {
      name: 'USB Connection',
      status: 'Enforce Wired USB Transport',
      note: 'Wireless ADB is intentionally disallowed during flashing.',
    },
    {
      name: 'User Confirmation',
      status: 'Explicit Physical Consent Gate',
      note: 'OEM unlock & data wipe require direct confirmation on the device.',
    },
    {
      name: 'Installation Journal',
      status: 'Append-Only State Log on Host Disk',
      note: 'Tracks every flashed partition so interrupted steps remain recoverable.',
    },
    {
      name: 'Boot Verification',
      status: 'Confirm First-Boot Handshake',
      note: 'Monitors boot completion or triggers guided recovery workflow.',
    },
    {
      name: 'Recovery Path',
      status: 'Stock Image Restoration Ready',
      note: 'Deterministic fallback if verification fails at any stage.',
    },
  ];

  return (
    <section id="technology" className="py-20 sm:py-28 border-t border-[#252A32]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="Architecture · 8 Rust Crates + Tauri 2"
            title="Meet your Android's intelligence layer."
            subtitle="Modular crates isolate process execution, Ed25519 signature verification, SHA-256 artifact staging, and atomic journal recovery."
          />
        </Reveal>

        {/* Quick Anchor Strip */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          {PILLARS.map((pillar) => (
            <a
              key={pillar.id}
              href={`#pillar-${pillar.id}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#3A414D] text-xs font-medium text-[#F4F5F7] transition-colors whitespace-nowrap"
            >
              <span className="font-mono text-[#B8F36A]">{pillar.index}</span>
              <span>{pillar.label}</span>
            </a>
          ))}
        </div>

        <div className="mt-14 space-y-12">
          {/* Showcase 01: Device Intelligence */}
          <Reveal
            delay={0.05}
            className="rounded-2xl border border-[#252A32] bg-[#101216] p-6 sm:p-10"
          >
            <div id="pillar-device" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono text-xs text-[#B8F36A]">01 · Device Intelligence</p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F5F7]">
                  Know exactly what you&apos;re working with.
                </h3>
                <p className="text-sm sm:text-base text-[#9298A3] leading-relaxed">
                  RomPilot normalizes raw Android properties from a read-only scan into a clean
                  hardware profile—distinguishing retail names from exact codenames, regional SKUs,
                  bootloader policy, and partition topology.
                </p>
                <p className="font-mono text-[11px] text-[#9298A3] pt-2">
                  v0.1 Scout (Software + Sim Ready) · Zero write commands enforced by test
                </p>
              </div>

              {/* Product UI Mockup: Device Profile */}
              <div className="lg:col-span-7 rounded-xl border border-[#252A32] bg-[#08090B] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#252A32]">
                  <span className="text-xs font-medium text-[#F4F5F7]">
                    Normalized Hardware Profile
                  </span>
                  <span className="font-mono text-[11px] text-[#9298A3]">
                    Illustrative Example · Read-Only
                  </span>
                </div>
                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-lg bg-[#101216] border border-[#252A32]">
                    <dt className="text-[#9298A3] mb-1">Model &amp; Manufacturer</dt>
                    <dd className="font-mono text-[#F4F5F7]">Example OEM · Reference Model A</dd>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#101216] border border-[#252A32]">
                    <dt className="text-[#9298A3] mb-1">Codename &amp; Variant</dt>
                    <dd className="font-mono text-[#B8F36A]">codename_alpha (Global SKU)</dd>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#101216] border border-[#252A32]">
                    <dt className="text-[#9298A3] mb-1">Android Build</dt>
                    <dd className="font-mono text-[#F4F5F7] tabular-nums">
                      Android 14 · AP2A.240805 (Example)
                    </dd>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#101216] border border-[#252A32]">
                    <dt className="text-[#9298A3] mb-1">Firmware Baseline</dt>
                    <dd className="font-mono text-[#F4F5F7] tabular-nums">
                      Baseband 14.2.0 · SPL 2025-01
                    </dd>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#101216] border border-[#252A32]">
                    <dt className="text-[#9298A3] mb-1">Bootloader State</dt>
                    <dd className="font-mono text-[#F4F5F7] flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#9298A3]" />
                      <span>Locked · OEM Unlock Allowed</span>
                    </dd>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#101216] border border-[#252A32]">
                    <dt className="text-[#9298A3] mb-1">Partition Information</dt>
                    <dd className="font-mono text-[#F4F5F7]">
                      Virtual A/B · Dynamic Super · Slot _a
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>

          {/* Showcase 02: ROM Intelligence */}
          <Reveal
            delay={0.05}
            className="rounded-2xl border border-[#252A32] bg-[#101216] p-6 sm:p-10"
          >
            <div id="pillar-rom" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Product UI Mockup: Curated ROM Registry Entries */}
              <div className="lg:col-span-7 order-2 lg:order-1 rounded-xl border border-[#252A32] bg-[#08090B] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#252A32]">
                  <span className="text-xs font-medium text-[#F4F5F7]">
                    Curated Registry Evaluation
                  </span>
                  <span className="font-mono text-[11px] text-[#9298A3]">
                    Illustrative Entries · Not Real Builds
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {[
                    {
                      project: 'LineageOS (Example Schema)',
                      support: 'codename_alpha',
                      firmware: 'Requires FW >= 14.0',
                      method: 'Recovery Sideload + Boot Image',
                      source: 'Signed Registry · SHA-256 Policy',
                      verdict: 'SUPPORTED',
                      tone: 'text-[#B8F36A]',
                    },
                    {
                      project: 'crDroid (Example Schema)',
                      support: 'codename_alpha',
                      firmware: 'Requires FW >= 14.3',
                      method: 'Clean Flash via Custom Recovery',
                      source: 'Signed Registry · SHA-256 Policy',
                      verdict: 'NEEDS PREREQUISITE',
                      tone: 'text-amber-400',
                    },
                    {
                      project: 'Unverified Mirror Archive',
                      support: 'Unmapped',
                      firmware: 'Unknown',
                      method: 'Rejected',
                      source: 'Unsigned / Unvetted Origin',
                      verdict: 'EXCLUDED',
                      tone: 'text-rose-400',
                    },
                  ].map((entry) => (
                    <div
                      key={entry.project}
                      className="rounded-lg bg-[#101216] border border-[#252A32] p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[#F4F5F7]">{entry.project}</span>
                        <span className={`font-mono text-xs font-semibold ${entry.tone}`}>
                          {entry.verdict}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#9298A3]">
                        <span>
                          Target: <span className="font-mono text-[#F4F5F7]">{entry.support}</span>
                        </span>
                        <span>
                          Firmware: <span className="font-mono text-[#F4F5F7]">{entry.firmware}</span>
                        </span>
                        <span>
                          Method: <span className="text-[#F4F5F7]">{entry.method}</span>
                        </span>
                        <span>
                          Verification: <span className="text-[#F4F5F7]">{entry.source}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2 space-y-4">
                <p className="font-mono text-xs text-[#B8F36A]">02 · ROM Intelligence</p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F5F7]">
                  Compatibility backed by evidence, not assumptions.
                </h3>
                <p className="text-sm sm:text-base text-[#9298A3] leading-relaxed">
                  Instead of scraping random links, RomPilot evaluates a curated, signed ROM
                  registry against your exact hardware profile—surfacing firmware dependencies,
                  installation methods, and explicit verification status.
                </p>
                <p className="font-mono text-[11px] text-[#9298A3] pt-2">
                  v0.2 Oracle (Golden Verified) · Pure-Rust Ed25519 + SHA-512 bundle check
                </p>
              </div>
            </div>
          </Reveal>

          {/* Showcase 03: Installation Intelligence */}
          <Reveal
            delay={0.05}
            className="rounded-2xl border border-[#252A32] bg-[#101216] p-6 sm:p-10"
          >
            <div id="pillar-install" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono text-xs text-[#B8F36A]">
                  03 · Hardening, Beta &amp; GA Readiness (v0.3–v1.0)
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F5F7]">
                  Verified undo, Armor hardening, and GA gate.
                </h3>
                <p className="text-sm sm:text-base text-[#9298A3] leading-relaxed">
                  v0.0–v1.0 software and simulators are complete: Vault, Rehearsal (20/20), Lifeline,
                  First Flight, Fleet (3 families), Armor (0 internal P0/P1), bilingual EN/हिन्दी
                  v0.9 Beta (100/100 sim), and v1.0 GA’s frozen 1.0.0 schema + Ed25519 updater.
                  Physical hardware testing and external human audit remain ahead.
                </p>
                <p className="font-mono text-[11px] text-[#9298A3] pt-2">
                  Select any stage in the pipeline to inspect its safety gate.
                </p>
              </div>

              {/* Interactive Planned Installation Pipeline Mockup */}
              <div className="lg:col-span-7 rounded-xl border border-[#252A32] bg-[#08090B] p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#252A32]">
                  <span className="text-xs font-medium text-[#F4F5F7]">
                    Planned Execution Pipeline
                  </span>
                  <span className="font-mono text-[11px] text-[#9298A3]">
                    Conceptual Workflow · USB Required
                  </span>
                </div>

                {/* Stage buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {installStages.map((stage, index) => {
                    const active = selectedInstallStep === index;
                    return (
                      <button
                        key={stage.name}
                        type="button"
                        onClick={() => setSelectedInstallStep(index)}
                        className={`px-3 py-2.5 rounded-lg border text-left transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'bg-[#15181D] border-[#B8F36A]/70 text-[#F4F5F7]'
                            : 'bg-[#101216] border-[#252A32] text-[#9298A3] hover:text-[#F4F5F7] hover:border-[#3A414D]'
                        }`}
                      >
                        <div className="font-mono text-[10px] text-[#B8F36A] tabular-nums">
                          0{index + 1}
                        </div>
                        <div className="text-xs font-medium truncate mt-0.5">{stage.name}</div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected stage details */}
                <div className="rounded-lg border border-[#252A32] bg-[#101216] p-4 space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {selectedInstallStep === 2 ? (
                        <Usb className="w-4 h-4 text-[#B8F36A]" />
                      ) : selectedInstallStep === 3 ? (
                        <ShieldAlert className="w-4 h-4 text-amber-400" />
                      ) : selectedInstallStep === 6 ? (
                        <RotateCcw className="w-4 h-4 text-[#B8F36A]" />
                      ) : selectedInstallStep === 4 ? (
                        <FileCheck2 className="w-4 h-4 text-[#B8F36A]" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-[#B8F36A]" />
                      )}
                      <span className="text-sm font-semibold text-[#F4F5F7]">
                        {installStages[selectedInstallStep].name}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#9298A3] tabular-nums">
                      Stage 0{selectedInstallStep + 1} / 07
                    </span>
                  </div>
                  <p className="font-mono text-xs text-[#B8F36A]">
                    {installStages[selectedInstallStep].status}
                  </p>
                  <p className="text-xs sm:text-sm text-[#9298A3] leading-relaxed">
                    {installStages[selectedInstallStep].note}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
