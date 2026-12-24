import React, {useState} from 'react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from 'lucide-react';
import {
  COMPATIBILITY_CASES,
  BRAND_UNLOCKABILITY_SURVEY,
  BRAND_UNLOCKABILITY_SOURCE,
  BRAND_UNLOCKABILITY_AS_OF,
  SUPPORT_TIERS,
  CompatibilityScenario,
  EvidenceCategory,
} from '../data/rompilotData';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

const verdictStyleMap: Record<
  CompatibilityScenario['verdictTone'],
  {text: string; border: string; bg: string}
> = {
  success: {
    text: 'text-[#B8F36A]',
    border: 'border-[#B8F36A]/40',
    bg: 'bg-[#B8F36A]/[0.08]',
  },
  warning: {
    text: 'text-amber-300',
    border: 'border-amber-400/40',
    bg: 'bg-amber-400/[0.08]',
  },
  danger: {
    text: 'text-rose-300',
    border: 'border-rose-400/40',
    bg: 'bg-rose-400/[0.08]',
  },
  neutral: {
    text: 'text-[#F4F5F7]',
    border: 'border-[#3A414D]',
    bg: 'bg-[#15181D]',
  },
};

const EvidenceStatusIcon: React.FC<{status: EvidenceCategory['status']}> = ({status}) => {
  switch (status) {
    case 'pass':
      return <CheckCircle2 className="w-4 h-4 text-[#B8F36A] shrink-0" />;
    case 'warn':
      return <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0" />;
    case 'fail':
      return <XCircle className="w-4 h-4 text-rose-400 shrink-0" />;
    default:
      return <HelpCircle className="w-4 h-4 text-[#9298A3] shrink-0" />;
  }
};

const EVALUATION_PIPELINE = [
  'Device identification',
  'ROM metadata',
  'Evidence evaluation',
  'Verdict',
];

