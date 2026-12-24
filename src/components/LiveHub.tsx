import React, {useMemo, useRef, useState} from 'react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {
  Download,
  RefreshCw,
  Star,
  GitFork,
  CircleDot,
  GitCommit,
  ArrowUpRight,
  Upload,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Search,
  Terminal,
  ShieldCheck,
  Smartphone,
  Laptop,
  FileArchive,
} from 'lucide-react';
import statusJson from '../data/status.json';
import unsignedDraftsJson from '../data/unsigned-drafts.json';
import {GITHUB_RELEASE_URL, GITHUB_REPO_URL} from '../data/rompilotData';
import {
  formatBytes,
  formatRelativeDate,
  type GitHubLiveState,
  type LiveAsset,
} from '../hooks/useGitHubLive';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

type VerifyTab = 'linux' | 'macos' | 'windows' | 'gh';

const VERIFY_SNIPPETS: Record<VerifyTab, {label: string; command: string; note: string}> = {
  linux: {
    label: 'Linux',
    command: 'sha256sum -c SHA256SUMS --ignore-missing',
    note: 'Place the downloaded AppImage / .deb next to SHA256SUMS from the nightly release page.',
  },
  macos: {
    label: 'macOS',
    command: 'shasum -a 256 -c SHA256SUMS',
    note: 'Nightly macOS builds are currently unsigned. Gatekeeper may show a warning until notarisation secrets are configured.',
  },
  windows: {
    label: 'Windows (PowerShell)',
    command: 'Get-FileHash .\\RomPilot*.exe -Algorithm SHA256',
    note: 'Compare the printed hash with SHA256SUMS. SmartScreen may warn on unsigned nightly installers.',
  },
  gh: {
    label: 'GitHub Attestation',
    command: 'gh attestation verify <downloaded-file> --repo virtual-atharvv/RomPilot',
    note: 'Checks build provenance when GitHub CLI (gh) is installed and an attestation bundle is attached.',
  },
};

function detectClientOS(): 'linux' | 'macos' | 'windows' | 'android' {
  if (typeof navigator === 'undefined') return 'linux';
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('android')) return 'android';
  if (ua.includes('win')) return 'windows';
  if (ua.includes('mac')) return 'macos';
  return 'linux';
}

function osLabel(os: LiveAsset['os']): string {
  switch (os) {
    case 'linux':
      return 'Linux';
    case 'macos':
      return 'macOS';
    case 'windows':
      return 'Windows';
    case 'android':
      return 'Android APK';
    case 'checksum':
      return 'Checksums';
    default:
      return 'Asset';
  }
}

function detectArtifactHint(filename: string): string {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.apk')) return 'Android package (APK) — e.g. CanIFlash Scout';
  if (lower.endsWith('.appimage') || lower.endsWith('.deb') || lower.endsWith('.rpm')) {
    return 'Linux desktop installer';
  }
  if (lower.endsWith('.dmg')) return 'macOS disk image installer';
  if (lower.endsWith('.exe') || lower.endsWith('.msi')) return 'Windows desktop installer';
  if (lower.endsWith('.zip')) return 'Archive / potential OTA or ROM zip (metadata not executed)';
  if (lower.endsWith('.img')) return 'Raw partition image (e.g. boot / recovery / init_boot)';
  return 'Local file inspected by SHA-256 digest only';
}

interface LiveHubProps {
  live: GitHubLiveState;
  onRefresh: () => void;
}

