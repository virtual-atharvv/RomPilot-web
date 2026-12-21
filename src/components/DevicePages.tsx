import React, {useState} from 'react';
import {ExternalLink, FileJson2, ShieldAlert, Smartphone} from 'lucide-react';
import devicesJson from '../data/devices.json';
import unsignedDraftsJson from '../data/unsigned-drafts.json';
import {
  UNSIGNED_DRAFT_BADGE,
  UNSIGNED_DRAFT_BANNER,
  WRITES_DISABLED_LABEL,
  deviceBadgeLabel,
  deviceStatusLabel,
  isUntrustedDraft,
} from '../lib/deviceStatus';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

interface SignedDeviceSummary {
  codename: string;
  models: string[];
  skus: string[];
  family: string;
  unlock_method: string;
  unlock_policy: {kind: string; reason?: string | null};
  experimental: boolean;
  hardware_attested: boolean;
  tested_units: number;
  rom_count: number;
  has_stock_restore: boolean;
  bundle_key_id: string;
  bundle_issued_at: string;
  bundle_version: number;
  trust_tier: string;
  page_file: string;
}

interface VariantConstraints {
  blocked_carriers?: string[];
  blocked_project_ids?: string[];
  allowed_regions?: string[];
}

interface UnsignedDraft {
  codename: string;
  models: string[];
  skus: string[];
  family: string;
  unlock_method: string;
  unlock_policy: {kind: string; reason?: string | null};
  variant_constraints: VariantConstraints;
  experimental: boolean;
  hardware_attested: boolean;
  tested_units: number;
  rom_count: number;
  has_stock_restore: boolean;
  retrieved_dates: string[];
  source_urls: string[];
  recorded_notes: string;
  source_file: string;
}

interface DevicePageDetail {
  schema_version: string;
  bundle_key_id: string;
  bundle_issued_at: string;
  bundle_version: number;
  bundle_expires_at?: string;
  trust_tier: string;
  recipe: {
    codename: string;
    models: string[];
    skus: string[];
    family: string;
    unlock_method: string;
    unlock_policy: {kind: string; reason?: string | null};
    variant_constraints?: VariantConstraints;
    hardware_attestation: {
      experimental: boolean;
      hardware_attested: boolean;
      tested_units: number;
      notes?: string;
    };
    roms: Array<{project: string; version: string}>;
    stock_restore?: unknown;
  };
}

const signedDevices = devicesJson as SignedDeviceSummary[];
const unsignedDrafts = (unsignedDraftsJson as {drafts: UnsignedDraft[]}).drafts;

const extractUrls = (text: string): string[] => {
  const urls = new Set<string>();
  for (const match of text.matchAll(/https?:\/\/[^\s)\]]+/g)) {
    const cleaned = match[0].replace(/[.,;:]+$/, '');
    if (cleaned) urls.add(cleaned);
  }
  return [...urls];
};

const extractDates = (text: string): string[] => {
  const dates = new Set<string>();
  for (const match of text.matchAll(/\b20\d{2}-\d{2}-\d{2}\b/g)) {
    dates.add(match[0]);
  }
  return [...dates].sort();
};

const ConstraintList: React.FC<{label: string; values?: string[]}> = ({label, values}) => (
  <div>
    <dt className="text-[#9298A3]">{label}</dt>
    <dd className="font-mono text-[#F4F5F7]">
      {values && values.length > 0 ? values.join(', ') : 'none'}
    </dd>
  </div>
);