export const CompatibilityDashboard: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [scenarioId, setScenarioId] = useState<string>(COMPATIBILITY_CASES[0].id);
  const [expandedEvidenceIds, setExpandedEvidenceIds] = useState<Record<string, boolean>>({
    match: true,
  });

  const activeScenario =
    COMPATIBILITY_CASES.find((item) => item.id === scenarioId) ?? COMPATIBILITY_CASES[0];
  const verdictTone = verdictStyleMap[activeScenario.verdictTone];

  const toggleEvidence = (id: string) => {
    setExpandedEvidenceIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  return (
    <section id="compatibility" className="py-20 sm:py-28 border-t border-[#252A32]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="Compatibility Engine · Conceptual Dashboard"
            title="Not every ROM belongs on every device."
            subtitle="RomPilot aims to make compatibility transparent, explainable, and evidence-driven."
          />
        </Reveal>

        {/* Conceptual Evaluation Pipeline Chain */}
        <Reveal delay={0.04} className="mt-8 flex flex-wrap items-center gap-2 text-xs">
          {EVALUATION_PIPELINE.map((stage, idx) => (
            <React.Fragment key={stage}>
              <span className="px-3 py-1.5 rounded-lg border border-[#252A32] bg-[#101216] font-mono text-[#F4F5F7]">
                <span className="text-[#B8F36A] mr-1.5">0{idx + 1}</span>
                {stage}
              </span>
              {idx < EVALUATION_PIPELINE.length - 1 && (
                <ArrowRight className="w-3.5 h-3.5 text-[#3A414D]" />
              )}
            </React.Fragment>
          ))}
        </Reveal>

        {/* Scenario Switcher Controls */}
        <Reveal delay={0.06} className="mt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div
              role="tablist"
              aria-label="Conceptual compatibility verdict scenarios"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#101216] border border-[#252A32]"
            >
              {COMPATIBILITY_CASES.map((scenario) => {
                const isActive = scenario.id === activeScenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setScenarioId(scenario.id)}
                    className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#15181D] text-[#B8F36A] border border-[#252A32]'
                        : 'text-[#9298A3] hover:text-[#F4F5F7] border border-transparent'
                    }`}
                  >
                    {scenario.tabLabel}
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-[11px] text-[#9298A3]">
              Conceptual preview · Fictional reference profiles only
            </p>
          </div>

          {/* Interactive Two-Panel Conceptual Dashboard */}
          <div className="rounded-2xl border border-[#252A32] bg-[#101216] overflow-hidden">
            {/* Dashboard Framing Strip */}
            <div className="px-5 sm:px-7 py-3.5 border-b border-[#252A32] bg-[#15181D]/60 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs font-medium text-[#F4F5F7]">
                DEMO DATA — NOT A LIVE DEVICE
              </span>
              <span className="font-mono text-xs text-[#9298A3]">
                Illustrative preview · v0.2 Oracle golden fixtures &amp; UI ready
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeScenario.id}
                initial={prefersReducedMotion ? undefined : {opacity: 0, y: 8}}
                animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
                exit={prefersReducedMotion ? undefined : {opacity: 0, y: -6}}
                transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
                className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#252A32]"
              >
                {/* Left Panel: Device Profile */}
                <div className="lg:col-span-5 p-6 sm:p-8 space-y-6 bg-[#08090B]/45">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] text-[#9298A3]">
                      DEMO DATA — NOT A LIVE DEVICE
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#F4F5F7]">
                      Scanned Device Profile
                    </h3>
                  </div>

                  <dl className="space-y-3.5 text-xs sm:text-sm">
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#252A32]/70">
                      <dt className="text-[#9298A3] shrink-0">Manufacturer</dt>
                      <dd className="font-mono text-[#F4F5F7] text-right">
                        {activeScenario.deviceProfile.manufacturer}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#252A32]/70">
                      <dt className="text-[#9298A3] shrink-0">Model</dt>
                      <dd className="font-mono text-[#F4F5F7] text-right">
                        {activeScenario.deviceProfile.model}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#252A32]/70">
                      <dt className="text-[#9298A3] shrink-0">Codename</dt>
                      <dd className="font-mono text-[#B8F36A] text-right">
                        {activeScenario.deviceProfile.codename}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#252A32]/70">
                      <dt className="text-[#9298A3] shrink-0">Android version</dt>
                      <dd className="font-mono text-[#F4F5F7] text-right tabular-nums">
                        {activeScenario.deviceProfile.androidVersion}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#252A32]/70">
                      <dt className="text-[#9298A3] shrink-0">Bootloader state</dt>
                      <dd className="font-mono text-[#F4F5F7] text-right">
                        {activeScenario.deviceProfile.bootloaderState}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#252A32]/70">
                      <dt className="text-[#9298A3] shrink-0">Firmware requirements</dt>
                      <dd className="font-mono text-[#F4F5F7] text-right tabular-nums">
                        {activeScenario.deviceProfile.firmwareBaseline}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-[#9298A3] shrink-0">Partition scheme</dt>
                      <dd className="font-mono text-[#F4F5F7] text-right">
                        {activeScenario.deviceProfile.partitionScheme}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Right Panel: Compatibility Verdict & Expandable Evidence */}
                <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-md border font-mono text-xs font-semibold ${verdictTone.bg} ${verdictTone.border} ${verdictTone.text}`}
                        >
                          {activeScenario.verdict}
                        </span>
                        <span className="font-mono text-xs text-[#9298A3]">
                          Illustrative preview
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F4F5F7] pt-1">
                        {activeScenario.headline}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-[#9298A3] leading-relaxed">
                    {activeScenario.explanation}
                  </p>

                  {/* Evidence Categories with Expandable Details */}
                  <div className="space-y-2.5 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#F4F5F7]">
                        Supporting Evidence Breakdown
                      </span>
                      <span className="font-mono text-[11px] text-[#9298A3]">
                        Click any row to inspect details
                      </span>
                    </div>

                    <div className="divide-y divide-[#252A32] rounded-xl border border-[#252A32] bg-[#08090B] overflow-hidden">
                      {activeScenario.evidence.map((ev, idx) => {
                        const isExpanded = !!expandedEvidenceIds[ev.id];
                        return (
                          <motion.div
                            key={ev.id}
                            initial={prefersReducedMotion ? undefined : {opacity: 0, x: -6}}
                            animate={prefersReducedMotion ? undefined : {opacity: 1, x: 0}}
                            transition={{duration: 0.22, delay: idx * 0.04}}
                          >
                            <button
                              type="button"
                              onClick={() => toggleEvidence(ev.id)}
                              aria-expanded={isExpanded}
                              className="w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#101216] transition-colors cursor-pointer"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <EvidenceStatusIcon status={ev.status} />
                                <div className="min-w-0">
                                  <div className="text-xs sm:text-sm font-medium text-[#F4F5F7]">
                                    {ev.label}
                                  </div>
                                  <div className="text-xs text-[#9298A3] truncate">{ev.summary}</div>
                                </div>
                              </div>
                              {isExpanded ? (
                                <ChevronUp className="w-4 h-4 text-[#9298A3] shrink-0" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-[#9298A3] shrink-0" />
                              )}
                            </button>

                            <AnimatePresence initial={false}>
                              {isExpanded && (
                                <motion.div
                                  initial={prefersReducedMotion ? undefined : {opacity: 0, y: -4}}
                                  animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
                                  exit={prefersReducedMotion ? undefined : {opacity: 0, y: -4}}
                                  transition={{duration: 0.18}}
                                  className="px-4 pb-4 pt-1 pl-11 text-xs sm:text-sm text-[#9298A3] leading-relaxed bg-[#101216]/60"
                                >
                                  {ev.detail}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Brand Unlockability Survey (Nov 2026) from README.md */}
        <Reveal delay={0.08} className="mt-10">
          <div className="rounded-2xl border border-[#252A32] bg-[#101216] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#252A32] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-[#B8F36A]">Will My Phone Work?</p>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F4F5F7] mt-1">
                  Bootloader Unlockability Reality (Nov 2026)
                </h3>
              </div>
              <p className="font-mono text-[11px] text-[#9298A3] max-w-md sm:text-right">
                Market reality only (summary as of {BRAND_UNLOCKABILITY_AS_OF}) — not RomPilot&apos;s
                supported devices. 0 signed recipes yet (8 unsigned experimental drafts &amp; 5 brand
                policies). Every official unlock erases all user data.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#252A32] bg-[#08090B]/60 font-mono text-[11px] text-[#9298A3]">
                    <th className="px-6 py-3.5 font-medium">Brand / OEM Family</th>
                    <th className="px-6 py-3.5 font-medium">Official Unlock</th>
                    <th className="px-6 py-3.5 font-medium">Watch Out For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#252A32]/70">
                  {BRAND_UNLOCKABILITY_SURVEY.map((row) => (
                    <tr key={row.brand} className="hover:bg-[#15181D]/60 transition-colors">
                      <td className="px-6 py-3.5 font-medium text-[#F4F5F7] whitespace-nowrap">
                        {row.brand}
                      </td>
                      <td className="px-6 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-md border font-mono text-[11px] font-semibold ${
                            row.tone === 'yes'
                              ? 'text-[#B8F36A] border-[#B8F36A]/40 bg-[#B8F36A]/[0.08]'
                              : row.tone === 'partial'
                                ? 'text-amber-300 border-amber-400/40 bg-amber-400/[0.08]'
                                : 'text-rose-300 border-rose-400/40 bg-rose-400/[0.08]'
                          }`}
                        >
                          {row.officialUnlock}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-[#9298A3]">{row.watchOutFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Brand survey source and date */}
            <div className="border-t border-[#252A32] bg-[#08090B]/50 px-6 py-3 text-[11px] text-[#9298A3] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                Source: Droid-Developers&apos; brand survey ({BRAND_UNLOCKABILITY_AS_OF}) — market
                summary including Samsung One UI 8+ press reports, Xiaomi approval waits, and carrier
                exclusions; no unlock bypasses are promised.
              </span>
              <a
                href={BRAND_UNLOCKABILITY_SOURCE}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[#B8F36A] hover:underline whitespace-nowrap"
              >
                Primary survey ↗
              </a>
            </div>

            {/* Support Matrix Policy (Tiers A-D) */}
            <div className="border-t border-[#252A32] bg-[#08090B]/55 px-6 py-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="font-mono text-xs text-[#B8F36A]">
                  Support Matrix Policy (Tiers A–D)
                </p>
                <p className="font-mono text-[11px] text-[#9298A3]">
                  Release policy: only Tier A rows will be listed as supported — the attested list is currently empty.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {SUPPORT_TIERS.map((item) => (
                  <div
                    key={item.tier}
                    className="rounded-xl border border-[#252A32] bg-[#101216] p-4 space-y-1.5"
                  >
                    <p
                      className={`font-mono text-xs font-semibold ${
                        item.tone === 'tierA'
                          ? 'text-[#B8F36A]'
                          : item.tone === 'tierB'
                            ? 'text-amber-300'
                            : item.tone === 'tierC'
                              ? 'text-rose-300'
                              : 'text-[#F4F5F7]'
                      }`}
                    >
                      {item.tier}
                    </p>
                    <p className="text-xs text-[#9298A3] leading-relaxed">{item.meaning}</p>
                    <p className="font-mono text-[11px] text-[#F4F5F7]/85 pt-1 border-t border-[#252A32]/70">
                      Install: {item.install}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