export const LiveHub: React.FC<LiveHubProps> = ({live, onRefresh}) => {
  const prefersReducedMotion = useReducedMotion();
  const [clientOS] = useState(() => detectClientOS());
  const [osFilter, setOsFilter] = useState<'all' | 'linux' | 'macos' | 'windows' | 'android' | 'checksum'>('all');
  const [verifyTab, setVerifyTab] = useState<VerifyTab>(
    clientOS === 'macos' ? 'macos' : clientOS === 'windows' ? 'windows' : 'linux',
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Client-side SHA-256 local file verifier state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [hashing, setHashing] = useState(false);
  const [hashError, setHashError] = useState<string | null>(null);
  const [hashedFile, setHashedFile] = useState<{
    name: string;
    size: number;
    sha256: string;
    hint: string;
  } | null>(null);
  const [expectedHash, setExpectedHash] = useState('');

  // Device explorer state
  const [deviceQuery, setDeviceQuery] = useState('');
  const [deviceFilter, setDeviceFilter] = useState<'all' | 'scanned' | 'draft'>('all');

  const copyText = (key: string, value: string) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const handleHashFile = async (file: File) => {
    setHashError(null);
    setHashedFile(null);
    if (!window.crypto?.subtle) {
      setHashError('Web Crypto API is unavailable in this browser context.');
      return;
    }
    setHashing(true);
    try {
      const buffer = await file.arrayBuffer();
      const digest = await window.crypto.subtle.digest('SHA-256', buffer);
      const hex = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      setHashedFile({
        name: file.name,
        size: file.size,
        sha256: hex,
        hint: detectArtifactHint(file.name),
      });
    } catch {
      setHashError('Could not read file locally. Try a smaller file or verify from your terminal.');
    } finally {
      setHashing(false);
    }
  };

  const normalizedExpected = expectedHash.trim().toLowerCase().split(/\s+/)[0] || '';
  const hashComparison =
    hashedFile && normalizedExpected
      ? normalizedExpected === hashedFile.sha256
        ? 'match'
        : 'mismatch'
      : null;

  const filteredAssets = useMemo(() => {
    if (osFilter === 'all') return live.assets;
    return live.assets.filter((a) => a.os === osFilter);
  }, [live.assets, osFilter]);

  const combinedDevices = useMemo(() => {
    const scanned = (statusJson.scanned_hardware || []).map((d) => ({
      id: d.device,
      title: d.device,
      subtitle: `${d.android} · ${d.host}`,
      kind: 'scanned' as const,
      statusLabel: 'Scanned Read-Only (Linux)',
      detail: 'Real device read-only USB scan completed.',
    }));
    const drafts = (unsignedDraftsJson.drafts || []).map((d) => ({
      id: d.codename,
      title: d.models && d.models.length > 0 ? `${d.models[0]} (${d.codename})` : d.codename,
      subtitle: `${d.family} · ${d.unlock_method}`,
      kind: 'draft' as const,
      statusLabel: 'Unsigned Draft Recipe',
      detail: `${d.source_file} — ${d.tested_units} tested units`,
    }));

    const q = deviceQuery.trim().toLowerCase();
    return [...scanned, ...drafts].filter((item) => {
      if (deviceFilter !== 'all' && item.kind !== deviceFilter) return false;
      if (!q) return true;
      return `${item.title} ${item.subtitle} ${item.detail} ${item.statusLabel}`
        .toLowerCase()
        .includes(q);
    });
  }, [deviceQuery, deviceFilter]);

  return (
    <section
      id="live-hub"
      className="py-20 sm:py-28 border-t border-[#252A32] bg-[#0B0D10]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header + Live Sync Status */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              kicker="Live Hub · Dynamic Releases & Local Verifier"
              title="Live from GitHub. Verified on your device."
              subtitle="Pulls real repository metrics, nightly release assets, and recent commits straight from GitHub, with a zero-upload SHA-256 verifier running locally in your browser."
            />

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[#252A32] bg-[#101216] font-mono text-[11px] text-[#9298A3]">
                <span className="relative flex h-2 w-2">
                  {live.status === 'live' || live.status === 'cached' ? (
                    <>
                      <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#B8F36A] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B8F36A]" />
                    </>
                  ) : (
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
                  )}
                </span>
                <span>
                  {live.status === 'loading'
                    ? 'Syncing GitHub…'
                    : live.status === 'live'
                      ? 'Live GitHub data'
                      : live.status === 'cached'
                        ? 'Cached GitHub data'
                        : 'Offline fallback'}
                </span>
              </span>

              <button
                type="button"
                onClick={onRefresh}
                disabled={live.status === 'loading'}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#B8F36A]/50 text-xs font-medium text-[#F4F5F7] transition-colors cursor-pointer disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 text-[#B8F36A] ${live.status === 'loading' ? 'animate-spin' : ''}`}
                />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Live Metrics Strip */}
        <Reveal delay={0.04}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-[#252A32] bg-[#101216] p-5 space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#9298A3]">
                <Star className="w-3.5 h-3.5 text-[#B8F36A]" />
                <span>GitHub Stars</span>
              </div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#F4F5F7] tabular-nums">
                {live.stars !== null ? live.stars.toLocaleString() : '—'}
              </p>
              <p className="font-mono text-[11px] text-[#6D7480]">
                {live.pushedAt ? `Updated ${formatRelativeDate(live.pushedAt)}` : 'virtual-atharvv/RomPilot'}
              </p>
            </div>

            <div className="rounded-xl border border-[#252A32] bg-[#101216] p-5 space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#9298A3]">
                <GitFork className="w-3.5 h-3.5 text-[#B8F36A]" />
                <span>Forks &amp; Issues</span>
              </div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#F4F5F7] tabular-nums">
                {live.forks !== null ? live.forks : '—'}
                <span className="text-sm font-mono font-normal text-[#9298A3] ml-2">
                  forks · {live.openIssues !== null ? live.openIssues : '—'} open
                </span>
              </p>
              <p className="font-mono text-[11px] text-[#6D7480]">GNU GPL-3.0 repository</p>
            </div>

            <div className="rounded-xl border border-[#252A32] bg-[#101216] p-5 space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#9298A3]">
                <Smartphone className="w-3.5 h-3.5 text-[#B8F36A]" />
                <span>Real Devices Scanned</span>
              </div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#F4F5F7] tabular-nums">
                {statusJson.devices_scanned}/{statusJson.devices_target}
              </p>
              <p className="font-mono text-[11px] text-[#6D7480]">
                {statusJson.flashes} phones flashed · writes off
              </p>
            </div>

            <div className="rounded-xl border border-[#252A32] bg-[#101216] p-5 space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#9298A3]">
                <CircleDot className="w-3.5 h-3.5 text-[#B8F36A]" />
                <span>Registry State</span>
              </div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#F4F5F7] tabular-nums">
                {unsignedDraftsJson.drafts.length}
                <span className="text-sm font-mono font-normal text-[#9298A3] ml-2">
                  drafts · {statusJson.recipes_signed} signed
                </span>
              </p>
              <p className="font-mono text-[11px] text-[#6D7480]">
                {statusJson.scout_devices} CanIFlash devices
              </p>
            </div>
          </div>

          {live.errorNote && (
            <p className="mt-3 font-mono text-[11px] text-amber-300">{live.errorNote}</p>
          )}
        </Reveal>

        {/* Two-Column Dynamic Workspace: Nightly Downloads + Recent Commits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Nightly Downloads with OS filter */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-[#252A32] bg-[#101216] overflow-hidden flex flex-col">
              <div className="px-5 sm:px-6 py-4 border-b border-[#252A32] bg-[#15181D]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-[#B8F36A]">
                    Nightly Pre-Release · Unsigned · Writes Disabled
                  </p>
                  <p className="text-xs text-[#9298A3] mt-0.5">
                    Detected OS: <span className="text-[#F4F5F7] font-mono">{clientOS}</span>
                    {live.releasePublishedAt && (
                      <span className="ml-2">
                        · Published {formatRelativeDate(live.releasePublishedAt)}
                      </span>
                    )}
                  </p>
                </div>

                <a
                  href={live.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#B8F36A] hover:underline shrink-0"
                >
                  <span>All assets</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Filter Chips */}
              <div className="px-5 sm:px-6 py-3 border-b border-[#252A32]/70 flex flex-wrap items-center gap-1.5 bg-[#08090B]/40">
                {(['all', 'linux', 'macos', 'windows', 'android', 'checksum'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setOsFilter(tab)}
                    className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] transition-colors cursor-pointer ${
                      osFilter === tab
                        ? 'bg-[#B8F36A] text-[#08090B] font-semibold'
                        : 'bg-[#101216] border border-[#252A32] text-[#9298A3] hover:text-[#F4F5F7]'
                    }`}
                  >
                    {tab === 'all' ? 'All' : osLabel(tab)}
                  </button>
                ))}
              </div>

              <div className="divide-y divide-[#252A32]/70 flex-1">
                {filteredAssets.length > 0 ? (
                  filteredAssets.map((asset) => {
                    const recommended = asset.os === clientOS;
                    return (
                      <a
                        key={`${asset.name}-${asset.downloadUrl}`}
                        href={asset.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-[#15181D] transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-lg border border-[#252A32] bg-[#08090B] flex items-center justify-center text-[#B8F36A] shrink-0">
                            {asset.os === 'android' ? (
                              <Smartphone className="w-4 h-4" />
                            ) : asset.os === 'checksum' ? (
                              <ShieldCheck className="w-4 h-4" />
                            ) : (
                              <Laptop className="w-4 h-4" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs text-[#F4F5F7] group-hover:text-[#B8F36A] transition-colors truncate">
                                {asset.name}
                              </span>
                              {recommended && (
                                <span className="px-1.5 py-0.5 rounded bg-[#B8F36A]/15 border border-[#B8F36A]/35 font-mono text-[10px] text-[#B8F36A]">
                                  Your OS
                                </span>
                              )}
                            </div>
                            <p className="font-mono text-[11px] text-[#9298A3]">
                              {osLabel(asset.os)} · {formatBytes(asset.sizeBytes)}
                              {asset.downloadCount !== null
                                ? ` · ${asset.downloadCount} downloads`
                                : ''}
                            </p>
                          </div>
                        </div>

                        <Download className="w-4 h-4 text-[#9298A3] group-hover:text-[#B8F36A] shrink-0 transition-transform group-hover:translate-y-0.5" />
                      </a>
                    );
                  })
                ) : (
                  <div className="p-8 text-center text-xs text-[#9298A3]">
                    No assets matched this filter.{' '}
                    <a
                      href={GITHUB_RELEASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B8F36A] underline"
                    >
                      Open the nightly release on GitHub
                    </a>
                    .
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Live Commit Feed */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-[#252A32] bg-[#101216] overflow-hidden flex flex-col">
              <div className="px-5 sm:px-6 py-4 border-b border-[#252A32] bg-[#15181D]/60 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <GitCommit className="w-4 h-4 text-[#B8F36A]" />
                  <p className="font-mono text-xs text-[#F4F5F7]">Recent Repository Activity</p>
                </div>
                <a
                  href={`${GITHUB_REPO_URL}/commits`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] text-[#9298A3] hover:text-[#B8F36A] inline-flex items-center gap-1"
                >
                  <span>History</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              <div className="divide-y divide-[#252A32]/70 flex-1">
                {live.recentCommits.length > 0 ? (
                  live.recentCommits.map((commit) => (
                    <a
                      key={commit.sha}
                      href={commit.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-5 py-3.5 hover:bg-[#15181D] transition-colors group"
                    >
                      <p className="text-xs text-[#F4F5F7] group-hover:text-[#B8F36A] transition-colors line-clamp-2 leading-snug">
                        {commit.message}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between gap-2 font-mono text-[11px] text-[#6D7480]">
                        <span>
                          {commit.sha} · {commit.author}
                        </span>
                        <span>{formatRelativeDate(commit.date)}</span>
                      </div>
                    </a>
                  ))
                ) : (
                  <div className="p-6 space-y-3 text-xs text-[#9298A3]">
                    <p>
                      Live commit history loads straight from the public GitHub API when reachable.
                    </p>
                    <a
                      href={`${GITHUB_REPO_URL}/commits`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#B8F36A] hover:underline font-mono"
                    >
                      <span>View commits on GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>

              {live.contributors.length > 0 && (
                <div className="px-5 py-3.5 border-t border-[#252A32] bg-[#08090B]/60 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-[#9298A3]">Live avatars</span>
                  <div className="flex items-center -space-x-2">
                    {live.contributors.slice(0, 6).map((c) => (
                      <a
                        key={c.login}
                        href={c.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`${c.login}${c.contributions ? ` (${c.contributions} commits)` : ''}`}
                        className="w-7 h-7 rounded-full border-2 border-[#101216] bg-[#15181D] overflow-hidden hover:z-10 hover:scale-110 transition-transform"
                      >
                        {c.avatarUrl ? (
                          <img
                            src={c.avatarUrl}
                            alt={c.login}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <span className="w-full h-full flex items-center justify-center font-mono text-[10px] text-[#F4F5F7]">
                            {c.login[0]?.toUpperCase()}
                          </span>
                        )}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Interactive Local SHA-256 Verifier + Terminal Commands */}
        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-[#252A32] bg-[#101216] overflow-hidden">
            <div className="px-5 sm:px-7 py-4 border-b border-[#252A32] bg-[#15181D]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-[#B8F36A]">
                  Browser SHA-256 Verifier · 100% Local (Zero Upload)
                </p>
                <p className="text-xs text-[#9298A3] mt-0.5">
                  Drop any downloaded installer, APK, or ROM zip to calculate its real SHA-256 digest via Web Crypto.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9298A3]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B8F36A]" />
                <span>Files never leave your device</span>
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#252A32]">
              {/* Drag & Drop Hash Tool */}
              <div className="lg:col-span-7 p-6 space-y-4">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) void handleHashFile(file);
                  }}
                  className={`rounded-xl border-2 border-dashed p-6 text-center transition-colors cursor-pointer ${
                    dragging
                      ? 'border-[#B8F36A] bg-[#B8F36A]/[0.08]'
                      : 'border-[#252A32] hover:border-[#B8F36A]/50 bg-[#08090B]/70'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void handleHashFile(file);
                    }}
                  />
                  <div className="w-10 h-10 rounded-xl border border-[#252A32] bg-[#101216] text-[#B8F36A] mx-auto flex items-center justify-center mb-3">
                    {hashing ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                  </div>
                  <p className="text-sm font-medium text-[#F4F5F7]">
                    {hashing ? 'Computing SHA-256 locally…' : 'Drop a file here, or click to select'}
                  </p>
                  <p className="font-mono text-[11px] text-[#6D7480] mt-1">
                    Works offline on .AppImage, .deb, .dmg, .exe, .apk, .zip, or .img
                  </p>
                </div>

                {hashError && <p className="font-mono text-xs text-rose-300">{hashError}</p>}

                <AnimatePresence mode="wait">
                  {hashedFile && (
                    <motion.div
                      key={hashedFile.sha256}
                      initial={prefersReducedMotion ? undefined : {opacity: 0, y: 6}}
                      animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
                      exit={prefersReducedMotion ? undefined : {opacity: 0, y: -4}}
                      className="rounded-xl border border-[#252A32] bg-[#08090B] p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <FileArchive className="w-4 h-4 text-[#B8F36A] mt-0.5 shrink-0" />
                          <div className="min-w-0">
                            <p className="font-mono text-xs text-[#F4F5F7] truncate">
                              {hashedFile.name}
                            </p>
                            <p className="text-[11px] text-[#9298A3]">
                              {formatBytes(hashedFile.size)} · {hashedFile.hint}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText('local-sha', hashedFile.sha256)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#252A32] bg-[#101216] font-mono text-[11px] text-[#9298A3] hover:text-[#B8F36A] cursor-pointer shrink-0"
                        >
                          {copiedKey === 'local-sha' ? (
                            <>
                              <Check className="w-3 h-3 text-[#B8F36A]" />
                              <span className="text-[#B8F36A]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="rounded-lg border border-[#252A32] bg-[#101216] px-3 py-2 font-mono text-[11px] text-[#B8F36A] break-all">
                        {hashedFile.sha256}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-2">
                  <label
                    htmlFor="expected-sha256"
                    className="block font-mono text-[11px] text-[#9298A3]"
                  >
                    Compare with expected SHA-256 (paste from SHA256SUMS)
                  </label>
                  <input
                    id="expected-sha256"
                    type="text"
                    value={expectedHash}
                    onChange={(e) => setExpectedHash(e.target.value)}
                    placeholder="e.g. paste a 64-character hex digest or full SHA256SUMS line"
                    className="w-full rounded-lg border border-[#252A32] bg-[#08090B] px-3.5 py-2.5 font-mono text-xs text-[#F4F5F7] placeholder:text-[#6D7480] focus:border-[#B8F36A]"
                  />
                  {hashComparison === 'match' && (
                    <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#B8F36A]">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Exact SHA-256 match.</span>
                    </p>
                  )}
                  {hashComparison === 'mismatch' && (
                    <p className="inline-flex items-center gap-1.5 font-mono text-xs text-rose-300">
                      <XCircle className="w-4 h-4" />
                      <span>Mismatch — do not install this file until re-downloaded and verified.</span>
                    </p>
                  )}
                </div>
              </div>

              {/* CLI Verify Tabs */}
              <div className="lg:col-span-5 p-6 space-y-4 bg-[#08090B]/40">
                <div className="flex items-center gap-2 font-mono text-xs text-[#F4F5F7]">
                  <Terminal className="w-4 h-4 text-[#B8F36A]" />
                  <span>Command-Line Verification</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(['linux', 'macos', 'windows', 'gh'] as VerifyTab[]).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setVerifyTab(tab)}
                      className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] transition-colors cursor-pointer ${
                        verifyTab === tab
                          ? 'bg-[#15181D] text-[#B8F36A] border border-[#B8F36A]/40'
                          : 'bg-[#101216] border border-[#252A32] text-[#9298A3] hover:text-[#F4F5F7]'
                      }`}
                    >
                      {VERIFY_SNIPPETS[tab].label}
                    </button>
                  ))}
                </div>

                <div className="rounded-xl border border-[#252A32] bg-[#08090B] overflow-hidden">
                  <div className="px-3.5 py-2 border-b border-[#252A32] bg-[#101216] flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#9298A3]">
                      {VERIFY_SNIPPETS[verifyTab].label}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(`cmd-${verifyTab}`, VERIFY_SNIPPETS[verifyTab].command)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[#9298A3] hover:text-[#B8F36A] cursor-pointer"
                    >
                      {copiedKey === `cmd-${verifyTab}` ? (
                        <>
                          <Check className="w-3 h-3 text-[#B8F36A]" />
                          <span className="text-[#B8F36A]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-4 font-mono text-xs text-[#F4F5F7] overflow-x-auto">
                    <code>{VERIFY_SNIPPETS[verifyTab].command}</code>
                  </pre>
                </div>

                <p className="text-xs text-[#9298A3] leading-relaxed">
                  {VERIFY_SNIPPETS[verifyTab].note}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive Searchable Device & Draft Explorer */}
        <Reveal delay={0.12}>
          <div className="rounded-2xl border border-[#252A32] bg-[#101216] overflow-hidden">
            <div className="px-5 sm:px-7 py-4 border-b border-[#252A32] bg-[#15181D]/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#B8F36A]">
                  Interactive Hardware &amp; Draft Explorer
                </p>
                <p className="text-xs text-[#9298A3] mt-0.5">
                  Search the 2 real Linux-scanned devices and {unsignedDraftsJson.drafts.length} unsigned experimental recipe drafts.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#6D7480] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={deviceQuery}
                    onChange={(e) => setDeviceQuery(e.target.value)}
                    placeholder="Filter codename or model…"
                    className="pl-8 pr-3 py-1.5 rounded-lg border border-[#252A32] bg-[#08090B] font-mono text-xs text-[#F4F5F7] placeholder:text-[#6D7480] focus:border-[#B8F36A] w-52"
                  />
                </div>
                {(['all', 'scanned', 'draft'] as const).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => setDeviceFilter(kind)}
                    className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] transition-colors cursor-pointer ${
                      deviceFilter === kind
                        ? 'bg-[#B8F36A] text-[#08090B] font-semibold'
                        : 'bg-[#08090B] border border-[#252A32] text-[#9298A3] hover:text-[#F4F5F7]'
                    }`}
                  >
                    {kind === 'all'
                      ? 'All'
                      : kind === 'scanned'
                        ? `Scanned (${statusJson.scanned_hardware.length})`
                        : `Drafts (${unsignedDraftsJson.drafts.length})`}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 sm:p-6">
              {combinedDevices.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#252A32] bg-[#08090B] hover:border-[#B8F36A]/40 transition-colors p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <span
                      className={`inline-block font-mono text-[10px] px-2 py-0.5 rounded border ${
                        item.kind === 'scanned'
                          ? 'text-[#B8F36A] border-[#B8F36A]/35 bg-[#B8F36A]/10'
                          : 'text-amber-300 border-amber-400/35 bg-amber-400/10'
                      }`}
                    >
                      {item.statusLabel}
                    </span>
                    <h3 className="font-display text-sm font-semibold text-[#F4F5F7]">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[11px] text-[#9298A3]">{item.subtitle}</p>
                  </div>
                  <p className="text-[11px] text-[#6D7480] leading-snug pt-2 border-t border-[#252A32]/70">
                    {item.detail}
                  </p>
                </div>
              ))}
              {combinedDevices.length === 0 && (
                <p className="col-span-full text-center font-mono text-xs text-[#9298A3] py-6">
                  No matching device records.
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
