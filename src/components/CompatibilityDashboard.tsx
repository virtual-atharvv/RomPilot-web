import React, {useState} from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  COMPATIBILITY_SCENARIOS,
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

export const CompatibilityDashboard: React.FC = () => {
  const [scenarioId, setScenarioId] = useState<string>(COMPATIBILITY_SCENARIOS[0].id);
  const [expandedEvidenceIds, setExpandedEvidenceIds] = useState<Record<string, boolean>>({
    match: true,
  });

  const activeScenario =
    COMPATIBILITY_SCENARIOS.find((item) => item.id === scenarioId) ?? COMPATIBILITY_SCENARIOS[0];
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

        {/* Scenario Switcher Controls */}
        <Reveal delay={0.05} className="mt-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div
              role="tablist"
              aria-label="Conceptual compatibility verdict scenarios"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#101216] border border-[#252A32]"
            >
              {COMPATIBILITY_SCENARIOS.map((scenario) => {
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
                Illustrative preview · Planned milestone v0.2 Oracle
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#252A32]">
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
                    {activeScenario.evidence.map((ev) => {
                      const isExpanded = !!expandedEvidenceIds[ev.id];
                      return (
                        <div key={ev.id}>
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

                          {isExpanded && (
                            <div className="px-4 pb-4 pt-1 pl-11 text-xs sm:text-sm text-[#9298A3] leading-relaxed bg-[#101216]/60">
                              {ev.detail}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
