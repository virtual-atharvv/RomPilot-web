import React, {useState} from 'react';
import {Copy, Check} from 'lucide-react';
import {VERIFY_TABS, RELEASE_STATE} from '../data/siteData';

export const VerifySection: React.FC = () => {
  const [activeId, setActiveId] = useState(VERIFY_TABS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const active = VERIFY_TABS.find((t) => t.id === activeId) ?? VERIFY_TABS[0];

  const handleCopy = (id: string, cmd: string) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(cmd).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  return (
    <section id="verify" className="border-b border-[#2E2938] py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#EDE3CC]">
            Verify your download
          </h2>
          <p className="text-base text-[#B2A896] leading-relaxed">
            Nightly pre-release builds are unsigned. Check the file against{' '}
            <code className="font-mono text-sm text-[#EDE3CC]">{RELEASE_STATE.checksumsFile}</code>{' '}
            or GitHub build provenance before running it.
          </p>
        </div>

        {/* Interactive OS tabs */}
        <div
          role="tablist"
          aria-label="Verification commands by operating system"
          className="flex flex-wrap gap-2 border-b border-[#2E2938] pb-3"
        >
          {VERIFY_TABS.map((tab) => {
            const isActive = tab.id === active.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`px-4 py-2 text-sm cursor-pointer whitespace-nowrap transition-colors border ${
                  isActive
                    ? 'border-[#C49B52] bg-[#17141D] text-[#EDE3CC]'
                    : 'border-transparent text-[#B2A896] hover:text-[#EDE3CC]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active command panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="border border-[#2E2938] bg-[#17141D]">
              <div className="px-4 py-2.5 border-b border-[#2E2938] flex items-center justify-between gap-2 text-xs text-[#B2A896]">
                <span>{active.label} command</span>
                <button
                  type="button"
                  onClick={() => handleCopy(active.id, active.command)}
                  className="inline-flex items-center gap-1.5 text-[#C49B52] hover:text-[#EDE3CC] cursor-pointer"
                >
                  {copiedId === active.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#5FA790]" />
                      <span className="text-[#5FA790]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 sm:p-5 font-mono text-xs sm:text-sm text-[#EDE3CC] overflow-x-auto leading-relaxed">
                <code>{active.command}</code>
              </pre>
            </div>
            <p className="text-sm text-[#B2A896] leading-relaxed">{active.note}</p>
          </div>

          <div className="lg:col-span-5 border border-[#2E2938] bg-[#17141D] p-5 sm:p-6 space-y-2.5">
            <h3 className="font-display text-lg font-medium text-[#EDE3CC]">
              {active.osWarningTitle}
            </h3>
            <p className="text-sm text-[#B2A896] leading-relaxed">{active.osWarningBody}</p>
          </div>
        </div>

        {/* No-JS & quick-scan fallback listing every command */}
        <noscript>
          <div className="space-y-4 pt-6 border-t border-[#2E2938]">
            <p className="text-sm text-[#EDE3CC]">All verification commands:</p>
            {VERIFY_TABS.map((tab) => (
              <div key={tab.id} className="space-y-1">
                <p className="text-xs text-[#C49B52]">{tab.label}</p>
                <pre className="p-3 bg-[#17141D] border border-[#2E2938] font-mono text-xs text-[#EDE3CC] overflow-x-auto">
                  <code>{tab.command}</code>
                </pre>
              </div>
            ))}
          </div>
        </noscript>
      </div>
    </section>
  );
};
