import React from 'react';
import {CompassMark} from './CompassMark';
import {
  GITHUB_REPO_URL,
  GITHUB_LICENSE_URL,
  GITHUB_SECURITY_URL,
  TELEGRAM_URL,
  TELEGRAM_HANDLE,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
} from '../data/siteData';

interface SiteFooterProps {
  onNavigate: (path: string) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({onNavigate}) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[#2E2938] bg-[#100E14]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex items-center gap-2.5 text-[#EDE3CC]"
            >
              <CompassMark className="w-6 h-6" />
              <span className="font-display text-base font-medium">RomPilot</span>
            </a>
            <p className="text-sm text-[#B2A896] max-w-sm leading-relaxed">
              Open-source read-only Android device intelligence and ROM verification. Built in Rust and Tauri 2 for Linux, macOS, and Windows.
            </p>
            <p className="text-xs text-[#B2a896] leading-relaxed">
              Privacy: the app has no silent telemetry, and this site loads no analytics or third-party scripts.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-[#EDE3CC]">Pages</p>
              <ul className="space-y-2 text-[#B2A896]">
                <li>
                  <a href="/download" onClick={(e) => handleLink(e, '/download')} className="hover:text-[#EDE3CC] underline-offset-4 hover:underline">
                    Download
                  </a>
                </li>
                <li>
                  <a href="/verify" onClick={(e) => handleLink(e, '/verify')} className="hover:text-[#EDE3CC] underline-offset-4 hover:underline">
                    Verify download
                  </a>
                </li>
                <li>
                  <a href="/status" onClick={(e) => handleLink(e, '/status')} className="hover:text-[#EDE3CC] underline-offset-4 hover:underline">
                    Progress ledger
                  </a>
                </li>
                <li>
                  <a href="/press" onClick={(e) => handleLink(e, '/press')} className="hover:text-[#EDE3CC] underline-offset-4 hover:underline">
                    Press kit
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-medium text-[#EDE3CC]">Project</p>
              <ul className="space-y-2 text-[#B2A896]">
                <li>
                  <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#EDE3CC] underline-offset-4 hover:underline">
                    GitHub repository
                  </a>
                </li>
                <li>
                  <a href={GITHUB_LICENSE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#EDE3CC] underline-offset-4 hover:underline">
                    GNU GPL-3.0 licence
                  </a>
                </li>
                <li>
                  <a href={GITHUB_SECURITY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#EDE3CC] underline-offset-4 hover:underline">
                    Report a vulnerability
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5 col-span-2 sm:col-span-1">
              <p className="text-xs font-medium text-[#EDE3CC]">Creator</p>
              <ul className="space-y-2 text-[#B2A896]">
                <li>
                  <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#EDE3CC] underline-offset-4 hover:underline">
                    Telegram ({TELEGRAM_HANDLE})
                  </a>
                </li>
                <li>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#EDE3CC] underline-offset-4 hover:underline">
                    Instagram ({INSTAGRAM_HANDLE})
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#2E2938] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#B2A896]">
          <p className="max-w-2xl leading-relaxed">
            Licensed under GNU GPL-3.0 (CanIFlash device list separately under CC BY-SA 3.0). Not affiliated with Google or any phone maker. Android is a trademark of Google LLC. Modifying phone software may void warranty and carries risk.
          </p>
          <p className="shrink-0">RomPilot by Atharv</p>
        </div>
      </div>
    </footer>
  );
};
