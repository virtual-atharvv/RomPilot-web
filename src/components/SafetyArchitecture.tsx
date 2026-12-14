import React, {useState} from 'react';
import {ShieldCheck} from 'lucide-react';
import {SAFETY_PRINCIPLES} from '../data/rompilotData';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

export const SafetyArchitecture: React.FC = () => {
  const [selectedGate, setSelectedGate] = useState<string>('All');
  const gates = ['All', 'Identity Gate', 'Integrity Gate', 'Preflight Gate', 'Recovery Gate'];

  const visiblePrinciples =
    selectedGate === 'All'
      ? SAFETY_PRINCIPLES
      : SAFETY_PRINCIPLES.filter((p) => p.gate === selectedGate);

  return (
    <section id="safety" className="py-20 sm:py-28 border-t border-[#252A32] bg-[#101216]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Summary & Core Axiom */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-24 space-y-7">
            <SectionHeader
              kicker="Safety Architecture"
              title="Safety isn't a feature. It's the foundation."
              subtitle="RomPilot is designed to stop when certainty disappears."
            />

            {/* Highlighted Philosophy Statement */}
            <div className="rounded-2xl border border-[#B8F36A]/35 bg-[#101216] p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#B8F36A]">
                <ShieldCheck className="w-4 h-4" />
                <span>Core Engineering Principle</span>
              </div>
              <p className="font-display text-lg sm:text-xl font-semibold text-[#F4F5F7] leading-snug">
                &ldquo;An honest &lsquo;not supported&rsquo; is better than an unsafe &lsquo;yes&rsquo;.&rdquo;
              </p>
              <p className="text-xs sm:text-sm text-[#9298A3] leading-relaxed">
                RomPilot never attempts to bypass FRP, carrier locks, or screen locks, and enforces
                manual physical confirmation on the handset for unlocking or data erasure.
              </p>
            </div>

            {/* Technical Gate Architecture Visual */}
            <div className="rounded-xl border border-[#252A32] bg-[#08090B] p-5 space-y-3">
              <p className="text-xs font-medium text-[#F4F5F7]">Fail-Closed Execution Sequence</p>
              <div className="space-y-2 font-mono text-xs">
                {[
                  {step: '01 Identity Gate', rule: 'Refuse ambiguous SKU / codename'},
                  {step: '02 Integrity Gate', rule: 'Verify registry signature + SHA-256'},
                  {step: '03 Recovery Gate', rule: 'Require verified stock restore path'},
                  {step: '04 Consent + Journal', rule: 'Physical confirmation + disk log'},
                ].map((node, i) => (
                  <div
                    key={node.step}
                    className="flex items-center justify-between gap-3 py-2 border-b last:border-b-0 border-[#252A32]/70"
                  >
                    <span className="text-[#B8F36A]">{node.step}</span>
                    <span className="text-[#9298A3] text-right">{node.rule}</span>
                    <span className="sr-only">Step {i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Filterable 10 Principles Grid */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal delay={0.05} className="flex flex-wrap items-center gap-1.5">
              {gates.map((gate) => {
                const active = selectedGate === gate;
                return (
                  <button
                    key={gate}
                    type="button"
                    onClick={() => setSelectedGate(gate)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#15181D] text-[#B8F36A] border-[#B8F36A]/50'
                        : 'bg-[#08090B] text-[#9298A3] border-[#252A32] hover:text-[#F4F5F7]'
                    }`}
                  >
                    {gate}
                  </button>
                );
              })}
              <span className="ml-auto font-mono text-[11px] text-[#9298A3] tabular-nums">
                {visiblePrinciples.length} principles
              </span>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {visiblePrinciples.map((principle, idx) => (
                <Reveal
                  key={principle.number}
                  delay={idx * 0.03}
                  className="rounded-xl border border-[#252A32] bg-[#08090B] hover:bg-[#101216] transition-colors p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#B8F36A] tabular-nums">
                        {principle.number}
                      </span>
                      <span className="font-mono text-[11px] text-[#9298A3]">
                        {principle.gate}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#F4F5F7] leading-snug">
                      {principle.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9298A3] leading-relaxed">
                      {principle.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
