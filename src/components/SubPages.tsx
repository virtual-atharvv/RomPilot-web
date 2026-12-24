import React from 'react';
import {ArrowUpRight, ArrowLeft} from 'lucide-react';
import {DownloadSection} from './DownloadSection';
import {VerifySection} from './VerifySection';
import {ProgressLedgerSection} from './LandingSections';
import {
  DEVICE_DRAFTS,
  PROJECT_STATUS,
  RELEASE_STATE,
  PRESS_KIT,
  GITHUB_REPO_URL,
  GITHUB_RELEASE_URL,
} from '../data/siteData';

interface SubPageProps {
  onNavigate: (path: string) => void;
}

const BackHome: React.FC<SubPageProps> = ({onNavigate}) => (
  <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10">
    <a
      href="/"
      onClick={(e) => {
        e.preventDefault();
        onNavigate('/');
      }}
      className="inline-flex items-center gap-2 text-sm text-[#B2A896] hover:text-[#C49B52] transition-colors"
    >
      <ArrowLeft className="w-4 h-4" />
      <span>Back to home</span>
    </a>
  </div>
);

export const DownloadPage: React.FC<SubPageProps> = ({onNavigate}) => (
  <div>
    <BackHome onNavigate={onNavigate} />
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-4 space-y-2">
      <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#EDE3CC]">
        Download RomPilot
      </h1>
      <p className="text-base text-[#B2A896]">
        The canonical download redirect points to{' '}
        <a
          href={GITHUB_RELEASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#C49B52] underline underline-offset-4"
        >
          {GITHUB_RELEASE_URL}
        </a>
        .
      </p>
    </div>
    <DownloadSection onNavigate={onNavigate} />
  </div>
);

export const VerifyPage: React.FC<SubPageProps> = ({onNavigate}) => (
  <div>
    <BackHome onNavigate={onNavigate} />
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-2">
      <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#EDE3CC]">
        Verify your download
      </h1>
    </div>
    <VerifySection />
  </div>
);

export const StatusPage: React.FC<SubPageProps> = ({onNavigate}) => (
  <div>
    <BackHome onNavigate={onNavigate} />
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-2 space-y-3">
      <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#EDE3CC]">
        Public progress ledger
      </h1>
      <p className="text-base text-[#B2A896] max-w-2xl leading-relaxed">
        Rendered from the current channel state (<code className="font-mono text-[#EDE3CC]">{RELEASE_STATE.state}</code>) and status record dated <span className="font-mono text-[#EDE3CC]">{PROJECT_STATUS.updated}</span>.
      </p>
    </div>
    <ProgressLedgerSection />
    <section className="py-16 sm:py-20 bg-[#17141D]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-medium text-[#EDE3CC]">
            Open gates before broader use
          </h2>
          <ul className="divide-y divide-[#2E2938] border-y border-[#2E2938] text-sm text-[#B2A896]">
            {PROJECT_STATUS.open_gates.map((gate) => (
              <li key={gate} className="py-3.5 leading-relaxed">
                {gate}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="font-display text-2xl font-medium text-[#EDE3CC]">
            Unsigned draft recipes
          </h2>
          <p className="text-sm text-[#B2A896]">{DEVICE_DRAFTS.note}</p>
          <ul className="divide-y divide-[#2E2938] border-y border-[#2E2938] text-sm">
            {DEVICE_DRAFTS.drafts.map((d) => (
              <li key={d.codename} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-[#EDE3CC]">{d.codename}</span>
                  <span className="ml-3 text-xs text-[#B2A896]">{d.family}</span>
                </div>
                <span className="text-xs text-[#C49B52]">{d.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  </div>
);

export const PressPage: React.FC<SubPageProps> = ({onNavigate}) => (
  <div>
    <BackHome onNavigate={onNavigate} />
    <article className="max-w-4xl mx-auto px-5 sm:px-8 py-12 space-y-12">
      <header className="space-y-3 border-b border-[#2E2938] pb-8">
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#EDE3CC]">
          Press kit
        </h1>
        <p className="text-base text-[#B2A896] leading-relaxed">
          Fact sheet and wording guidelines for writers covering the RomPilot Nightly preview.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-medium text-[#EDE3CC]">Short description</h2>
        <p className="text-base text-[#B2A896] leading-relaxed">{PRESS_KIT.shortDescription}</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-medium text-[#EDE3CC]">Full overview</h2>
        <p className="text-base text-[#B2A896] leading-relaxed">{PRESS_KIT.longDescription}</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-medium text-[#EDE3CC]">Verified facts</h2>
        <ul className="divide-y divide-[#2E2938] border-y border-[#2E2938] text-sm text-[#EDE3CC]">
          {PRESS_KIT.approvedFacts.map((fact) => (
            <li key={fact} className="py-3 leading-relaxed">
              {fact}
            </li>
          ))}
        </ul>
      </section>

      {/* Explicitly marked so claims-lint ignores quoted examples of forbidden claims */}
      <section data-claims-lint-ignore="forbidden-examples" className="space-y-3 border border-[#B0414F]/50 bg-[#17141D] p-6">
        <h2 className="font-display text-2xl font-medium text-[#EDE3CC]">
          Please do not write
        </h2>
        <p className="text-sm text-[#B2A896]">
          These phrases do not match the current Nightly preview:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#B0414F] font-mono">
          {PRESS_KIT.forbiddenExamples.map((phrase) => (
            <li key={phrase}>× {phrase}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-medium text-[#EDE3CC]">Brand palette</h2>
        <div className="divide-y divide-[#2E2938] border-y border-[#2E2938]">
          {PRESS_KIT.palette.map((swatch) => (
            <div key={swatch.name} className="py-3 flex items-center justify-between gap-4 text-sm">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="w-5 h-5 border border-[#2E2938] shrink-0"
                  style={{backgroundColor: swatch.hex}}
                />
                <span className="text-[#EDE3CC]">{swatch.name}</span>
              </div>
              <span className="font-mono text-xs text-[#C49B52]">{swatch.hex}</span>
              <span className="text-xs text-[#B2A896] text-right">{swatch.role}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#B2A896]">
          Typography: Fraunces for headlines, Inter for body text, IBM Plex Mono for codes and hashes (all self-hosted).
        </p>
        <div className="pt-2 flex flex-wrap gap-6 text-sm">
          <a href="/og-banner.svg" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#C49B52] hover:text-[#EDE3CC] underline underline-offset-4">
            <span>Banner SVG</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#C49B52] hover:text-[#EDE3CC] underline underline-offset-4">
            <span>GitHub repository</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </article>
  </div>
);

export const NotFoundPage: React.FC<SubPageProps> = ({onNavigate}) => (
  <section className="max-w-3xl mx-auto px-5 sm:px-8 py-28 space-y-6">
    <p className="font-mono text-xs text-[#C49B52]">404</p>
    <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#EDE3CC]">
      Page not found
    </h1>
    <p className="text-base text-[#B2A896] leading-relaxed">
      That address does not exist on this site. You can return home, inspect download verification steps, or browse the repository.
    </p>
    <div className="flex flex-wrap gap-4 pt-2">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="px-5 py-3 text-sm font-medium bg-[#C49B52] text-[#100E14] hover:bg-[#d2ac67] transition-colors"
      >
        Return home
      </a>
      <a
        href={GITHUB_REPO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="px-5 py-3 text-sm font-medium text-[#EDE3CC] border border-[#2E2938] hover:border-[#C49B52] transition-colors"
      >
        GitHub repository
      </a>
    </div>
  </section>
);