const SourceList: React.FC<{urls: string[]; dates: string[]}> = ({urls, dates}) => (
  <div className="space-y-1.5 text-xs">
    <p className="font-mono text-[#9298A3]">
      Retrieved: <span className="text-[#F4F5F7]">{dates.length > 0 ? dates.join(', ') : 'unknown'}</span>
    </p>
    <ul className="space-y-1">
      {urls.map((url) => (
        <li key={url} className="break-all">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-start gap-1 text-[#B8F36A] hover:underline"
          >
            <ExternalLink className="w-3 h-3 mt-0.5 shrink-0" />
            <span>{url}</span>
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export const DevicePages: React.FC = () => {
  const [expandedSigned, setExpandedSigned] = useState<string | null>(null);
  const [details, setDetails] = useState<Record<string, DevicePageDetail>>({});
  const [detailErrors, setDetailErrors] = useState<Record<string, string>>({});

  const toggleSignedDevice = async (device: SignedDeviceSummary) => {
    if (expandedSigned === device.codename) {
      setExpandedSigned(null);
      return;
    }
    setExpandedSigned(device.codename);
    if (details[device.codename] || detailErrors[device.codename]) return;

    try {
      const response = await fetch(`/devices/${device.page_file}`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const payload = (await response.json()) as DevicePageDetail;
      setDetails((prev) => ({...prev, [device.codename]: payload}));
    } catch (error) {
      setDetailErrors((prev) => ({
        ...prev,
        [device.codename]: error instanceof Error ? error.message : String(error),
      }));
    }
  };

  return (
    <section id="devices" className="py-20 sm:py-28 border-t border-[#252A32] bg-[#101216]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="Device Pages · Static devices.json Contract"
            title="Truth badges come from the registry, not marketing copy."
            subtitle="Device cards consume the static Phase B devices.json export after Owner O1 signs a production bundle. Until then, the site previews unsigned drafts with an unambiguous Experimental / Unsigned Draft badge."
          />
        </Reveal>

        <Reveal
          delay={0.04}
          className="mt-8 rounded-2xl border border-amber-400/35 bg-amber-400/[0.06] p-5 sm:p-6 space-y-3"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/40 bg-amber-400/[0.08] px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-200">
              <ShieldAlert className="w-3.5 h-3.5" />
              {WRITES_DISABLED_LABEL}
            </span>
            <span className="font-mono text-[11px] text-[#F4F5F7]">0 real phones flashed</span>
            <span className="font-mono text-[11px] text-[#9298A3]">
              {signedDevices.length} signed production recipes · {unsignedDrafts.length} unsigned drafts ·
              production pinned keys empty (&amp;[])
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#F4F5F7]/90 leading-relaxed">
            <span className="font-mono text-amber-200">{UNSIGNED_DRAFT_BANNER}</span> — unsigned
            draft previews are informational only, require Owner O1 offline key ceremony before
            signing, and never render as Supported.
          </p>
          <p className="text-xs text-[#9298A3] leading-relaxed">
            Bootloader unlock, factory reset, and stock restore erase all user data. Planned Vault
            backup covers media and shared files only (<code className="font-mono">/sdcard/DCIM</code>,{' '}
            <code className="font-mono">Pictures</code>, <code className="font-mono">Documents</code>,{' '}
            <code className="font-mono">Download</code>) — not apps, settings, accounts, or keystore
            secrets/2FA.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px] text-[#9298A3]">
            <p>
              Signed export entries loaded: <span className="text-[#F4F5F7]">{signedDevices.length}</span>
            </p>
            <p>
              Unsigned draft previews: <span className="text-[#F4F5F7]">{unsignedDrafts.length}</span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05} className="mt-8">
          <div className="rounded-2xl border border-[#252A32] bg-[#08090B] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileJson2 className="w-4 h-4 text-[#B8F36A]" />
                <h3 className="font-display text-lg font-semibold text-[#F4F5F7]">
                  Phase B Signed `devices.json`
                </h3>
              </div>
              <span className="font-mono text-[11px] text-[#9298A3]">
                generated only by rompilot-signer export-pages
              </span>
            </div>

            {signedDevices.length === 0 ? (
              <p className="rounded-xl border border-[#252A32] bg-[#101216] p-4 text-sm text-[#9298A3] leading-relaxed">
                No production-trusted <code className="font-mono text-[#F4F5F7]">devices.json</code>{' '}
                exists yet. Production pinned key tables are empty (<code className="font-mono text-[#F4F5F7]">&amp;[]</code>);
                after the Owner O1 offline key ceremony, run{' '}
                <code className="font-mono text-[#F4F5F7]">rompilot-signer export-pages</code> and{' '}
                <code className="font-mono text-[#F4F5F7]">node scripts/sync-devices-export.mjs &lt;out-dir&gt;</code>.
                Device cards will then show experimental, hardware_attested, tested_units,
                unlock_policy.kind, variant constraints, and source citations verbatim.
              </p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {signedDevices.map((device) => {
                  const open = expandedSigned === device.codename;
                  const detail = details[device.codename];
                  const detailError = detailErrors[device.codename];
                  const badge = deviceBadgeLabel(device);
                  const status = deviceStatusLabel(device);

                  return (
                    <article
                      key={device.codename}
                      className="rounded-xl border border-[#252A32] bg-[#101216] p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="font-mono text-sm text-[#F4F5F7]">{device.codename}</p>
                          <p className="text-xs text-[#9298A3]">{device.models.join(' · ')}</p>
                        </div>
                        <span className="rounded-md border border-amber-400/40 bg-amber-400/[0.08] px-2 py-0.5 font-mono text-[10px] text-amber-200">
                          {badge}
                        </span>
                      </div>

                      <dl className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <dt className="text-[#9298A3]">Status</dt>
                          <dd className="text-[#F4F5F7]">{status}</dd>
                        </div>
                        <div>
                          <dt className="text-[#9298A3]">unlock_policy.kind</dt>
                          <dd className="font-mono text-[#F4F5F7]">{device.unlock_policy.kind}</dd>
                        </div>
                        <div>
                          <dt className="text-[#9298A3]">experimental</dt>
                          <dd className="font-mono text-[#F4F5F7]">{String(device.experimental)}</dd>
                        </div>
                        <div>
                          <dt className="text-[#9298A3]">hardware_attested</dt>
                          <dd className="font-mono text-[#F4F5F7]">{String(device.hardware_attested)}</dd>
                        </div>
                        <div>
                          <dt className="text-[#9298A3]">tested_units</dt>
                          <dd className="font-mono text-[#F4F5F7]">{device.tested_units}</dd>
                        </div>
                        <div>
                          <dt className="text-[#9298A3]">ROMs / stock restore</dt>
                          <dd className="font-mono text-[#F4F5F7]">
                            {device.rom_count} / {String(device.has_stock_restore)}
                          </dd>
                        </div>
                      </dl>

                      <button
                        type="button"
                        onClick={() => void toggleSignedDevice(device)}
                        className="text-xs font-medium text-[#B8F36A] hover:underline cursor-pointer"
                      >
                        {open ? 'Hide source detail' : 'Inspect variant constraints & source detail'}
                      </button>

                      {open && (
                        <div className="rounded-lg border border-[#252A32] bg-[#08090B] p-3 space-y-2 text-xs">
                          {detailError && (
                            <p className="text-rose-300">Failed to load device detail: {detailError}</p>
                          )}
                          {!detail && !detailError && (
                            <p className="text-[#9298A3]">Loading static device detail…</p>
                          )}
                          {detail && (
                            <>
                              <p className="font-mono text-[11px] text-[#9298A3]">
                                Bundle v{detail.bundle_version} · {detail.bundle_key_id} ·{' '}
                                {detail.bundle_issued_at} · trust_tier={detail.trust_tier}
                              </p>
                              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                                <ConstraintList
                                  label="blocked_carriers"
                                  values={detail.recipe.variant_constraints?.blocked_carriers}
                                />
                                <ConstraintList
                                  label="blocked_project_ids"
                                  values={detail.recipe.variant_constraints?.blocked_project_ids}
                                />
                                <ConstraintList
                                  label="allowed_regions"
                                  values={detail.recipe.variant_constraints?.allowed_regions}
                                />
                              </dl>
                              <p className="text-[#9298A3]">
                                Unlock policy: <span className="font-mono text-[#F4F5F7]">{detail.recipe.unlock_policy.kind}</span>
                                {detail.recipe.unlock_policy.reason ? ` — ${detail.recipe.unlock_policy.reason}` : ''}
                              </p>
                              {detail.recipe.hardware_attestation.notes && (
                                <p className="text-[#9298A3] leading-relaxed">
                                  {detail.recipe.hardware_attestation.notes}
                                </p>
                              )}
                              <SourceList
                                urls={extractUrls(
                                  `${detail.recipe.hardware_attestation.notes || ''} ${detail.recipe.unlock_policy.reason || ''}`,
                                )}
                                dates={extractDates(
                                  `${detail.recipe.hardware_attestation.notes || ''} ${detail.bundle_issued_at}`,
                                )}
                              />
                            </>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.06} className="mt-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-[#B8F36A]">
                Unsigned Draft Preview · registry/recipes
              </p>
              <h3 className="font-display text-xl font-semibold text-[#F4F5F7] mt-1">
                {unsignedDrafts.length} unsigned drafts · 0 signed production recipes
              </h3>
            </div>
            <p className="font-mono text-[11px] text-[#9298A3]">
              Not hand-edited marketing copy · generated from registry/recipes
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
            {unsignedDrafts.map((draft) => {
              const badge = deviceBadgeLabel(draft);
              const status = deviceStatusLabel(draft);
              const untrusted = isUntrustedDraft(draft);

              return (
                <article
                  key={draft.codename}
                  className="rounded-2xl border border-[#252A32] bg-[#08090B] p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/30 bg-amber-400/[0.08] text-amber-200">
                        <Smartphone className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="font-mono text-sm font-semibold text-[#F4F5F7]">
                          {draft.codename}
                        </p>
                        <p className="text-xs text-[#9298A3]">{draft.models.join(' · ')}</p>
                      </div>
                    </div>
                    <span
                      className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-semibold ${
                        untrusted
                          ? 'border-amber-400/40 bg-amber-400/[0.08] text-amber-200'
                          : 'border-[#B8F36A]/40 bg-[#B8F36A]/[0.08] text-[#B8F36A]'
                      }`}
                    >
                      {badge}
                    </span>
                  </div>

                  <div className="rounded-lg border border-amber-400/25 bg-amber-400/[0.04] px-3 py-2 font-mono text-[11px] text-amber-200">
                    {status} · experimental: {String(draft.experimental)} · hardware_attested:{' '}
                    {String(draft.hardware_attested)} · tested_units: {draft.tested_units}
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div>
                      <dt className="text-[#9298A3]">Family / unlock method</dt>
                      <dd className="font-mono text-[#F4F5F7]">
                        {draft.family} · {draft.unlock_method}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#9298A3]">unlock_policy.kind</dt>
                      <dd className="font-mono text-[#F4F5F7]">{draft.unlock_policy.kind}</dd>
                    </div>
                    <div>
                      <dt className="text-[#9298A3]">ROMs / stock restore</dt>
                      <dd className="font-mono text-[#F4F5F7]">
                        {draft.rom_count} / {String(draft.has_stock_restore)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#9298A3]">Source file</dt>
                      <dd className="font-mono text-[#F4F5F7]">{draft.source_file}</dd>
                    </div>
                    <ConstraintList
                      label="blocked_carriers"
                      values={draft.variant_constraints.blocked_carriers}
                    />
                    <ConstraintList
                      label="blocked_project_ids"
                      values={draft.variant_constraints.blocked_project_ids}
                    />
                    <ConstraintList
                      label="allowed_regions"
                      values={draft.variant_constraints.allowed_regions}
                    />
                  </dl>

                  <details className="rounded-lg border border-[#252A32] bg-[#101216] p-3">
                    <summary className="cursor-pointer text-xs font-medium text-[#B8F36A]">
                      Primary sources &amp; retrieval dates
                    </summary>
                    <div className="mt-3 space-y-3">
                      <SourceList urls={draft.source_urls} dates={draft.retrieved_dates} />
                      <p className="text-xs text-[#9298A3] leading-relaxed">
                        {draft.recorded_notes}
                      </p>
                    </div>
                  </details>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
