import React, {useEffect} from 'react';
import {X, ArrowUpRight, Wifi, Usb, ShieldCheck, Tag} from 'lucide-react';
import {GITHUB_REPO_URL, GITHUB_RELEASE_URL} from '../data/rompilotData';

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
              Project Brief · v1.0 GA (SOFTWARE + SIM) · GNU GPL-3.0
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
            RomPilot is an open-source (<strong className="text-[#F4F5F7]">GNU GPL-3.0</strong>)
            desktop application built with <strong className="text-[#F4F5F7]">Rust</strong> (8 core
            crates) and <strong className="text-[#F4F5F7]">Tauri 2 + React</strong> (bilingual{' '}
            <strong className="text-[#F4F5F7]">English + हिन्दी</strong>) for Windows, Linux, and
            macOS. Software &amp; simulator milestones{' '}
            <strong className="text-[#F4F5F7]">v0.0–v1.0 GA</strong> are complete, while{' '}
            <strong className="text-[#F4F5F7]">production_ga_ready</strong> stays{' '}
            <code className="font-mono text-amber-300">false</code> until physical hardware beta
            installs (0/100), external human audit, and release signing secrets complete.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#252A32] bg-[#08090B] p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#F4F5F7]">
                <Wifi className="w-4 h-4 text-[#B8F36A]" />
                <span>v0.1 Scout · v0.8 Armor · v0.9 EN/हिन्दी Beta</span>
              </div>
              <p className="text-xs text-[#9298A3]">
                Read-only WIFI:T:ADB QR pairing, STRIDE threat model &amp; OFF-by-default redacted
                diagnostics, plus 100/100 simulated multi-family beta runs &amp; P0 playbook.
              </p>
            </div>
            <div className="rounded-xl border border-[#252A32] bg-[#08090B] p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#F4F5F7]">
                <Usb className="w-4 h-4 text-[#B8F36A]" />
                <span>v1.0 GA · Frozen Schema 1.0.0 &amp; Updater</span>
              </div>
              <p className="text-xs text-[#9298A3]">
                Frozen recipe.schema.json (1.0.0), domain-separated Ed25519 + SHA-256 anti-rollback
                updater (crates/vault/src/updater.rs), and fail-closed zero-brick GA gate.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#252A32] bg-[#08090B] p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-[#F4F5F7]">
              <ShieldCheck className="w-4 h-4 text-[#B8F36A]" />
              <span>Workspace &amp; Safety Boundaries (S1–S12 · ADR 0001–0008)</span>
            </div>
            <ul className="space-y-1.5 text-xs text-[#9298A3]">
              <li>
                • Crates: transport, probe (diagnostics + beta/GA ledger), registry (Ed25519),
                verdict, vault (SHA-256 + updater), planner, executor, sim.
              </li>
              <li>
                • Vault media/file backups explicitly state that app data is not fully backed up.
              </li>
              <li>
                • Pending for live GA tag: 100 physical beta installs with 0 bricks, external human
                review, and APPLE_* / WINDOWS_* / release signing secrets.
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
              href={GITHUB_RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#F4F5F7] border border-[#252A32] bg-[#08090B] hover:bg-[#15181D] hover:border-[#B8F36A]/50 rounded-lg"
            >
              <Tag className="w-3.5 h-3.5 text-[#B8F36A]" />
              <span>Nightly Release</span>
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
      </div>
    </div>
  );
};
