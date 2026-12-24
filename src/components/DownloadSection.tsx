import React, {useEffect, useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {RELEASE_STATE} from '../data/siteData';

type DetectedOs = 'linux' | 'macos' | 'windows' | 'android' | null;

function detectOs(): DetectedOs {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('android')) return 'android';
  if (ua.includes('mac os') || ua.includes('macintosh')) return 'macos';
  if (ua.includes('win')) return 'windows';
  if (ua.includes('linux')) return 'linux';
  return null;
}

interface DownloadSectionProps {
  onNavigate: (path: string) => void;
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({onNavigate}) => {
  const [detected, setDetected] = useState<DetectedOs>(null);

  useEffect(() => {
    setDetected(detectOs());
  }, []);

  const primaryAsset =
    RELEASE_STATE.assets.find((a) => a.id === detected) ?? RELEASE_STATE.assets[0];

  return (
    <section id="download" className="border-b border-[#2E2938] py-16 sm:py-24 bg-[#17141D]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#EDE3CC]">
              Download the preview
            </h2>
            <p className="text-base text-[#B2A896] leading-relaxed max-w-xl">
              {RELEASE_STATE.statusSummary} Check your OS warning notes and verify the SHA-256 checksum before opening any installer.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right space-y-1 text-xs text-[#B2A896]">
            <p className="text-[#C49B52] font-medium">Channel: {RELEASE_STATE.channelLabel}</p>
            <p className="font-mono tabular-nums">
              Tag: {RELEASE_STATE.tag} / Published: {RELEASE_STATE.publishedDate}
            </p>
          </div>
        </div>

        {/* Recommended match based on detected OS */}
        <div className="border border-[#C49B52]/50 bg-[#100E14] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-xs text-[#5FA790]">
              {detected ? `Suggested for your system (${primaryAsset.os})` : 'Desktop preview installer'}
            </p>
            <h3 className="font-display text-2xl font-medium text-[#EDE3CC]">
              {primaryAsset.label}
            </h3>
            <p className="text-sm text-[#B2A896]">{primaryAsset.formats}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={primaryAsset.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#C49B52] text-[#100E14] hover:bg-[#d2ac67] transition-colors whitespace-nowrap"
            >
              <span>Open GitHub download</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="/verify"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/verify');
              }}
              className="text-sm text-[#EDE3CC] underline underline-offset-4 hover:text-[#C49B52]"
            >
              Verify checksum
            </a>
          </div>
        </div>

        {/* All platform rows as clean hairline list */}
        <div className="divide-y divide-[#2E2938] border-y border-[#2E2938]">
          {RELEASE_STATE.assets.map((asset) => {
            const isMatch = detected === asset.id;
            return (
              <div
                key={asset.id}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-3 space-y-0.5">
                  <p className="text-base font-medium text-[#EDE3CC]">
                    {asset.os}
                    {isMatch && (
                      <span className="ml-2 text-xs text-[#5FA790] font-normal">detected</span>
                    )}
                  </p>
                  <p className="text-xs text-[#B2A896]">{asset.label}</p>
                </div>
                <div className="md:col-span-6 space-y-1">
                  <p className="font-mono text-xs text-[#EDE3CC]">{asset.formats}</p>
                  <p className="text-xs text-[#B2A896] leading-relaxed">{asset.notes}</p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <a
                    href={asset.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#C49B52] hover:text-[#EDE3CC] transition-colors whitespace-nowrap"
                  >
                    <span>Download on GitHub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-[#B2A896]">
          Checksums live in <code className="font-mono text-[#EDE3CC]">{RELEASE_STATE.checksumsFile}</code> attached to the same pre-release page on GitHub. Always compare against that file before opening an installer.
        </p>
      </div>
    </section>
  );
};
