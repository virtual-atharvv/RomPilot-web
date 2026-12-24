import React, {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {CompassMark} from './CompassMark';
import {
  GITHUB_REPO_URL,
  GITHUB_RELEASE_URL,
  REAL_SCAN_EXAMPLES,
  RELEASE_STATE,
} from '../data/siteData';

export const HeroScan: React.FC = () => {
  const [selectedId, setSelectedId] = useState(REAL_SCAN_EXAMPLES[0].id);
  const [viewMode, setViewMode] = useState<'summary' | 'json'>('summary');
  const activeScan =
    REAL_SCAN_EXAMPLES.find((s) => s.id === selectedId) ?? REAL_SCAN_EXAMPLES[0];

  return (
    <section className="border-b border-[#2E2938] pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        {/* Copy column */}
        <div className="lg:col-span-6 space-y-7">
          <p className="text-sm text-[#5FA790]">
            Preview: scans and checks, cannot flash yet.
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-medium tracking-tight leading-[1.08] text-[#EDE3CC] text-balance">
            Know what your phone can safely run before you flash it.
          </h1>

          <p className="text-base sm:text-lg text-[#B2A896] leading-relaxed max-w-xl">
            RomPilot scans Android phones over USB or Wi-Fi without changing anything on them, checks local ROM files from L0 to L3, and gives a reasoned verdict for every device.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href={GITHUB_RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#C49B52] text-[#100E14] hover:bg-[#d2ac67] transition-colors whitespace-nowrap"
            >
              <span>Download preview</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#EDE3CC] border border-[#2E2938] hover:border-[#C49B52] transition-colors whitespace-nowrap"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="w-4 h-4 text-[#B2A896]" />
            </a>
          </div>

          <p className="pt-5 border-t border-[#2E2938] text-xs text-[#B2A896] leading-relaxed">
            Current channel: {RELEASE_STATE.channelLabel}.
          </p>
        </div>

        {/* Hero specimen: Real redacted scan report */}
        <div className="lg:col-span-6 border border-[#2E2938] bg-[#17141D]">
          {/* Specimen top bar */}
          <div className="px-5 py-4 border-b border-[#2E2938] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CompassMark className="w-6 h-6" animateNeedle />
              <span className="text-sm font-medium text-[#EDE3CC]">
                Redacted scan report
              </span>
            </div>

            <div className="flex items-center gap-1 text-xs" role="tablist" aria-label="Choose recorded device scan">
              {REAL_SCAN_EXAMPLES.map((sample) => {
                const active = sample.id === activeScan.id;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(sample.id)}
                    className={`px-2.5 py-1.5 font-mono transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#100E14] text-[#C49B52] border border-[#2E2938]'
                        : 'text-[#B2A896] hover:text-[#EDE3CC] border border-transparent'
                    }`}
                  >
                    {sample.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Verdict strip */}
          <div className="px-5 py-5 border-b border-[#2E2938] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#1C1824]">
            <div className="space-y-1">
              <p className="text-xs text-[#B2A896]">Outcome</p>
              <p className="font-display text-2xl font-medium text-[#EDE3CC]">
                {activeScan.verdictLabel}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setViewMode('summary')}
                className={`px-2.5 py-1 cursor-pointer border transition-colors ${
                  viewMode === 'summary'
                    ? 'border-[#C49B52] text-[#EDE3CC]'
                    : 'border-[#2E2938] text-[#B2A896] hover:text-[#EDE3CC]'
                }`}
              >
                Fields
              </button>
              <button
                type="button"
                onClick={() => setViewMode('json')}
                className={`px-2.5 py-1 cursor-pointer border transition-colors ${
                  viewMode === 'json'
                    ? 'border-[#C49B52] text-[#EDE3CC]'
                    : 'border-[#2E2938] text-[#B2A896] hover:text-[#EDE3CC]'
                }`}
              >
                JSON
              </button>
            </div>
          </div>

          {/* Report body */}
          <div className="p-5">
            <p className="text-sm text-[#B2A896] leading-relaxed mb-4">
              {activeScan.verdictNote}
            </p>

            {viewMode === 'summary' ? (
              <dl className="divide-y divide-[#2E2938] font-mono text-xs tabular-nums">
                {activeScan.fields.map((row) => (
                  <div key={row.key} className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[#B2A896]">{row.key}</dt>
                    <dd
                      className={
                        row.value === '[REDACTED]'
                          ? 'text-[#C49B52]'
                          : row.key === 'writes_sent'
                            ? 'text-[#5FA790]'
                            : 'text-[#EDE3CC]'
                      }
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <pre className="p-4 bg-[#100E14] border border-[#2E2938] font-mono text-xs text-[#EDE3CC] overflow-x-auto leading-relaxed">
                <code>{activeScan.jsonPreview}</code>
              </pre>
            )}

            <p className="mt-4 pt-3 border-t border-[#2E2938] text-xs text-[#B2A896] leading-relaxed">
              {activeScan.sourceNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
