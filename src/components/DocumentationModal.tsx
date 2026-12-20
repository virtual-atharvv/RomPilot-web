import React, {useEffect} from 'react';
import {X, ArrowUpRight, Wifi, Usb, ShieldCheck, Tag} from 'lucide-react';
import {GITHUB_REPO_URL, GITHUB_RELEASES_URL, GITHUB_RELEASE_URL} from '../data/rompilotData';

interface DocumentationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DocumentationModal: React.FC<DocumentationModalProps> = ({isOpen, onClose}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="docs-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-[#08090B]/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-[#252A32] bg-[#101216] p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#252A32]">
          <div>
            <p className="font-mono text-xs text-[#B8F36A]">
              Project Brief · v0.0.1 PRE-ALPHA · READ-ONLY NIGHTLY · GNU GPL-3.0
            </p>
            <h2
              id="docs-modal-title"
              className="font-display text-2xl font-semibold text-[#F4F5F7] mt-1"
            >
              RomPilot Technical Overview
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close documentation modal"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#252A32] bg-[#08090B] text-[#9298A3] hover:text-[#F4F5F7] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-5 text-sm text-[#9298A3] leading-relaxed">
          <p>
            RomPilot is an early <strong className="text-[#F4F5F7]">v0.0.1 pre-alpha</strong>,
            open-source (<strong className="text-[#F4F5F7]">GNU GPL-3.0</strong>) desktop app
            built with <strong className="text-[#F4F5F7]">Rust</strong> (11 crates + standalone{' '}
            <code className="font-mono text-[#F4F5F7]">fuzz/</code>) and{' '}
            <strong className="text-[#F4F5F7]">Tauri 2 + React</strong> (trilingual{' '}
            <strong className="text-[#F4F5F7]">EN / हिन्दी / Español</strong>, 279 keys). Default
            and <code className="font-mono text-[#F4F5F7]">Nightly</code> builds keep writes
            strictly disabled (<strong className="text-amber-300">Writes Disabled (Nightly Safe)</strong>,{' '}
            <code className="font-mono text-amber-300">real_flash_enabled: false</code>).
            Only <strong className="text-[#F4F5F7]">2/10</strong> real devices have been scanned
            read-only on Linux (<code className="font-mono text-[#F4F5F7]">RMX5030</code>,{' '}
            <code className="font-mono text-[#F4F5F7]">SM-T225</code>), and{' '}
            <strong className="text-[#F4F5F7]">0 real phones flashed</strong>.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#252A32] bg-[#08090B] p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#F4F5F7]">
                <Wifi className="w-4 h-4 text-[#B8F36A]" />
                <span>v0.1 Scout · CanIFlash · Drop &amp; Check</span>
              </div>
              <p className="text-xs text-[#9298A3]">
                USB + Wi-Fi read-only scanning (ADR 0010), offline zero-permission CanIFlash app
                (809 devices, CC BY-SA 3.0), Drop &amp; Check (L0–L3, ADR 0011), and official HTTPS
                feeds (LineageOS, crDroid, /e/OS, Pixel links, Telegram Path A/B).
              </p>
            </div>
            <div className="rounded-xl border border-[#252A32] bg-[#08090B] p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#F4F5F7]">
                <Usb className="w-4 h-4 text-[#B8F36A]" />
                <span>v0.5–v1.0 · Isolated Write Path &amp; Updater</span>
              </div>
              <p className="text-xs text-[#9298A3]">
                Step 5 restore/install sits behind opt-in <code className="font-mono text-[#F4F5F7]">--features test-flash</code>.
                Custom active-flash-locked updater (ADR 0013), packaging generators (winget/Homebrew/Flatpak/AUR),
                and community attestations (ADR 0015) are built; pinned keys are empty (<code className="font-mono text-[#F4F5F7]">&amp;[]</code>).
                Bootloader unlock, factory reset, and stock restore erase all user data; planned Vault
                backup covers media and shared files only (<code className="font-mono text-[#F4F5F7]">/sdcard/DCIM</code>,{' '}
                <code className="font-mono text-[#F4F5F7]">Pictures</code>,{' '}
                <code className="font-mono text-[#F4F5F7]">Documents</code>,{' '}
                <code className="font-mono text-[#F4F5F7]">Download</code>) — not apps, settings, accounts,
                or keystore secrets/2FA.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#252A32] bg-[#08090B] p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-[#F4F5F7]">
              <ShieldCheck className="w-4 h-4 text-[#B8F36A]" />
              <span>Workspace &amp; Safety Boundaries (S1–S12 · R1–R6 · ADR 0010–0015)</span>
            </div>
            <ul className="space-y-1.5 text-xs text-[#9298A3]">
              <li>
                • 11 crates: transport, probe, registry, vault, inspect, sources, signer (isolated
                offline CLI), verdict, planner, executor, and sim (excluded from release builds).
              </li>
              <li>
                • Registry: 8 unsigned experimental recipe drafts, 5 brand unlock-policy records, 0
                signed/attested recipes. Media/file backups explicitly omit full app data.
              </li>
              <li>
                • Open gates: V1–V18 (hardware scans, Wi-Fi pairing, 5/5 restores, 20/20 installs,
                external review) and O1–O10 (offline key ceremony, ruleset, signing secrets).
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-[#252A32] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-medium text-[#F4F5F7] border border-[#252A32] bg-[#08090B] hover:bg-[#15181D] rounded-lg cursor-pointer"
          >
            Close
          </button>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#F4F5F7] border border-[#252A32] bg-[#08090B] hover:bg-[#15181D] hover:border-[#B8F36A]/50 rounded-lg"
            >
              <Tag className="w-3.5 h-3.5 text-[#B8F36A]" />
              <span>All Releases</span>
            </a>
            <a
              href={GITHUB_RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#F4F5F7] border border-[#252A32] bg-[#08090B] hover:bg-[#15181D] hover:border-[#B8F36A]/50 rounded-lg"
            >
              <span>Nightly Pre-release</span>
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#08090B] bg-[#B8F36A] hover:bg-[#c8f789] rounded-lg"
            >
              <span>View Repository on GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
        <p className="text-[11px] font-mono text-[#9298A3]">
          Verify downloads with SHA256SUMS and GitHub SLSA build provenance (gh attestation verify).
          Default/Nightly builds: Writes Disabled (Nightly Safe); 0 real phones flashed.
        </p>
      </div>
    </div>
  );
};
