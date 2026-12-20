import React, {useState} from 'react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {ShieldCheck, CheckCircle2} from 'lucide-react';
import {
  SAFETY_PRINCIPLES,
  TRUST_LEVELS,
  RELEASE_TRUST_RULES,
} from '../data/rompilotData';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

export const SafetyArchitecture: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedGate, setSelectedGate] = useState<string>('All');
  const gates = [
    'All',
    'Identity Gate',
    'Integrity Gate',
    'Preflight Gate',
    'Recovery Gate',
    'Policy Guard',
  ];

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
              kicker="Safety Architecture · S1–S12 Invariants"
              title="Safety isn't a feature. It's never negotiable."
              subtitle="Twelve strict invariants enforced in code and simulator tests—stopping immediately whenever certainty disappears."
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

            {/* Technical Gate Architecture Visual with sequential verification */}
            <div className="rounded-xl border border-[#252A32] bg-[#08090B] p-5 space-y-3">
              <p className="text-xs font-medium text-[#F4F5F7]">Fail-Closed Execution Sequence</p>
              <div className="space-y-2 font-mono text-xs">
                {[
                  {step: '01 Identity Gate', rule: 'Refuse ambiguous SKU / codename'},
                  {step: '02 Integrity Gate', rule: 'Verify registry signature + SHA-256'},
                  {step: '03 Recovery Gate', rule: 'Require verified stock restore path'},
                  {step: '04 Consent + Journal', rule: 'Physical confirmation + disk log'},
                ].map((node, i) => (
                  <motion.div
                    key={node.step}
                    initial={prefersReducedMotion ? undefined : {opacity: 0, x: -10}}
                    whileInView={prefersReducedMotion ? undefined : {opacity: 1, x: 0}}
                    viewport={{once: true, amount: 0.4}}
                    transition={{duration: 0.35, delay: i * 0.09, ease: [0.16, 1, 0.3, 1]}}
                    className="flex items-center justify-between gap-3 py-2 border-b last:border-b-0 border-[#252A32]/70"
                  >
                    <span className="inline-flex items-center gap-2 text-[#B8F36A]">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{node.step}</span>
                    </span>
                    <span className="text-[#9298A3] text-right">{node.rule}</span>
                  </motion.div>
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
                {visiblePrinciples.length} invariants
              </span>
            </Reveal>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedGate}
                initial={prefersReducedMotion ? undefined : {opacity: 0, y: 8}}
                animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
                exit={prefersReducedMotion ? undefined : {opacity: 0, y: -6}}
                transition={{duration: 0.22}}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {visiblePrinciples.map((principle, idx) => (
                  <motion.div
                    key={principle.number}
                    initial={prefersReducedMotion ? undefined : {opacity: 0, y: 12}}
                    whileInView={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
                    viewport={{once: true, amount: 0.15}}
                    transition={{duration: 0.35, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1]}}
                    className="rounded-xl border border-[#252A32] bg-[#08090B] hover:bg-[#101216] hover:border-[#3A414D] transition-colors p-5 flex flex-col justify-between gap-4"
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
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Trust Levels for Files (ADR 0011) */}
            <Reveal delay={0.08} className="rounded-2xl border border-[#252A32] bg-[#08090B] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs text-[#B8F36A]">
                  Trust Levels for Files (Drop &amp; Check · ADR 0011)
                </p>
                <span className="font-mono text-[11px] text-[#9298A3]">
                  Never executes bundled scripts
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TRUST_LEVELS.map((tier) => (
                  <div
                    key={tier.level}
                    className="rounded-xl border border-[#252A32] bg-[#101216] p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          tier.tone === 'verified'
                            ? 'text-[#B8F36A]'
                            : tier.tone === 'source'
                              ? 'text-sky-300'
                              : tier.tone === 'warn'
                                ? 'text-amber-300'
                                : 'text-rose-300'
                        }`}
                      >
                        {tier.level} · {tier.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#F4F5F7]/85">
                        {tier.installPolicy}
                      </span>
                    </div>
                    <p className="text-xs text-[#9298A3] leading-relaxed">{tier.meaning}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Release & Trust Rules (R1–R6) */}
            <Reveal delay={0.1} className="rounded-2xl border border-[#252A32] bg-[#08090B] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs text-[#B8F36A]">
                  Release &amp; Trust Rules (R1–R6)
                </p>
                <span className="font-mono text-[11px] text-[#9298A3]">
                  Enforced before any public claim
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {RELEASE_TRUST_RULES.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-2.5 rounded-lg border border-[#252A32] bg-[#101216] px-3.5 py-2.5"
                  >
                    <span className="font-mono text-[#B8F36A] shrink-0">{item.id}</span>
                    <span className="text-[#9298A3] leading-relaxed">{item.rule}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
