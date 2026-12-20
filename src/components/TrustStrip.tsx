import React from 'react';
import {TRUST_ECOSYSTEM} from '../data/rompilotData';
import {Reveal} from './ui/MotionPrimitives';

export const TrustStrip: React.FC = () => {
  return (
    <section
      aria-label="Target platforms and technical stack"
      className="border-y border-[#252A32] bg-[#101216]/60 py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="shrink-0">
            <p className="text-sm font-medium text-[#F4F5F7]">
              Built with Rust, Tauri 2, and fail-closed verification.
            </p>
            <p className="text-xs text-[#9298A3] mt-1">
              11 Rust crates · CanIFlash Android Scout · Nightly builds keep writes disabled (real_flash_enabled: false)
            </p>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-wrap items-center gap-x-8 gap-y-4">
            {TRUST_ECOSYSTEM.map((item) => (
              <li key={item.name} className="flex flex-col">
                <span className="font-display text-sm font-semibold text-[#F4F5F7] tracking-tight">
                  {item.name}
                </span>
                <span className="font-mono text-[11px] text-[#9298A3]">{item.category}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};
