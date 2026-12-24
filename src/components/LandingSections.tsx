import React, {useState} from 'react';
import {ArrowUpRight, ChevronDown, ChevronUp} from 'lucide-react';
import {
  CAPABILITIES_TODAY,
  HOW_IT_WORKS_STEPS,
  PROJECT_STATUS,
  FIVE_VERDICTS,
  BRAND_SURVEY,
  DEVICE_DRAFTS,
  SAFETY_PROMISES,
  NEVER_LIST,
  CONTRIBUTORS,
  FAQ_LIST,
  GITHUB_REPO_URL,
  GITHUB_ISSUES_URL,
  GITHUB_DISCUSSIONS_URL,
  GITHUB_PUBLISHERS_URL,
  GITHUB_SECURITY_URL,
  GITHUB_CONTRIBUTING_URL,
  TELEGRAM_URL,
  TELEGRAM_HANDLE,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
} from '../data/siteData';

export const CapabilitiesSection: React.FC = () => (
  <section id="capabilities" className="border-b border-[#2E2938] py-16 sm:py-24">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
      <div className="max-w-2xl space-y-3">
        <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#EDE3CC]">
          What you can do today
        </h2>
        <p className="text-base text-[#B2A896] leading-relaxed">
          Everything in the Nightly preview is read-only or offline verification. You can inspect a phone and check files before deciding anything.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 border-t border-[#2E2938] pt-10">
        {CAPABILITIES_TODAY.map((item) => (
          <div key={item.number} className="space-y-3">
            <p className="font-mono text-xs text-[#C49B52] tabular-nums">{item.number}</p>
            <h3 className="font-display text-2xl font-medium text-[#EDE3CC]">{item.title}</h3>
            <p className="text-sm sm:text-base text-[#B2A896] leading-relaxed">{item.body}</p>
            <p className="text-xs text-[#5FA790]">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const HowItWorksSection: React.FC = () => (
  <section id="how-it-works" className="border-b border-[#2E2938] py-16 sm:py-24 bg-[#17141D]">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#EDE3CC]">
            How it works
          </h2>
          <p className="text-base text-[#B2A896] leading-relaxed">
            Four read-only stages today. Installing comes after hardware gates pass on real test phones.
          </p>
        </div>
        <p className="text-sm text-[#C49B52]">Installing comes after hardware gates.</p>
      </div>

      <ol className="divide-y divide-[#2E2938] border-y border-[#2E2938]">
        {HOW_IT_WORKS_STEPS.map((step) => (
          <li
            key={step.number}
            className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
          >
            <div className="md:col-span-1 font-mono text-xs text-[#C49B52] tabular-nums">
              {step.number}
            </div>
            <div className="md:col-span-3 font-display text-xl font-medium text-[#EDE3CC]">
              {step.title}
            </div>
            <div className="md:col-span-3 font-mono text-xs text-[#5FA790]">
              {step.transport}
            </div>
            <div className="md:col-span-5 text-sm text-[#B2A896] leading-relaxed">
              {step.body}
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const ProgressLedgerSection: React.FC<{onNavigate?: (path: string) => void}> = ({onNavigate}) => (
  <section id="status" className="border-b border-[#2E2938] py-16 sm:py-24">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#EDE3CC]">
            Where we are
          </h2>
          <p className="text-base text-[#B2A896] leading-relaxed">
            Public progress ledger updated from the repository status record. Last updated{' '}
            <span className="font-mono text-[#EDE3CC]">{PROJECT_STATUS.updated}</span>.
          </p>
        </div>
        {onNavigate && (
          <a
            href="/status"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/status');
            }}
            className="text-sm text-[#C49B52] hover:text-[#EDE3CC] underline underline-offset-4 whitespace-nowrap"
          >
            View full status ledger
          </a>
        )}
      </div>

      <dl className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#2E2938] divide-y lg:divide-y-0 lg:divide-x divide-[#2E2938]">
        <div className="py-7 pr-6 space-y-1.5">
          <dt className="text-xs text-[#B2A896]">Real devices scanned</dt>
          <dd className="font-mono text-3xl sm:text-4xl font-medium text-[#EDE3CC] tabular-nums">
            {PROJECT_STATUS.devices_scanned} / {PROJECT_STATUS.devices_target}
          </dd>
          <p className="text-xs text-[#B2A896]">Linux USB, read-only</p>
        </div>
        <div className="py-7 lg:px-6 space-y-1.5">
          <dt className="text-xs text-[#B2A896]">Phones flashed</dt>
          <dd className="font-mono text-3xl sm:text-4xl font-medium text-[#C49B52] tabular-nums">
            {PROJECT_STATUS.flashes}
          </dd>
          <p className="text-xs text-[#B2A896]">Writes disabled in Nightly</p>
        </div>
        <div className="py-7 pr-6 lg:px-6 space-y-1.5">
          <dt className="text-xs text-[#B2A896]">Recipes signed</dt>
          <dd className="font-mono text-3xl sm:text-4xl font-medium text-[#EDE3CC] tabular-nums">
            {PROJECT_STATUS.recipes_signed}
          </dd>
          <p className="text-xs text-[#B2A896]">{PROJECT_STATUS.recipes_draft} unsigned drafts</p>
        </div>
        <div className="py-7 lg:pl-6 space-y-1.5">
          <dt className="text-xs text-[#B2A896]">Signing keys provisioned</dt>
          <dd className="font-mono text-3xl sm:text-4xl font-medium text-[#EDE3CC] tabular-nums">
            {PROJECT_STATUS.keys_provisioned}
          </dd>
          <p className="text-xs text-[#B2A896]">Offline key ceremony pending</p>
        </div>
      </dl>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-[#B2A896]">
        <div className="space-y-2">
          <p className="text-[#EDE3CC] font-medium">Recorded real-device scans</p>
          <ul className="space-y-1.5">
            {PROJECT_STATUS.scanned_hardware.map((item) => (
              <li key={item.device} className="font-mono text-xs text-[#EDE3CC]">
                {item.device} — <span className="text-[#B2A896]">{item.android}, {item.host}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2">
          <p className="text-[#EDE3CC] font-medium">CanIFlash offline device list</p>
          <p className="text-xs leading-relaxed">
            {PROJECT_STATUS.scout_devices} device entries bundled under CC BY-SA 3.0 inside the zero-permission Android Scout companion app.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export const PhonesSection: React.FC = () => (
  <section id="phones" className="border-b border-[#2E2938] py-16 sm:py-24 bg-[#17141D]">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
      {/* Five verdicts */}
      <div className="space-y-8">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#EDE3CC]">
            Phones and honest verdicts
          </h2>
          <p className="text-base text-[#B2A896] leading-relaxed">
            Every scan produces one of five outcomes. An honest refusal is more useful than an unsafe guess.
          </p>
        </div>

        <div className="divide-y divide-[#2E2938] border-y border-[#2E2938]">
          {FIVE_VERDICTS.map((v) => (
            <div key={v.name} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
              <div
                className={`md:col-span-3 font-medium text-sm ${
                  v.tone === 'verdigris'
                    ? 'text-[#5FA790]'
                    : v.tone === 'brass'
                      ? 'text-[#C49B52]'
                      : v.tone === 'oxblood'
                        ? 'text-[#B0414F]'
                        : 'text-[#EDE3CC]'
                }`}
              >
                {v.name}
              </div>
              <div className="md:col-span-6 text-sm text-[#EDE3CC]/90">{v.meaning}</div>
              <div className="md:col-span-3 text-xs text-[#B2A896] md:text-right">{v.nextStep}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Brand unlockability survey */}
      <div className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-display text-2xl font-medium text-[#EDE3CC]">
              Bootloader unlock reality by brand
            </h3>
            <p className="text-sm text-[#B2A896]">
              Market survey as of November 2026. Every official unlock erases user data.
            </p>
          </div>
          <a
            href="https://droid-developers.com/bootloader-unlock-brands-2026/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-[#C49B52] hover:text-[#EDE3CC] underline underline-offset-4 whitespace-nowrap"
          >
            <span>Source: Droid-Developers survey</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto border border-[#2E2938] bg-[#100E14]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#2E2938] text-xs text-[#B2A896]">
                <th className="px-5 py-3.5 font-medium">Brand</th>
                <th className="px-5 py-3.5 font-medium">Official unlock</th>
                <th className="px-5 py-3.5 font-medium">Watch out for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E2938]">
              {BRAND_SURVEY.map((row) => (
                <tr key={row.brand}>
                  <td className="px-5 py-3.5 text-[#EDE3CC] whitespace-nowrap">{row.brand}</td>
                  <td
                    className={`px-5 py-3.5 font-medium whitespace-nowrap ${
                      row.tone === 'verdigris'
                        ? 'text-[#5FA790]'
                        : row.tone === 'brass'
                          ? 'text-[#C49B52]'
                          : 'text-[#B0414F]'
                    }`}
                  >
                    {row.unlock}
                  </td>
                  <td className="px-5 py-3.5 text-[#B2A896]">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Draft recipes from devices.json */}
      <div className="space-y-5">
        <div className="space-y-1">
          <h3 className="font-display text-2xl font-medium text-[#EDE3CC]">
            Draft recipe records
          </h3>
          <p className="text-sm text-[#B2A896]">{DEVICE_DRAFTS.note}</p>
        </div>

        <div className="overflow-x-auto border border-[#2E2938] bg-[#100E14]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#2E2938] text-xs text-[#B2A896]">
                <th className="px-5 py-3.5 font-medium">Codename</th>
                <th className="px-5 py-3.5 font-medium">Device family</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
                <th className="px-5 py-3.5 font-medium">Install</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E2938]">
              {DEVICE_DRAFTS.drafts.map((d) => (
                <tr key={d.codename}>
                  <td className="px-5 py-3 font-mono text-xs text-[#EDE3CC]">{d.codename}</td>
                  <td className="px-5 py-3 text-[#EDE3CC]/90">{d.family}</td>
                  <td className="px-5 py-3 text-xs text-[#C49B52]">{d.status}</td>
                  <td className="px-5 py-3 text-xs text-[#B2A896]">{d.install}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
);

export const SafetySection: React.FC = () => (
  <section id="safety" className="border-b border-[#2E2938] py-16 sm:py-24">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-7 space-y-6">
        <div className="space-y-3">
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#EDE3CC]">
            Six safety promises
          </h2>
          <p className="text-base text-[#B2A896] leading-relaxed">
            These rules lower risk. They cannot remove it, and RomPilot never promises zero failures.
          </p>
        </div>
        <ol className="divide-y divide-[#2E2938] border-y border-[#2E2938]">
          {SAFETY_PROMISES.map((promise, idx) => (
            <li key={promise} className="py-4 flex items-baseline gap-4 text-sm text-[#EDE3CC]/95 leading-relaxed">
              <span className="font-mono text-xs text-[#5FA790] tabular-nums shrink-0">
                0{idx + 1}
              </span>
              <span>{promise}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="lg:col-span-5 space-y-5 lg:pt-2">
        <h3 className="font-display text-2xl font-medium text-[#EDE3CC]">
          What RomPilot will never do
        </h3>
        <ul className="space-y-3 text-sm text-[#B2A896] border border-[#2E2938] bg-[#17141D] p-6">
          {NEVER_LIST.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span aria-hidden="true" className="text-[#B0414F] font-mono shrink-0">
                ×
              </span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export const OpenSourceSection: React.FC = () => (
  <section id="open-source" className="border-b border-[#2E2938] py-16 sm:py-24 bg-[#17141D]">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#EDE3CC]">
            Open source under GNU GPL-3.0
          </h2>
          <p className="text-base text-[#B2A896] leading-relaxed">
            RomPilot is developed in the open. Automated tests run offline against simulated devices—never on real phones—so you can contribute code, documentation, or translations without spare hardware.
          </p>
          <div className="pt-2 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a href={GITHUB_ISSUES_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#C49B52] hover:text-[#EDE3CC] underline underline-offset-4">
              <span>Good first issues</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a href={GITHUB_DISCUSSIONS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#C49B52] hover:text-[#EDE3CC] underline underline-offset-4">
              <span>Discussions</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a href={GITHUB_PUBLISHERS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#C49B52] hover:text-[#EDE3CC] underline underline-offset-4">
              <span>ROM publisher programme</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a href={GITHUB_SECURITY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#EDE3CC] hover:text-[#C49B52] underline underline-offset-4">
              <span>Security reporting</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a href={GITHUB_CONTRIBUTING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#EDE3CC] hover:text-[#C49B52] underline underline-offset-4">
              <span>Contributing guide</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-[#EDE3CC]">Contributors</h3>
            <div className="divide-y divide-[#2E2938] border-y border-[#2E2938]">
              {CONTRIBUTORS.map((person) => (
                <a
                  key={person.handle}
                  href={person.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 hover:text-[#C49B52] transition-colors group"
                >
                  <div>
                    <p className="font-display text-lg font-medium text-[#EDE3CC] group-hover:text-[#C49B52]">
                      {person.name}
                    </p>
                    <p className="text-xs text-[#B2A896]">
                      {person.role} / <span className="font-mono">{person.handle}</span>
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#B2A896] group-hover:text-[#C49B52]" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-medium text-[#EDE3CC]">Follow the creator</h3>
            <div className="flex flex-wrap gap-4">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-[#2E2938] bg-[#100E14] text-sm text-[#EDE3CC] hover:border-[#C49B52] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#5FA790]" aria-hidden="true">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
                <span>Telegram {TELEGRAM_HANDLE}</span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-[#2E2938] bg-[#100E14] text-sm text-[#EDE3CC] hover:border-[#C49B52] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#C49B52]" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>Instagram {INSTAGRAM_HANDLE}</span>
              </a>
            </div>
            <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-[#B2A896] hover:text-[#EDE3CC] underline underline-offset-4">
              {GITHUB_REPO_URL}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="space-y-3">
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#EDE3CC]">
            Frequently asked questions
          </h2>
        </div>

        <div className="divide-y divide-[#2E2938] border-y border-[#2E2938]">
          {FAQ_LIST.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer text-[#EDE3CC] hover:text-[#C49B52] transition-colors"
                >
                  <span className="text-base font-medium">{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 shrink-0 text-[#C49B52]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0 text-[#B2A896]" />
                  )}
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm sm:text-base text-[#B2A896] leading-relaxed max-w-3xl">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
