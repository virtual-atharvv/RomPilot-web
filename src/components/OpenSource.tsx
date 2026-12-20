import React, {useState} from 'react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {
  ArrowUpRight,
  Tag,
  Terminal,
  ShieldAlert,
  FileCode2,
  GitPullRequest,
  Copy,
  Check,
  AlertTriangle,
} from 'lucide-react';
import {
  CONTRIBUTION_AREAS,
  CONTRIBUTING_GROUND_RULES,
  CONTRIBUTING_TESTING_MATRIX,
  CONTRIBUTING_SAFETY_EVIDENCE,
  CONTRIBUTING_REPORT_TYPES,
  CONTRIBUTING_SETUP_COMMANDS,
  CONTRIBUTING_VERIFY_COMMANDS,
  CONTRIBUTING_RECIPE_YAML,
  PROJECT_CONTRIBUTORS,
  GITHUB_REPO_URL,
  GITHUB_RELEASE_URL,
} from '../data/rompilotData';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

type GuideTab = 'workflow' | 'testing' | 'safety' | 'recipes';

const GUIDE_TABS: {id: GuideTab; label: string; icon: React.ReactNode}[] = [
  {id: 'workflow', label: 'Setup & Workflow', icon: <Terminal className="w-3.5 h-3.5" />},
  {id: 'testing', label: 'Ground Rules & Testing', icon: <GitPullRequest className="w-3.5 h-3.5" />},
  {id: 'safety', label: 'Safety-Critical PRs', icon: <ShieldAlert className="w-3.5 h-3.5" />},
  {id: 'recipes', label: 'Recipes & Reporting', icon: <FileCode2 className="w-3.5 h-3.5" />},
];

export const OpenSource: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<GuideTab>('workflow');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  return (
    <section id="contribute" className="py-20 sm:py-28 border-t border-[#252A32]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              kicker="Contribute · GNU GPL-3.0"
              title="A mistake here can brick someone's phone. Careful work is the most valuable kind."
              subtitle="Built openly under GNU GPL-3.0 (CanIFlash devices.tsv under CC BY-SA 3.0). Pick from 15 ready-to-file good-first-issues; automated tests run offline—never on real phones."
            />
            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              <a
                href={GITHUB_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#B8F36A]/50 rounded-lg transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
              >
                <Tag className="w-4 h-4 text-[#B8F36A]" />
                <span>Nightly Release</span>
                <ArrowUpRight className="w-4 h-4 text-[#9298A3]" />
              </a>
              <a
                href={`${GITHUB_REPO_URL}/blob/main/CONTRIBUTING.md`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#3A414D] rounded-lg transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
              >
                <span>CONTRIBUTING.md</span>
                <ArrowUpRight className="w-4 h-4 text-[#9298A3]" />
              </a>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#08090B] bg-[#B8F36A] hover:bg-[#c8f789] rounded-lg transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F5F7]"
              >
                <span>GitHub Repository</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Project Contributors Strip */}
        <Reveal delay={0.04} className="mt-12">
          <div className="rounded-2xl border border-[#252A32] bg-[#101216]/80 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <p className="font-mono text-xs text-[#B8F36A]">Project Contributors</p>
              <a
                href={`${GITHUB_REPO_URL}/graphs/contributors`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#9298A3] hover:text-[#F4F5F7] transition-colors"
              >
                <span>All GitHub contributors</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROJECT_CONTRIBUTORS.map((person) => (
                <a
                  key={person.handle}
                  href={person.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-[#252A32] bg-[#08090B] hover:bg-[#15181D] hover:border-[#B8F36A]/50 transition-colors p-4 sm:p-5 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg border border-[#252A32] bg-[#101216] flex items-center justify-center text-[#F4F5F7] group-hover:text-[#B8F36A] group-hover:border-[#B8F36A]/40 transition-colors shrink-0">
                      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[#B8F36A]">{person.role}</p>
                      <h3 className="font-display text-base font-semibold text-[#F4F5F7] truncate">
                        {person.name}
                      </h3>
                      <p className="font-mono text-xs text-[#9298A3] truncate">{person.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#9298A3] group-hover:text-[#B8F36A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Ways to Help Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CONTRIBUTION_AREAS.map((area, idx) => (
            <Reveal
              key={area.title}
              delay={idx * 0.04}
              className="rounded-xl border border-[#252A32] bg-[#101216] hover:bg-[#15181D] transition-colors p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <p className="font-mono text-[11px] text-[#B8F36A] truncate">{area.scope}</p>
                <h3 className="font-display text-lg font-semibold text-[#F4F5F7]">{area.title}</h3>
                <p className="text-xs sm:text-sm text-[#9298A3] leading-relaxed">
                  {area.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[#252A32]/70 space-y-1.5 font-mono text-[11px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#9298A3]">Good first step</span>
                  <span className="text-[#F4F5F7] text-right truncate max-w-[60%]">
                    {area.goodFirstStep}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#9298A3]">Needs spare phone</span>
                  <span
                    className={
                      area.sparePhone.startsWith('Yes')
                        ? 'text-amber-300'
                        : area.sparePhone === 'Any phone for scanning'
                          ? 'text-[#F4F5F7]'
                          : 'text-[#B8F36A]'
                    }
                  >
                    {area.sparePhone}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Interactive Contributing Guide Panel */}
        <Reveal delay={0.08} className="mt-10">
          <div className="rounded-2xl border border-[#252A32] bg-[#101216] overflow-hidden">
            {/* Header & Tabs */}
            <div className="px-5 sm:px-7 py-4 border-b border-[#252A32] bg-[#15181D]/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#B8F36A]">Contributor Guide</p>
                <p className="text-xs sm:text-sm text-[#9298A3] mt-0.5">
                  For anything larger than a small fix, open an issue first and branch from{' '}
                  <code className="font-mono text-[#F4F5F7]">upstream/dev</code>.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Contribution handbook sections"
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#08090B] border border-[#252A32]"
              >
                {GUIDE_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#15181D] text-[#B8F36A] border border-[#252A32]'
                          : 'text-[#9298A3] hover:text-[#F4F5F7] border border-transparent'
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Tab Body */}
            <div className="p-6 sm:p-8 bg-[#08090B]/55">
              <AnimatePresence mode="wait">
                {activeTab === 'workflow' && (
                  <motion.div
                    key="workflow"
                    initial={prefersReducedMotion ? undefined : {opacity: 0, y: 6}}
                    animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
                    exit={prefersReducedMotion ? undefined : {opacity: 0, y: -4}}
                    transition={{duration: 0.2}}
                    className="space-y-6"
                  >
                    {/* Branch & Commit conventions */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-xl border border-[#252A32] bg-[#101216] p-4 space-y-2">
                        <p className="font-mono text-xs text-[#B8F36A]">Branch Naming</p>
                        <div className="flex flex-wrap gap-2 font-mono text-xs text-[#F4F5F7]">
                          <span className="px-2.5 py-1 rounded bg-[#08090B] border border-[#252A32]">
                            feat/&lt;area&gt;-&lt;topic&gt;
                          </span>
                          <span className="px-2.5 py-1 rounded bg-[#08090B] border border-[#252A32]">
                            fix/&lt;area&gt;-&lt;topic&gt;
                          </span>
                          <span className="px-2.5 py-1 rounded bg-[#08090B] border border-[#252A32]">
                            docs/&lt;topic&gt;
                          </span>
                          <span className="px-2.5 py-1 rounded bg-[#08090B] border border-[#252A32]">
                            recipe/&lt;brand&gt;-&lt;codename&gt;
                          </span>
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#252A32] bg-[#101216] p-4 space-y-2">
                        <p className="font-mono text-xs text-[#B8F36A]">
                          Conventional Commits · type(scope): summary
                        </p>
                        <p className="text-xs text-[#9298A3] leading-relaxed">
                          Scopes:{' '}
                          <span className="font-mono text-[#F4F5F7]">
                            transport, probe, registry, vault, inspect, sources, signer, verdict, planner, executor, sim, scout, ui, ci
                          </span>
                          . Example:{' '}
                          <span className="font-mono text-[#B8F36A]">
                            feat(verdict): refuse when fastboot and Android codenames differ
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Setup & Verify Command Blocks */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="rounded-xl border border-[#252A32] bg-[#08090B] overflow-hidden">
                        <div className="px-4 py-2.5 border-b border-[#252A32] flex items-center justify-between gap-2 bg-[#101216]">
                          <span className="font-mono text-[11px] text-[#9298A3]">
                            Debian / Kali Setup &amp; Fork
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy('setup', CONTRIBUTING_SETUP_COMMANDS)}
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9298A3] hover:text-[#B8F36A] cursor-pointer"
                          >
                            {copiedId === 'setup' ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#B8F36A]" />
                                <span className="text-[#B8F36A]">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="p-4 text-[11px] sm:text-xs font-mono text-[#F4F5F7]/90 overflow-x-auto leading-relaxed">
                          <code>{CONTRIBUTING_SETUP_COMMANDS}</code>
                        </pre>
                      </div>

                      <div className="rounded-xl border border-[#252A32] bg-[#08090B] overflow-hidden">
                        <div className="px-4 py-2.5 border-b border-[#252A32] flex items-center justify-between gap-2 bg-[#101216]">
                          <span className="font-mono text-[11px] text-[#9298A3]">
                            Required Checks Before Push
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy('verify', CONTRIBUTING_VERIFY_COMMANDS)}
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9298A3] hover:text-[#B8F36A] cursor-pointer"
                          >
                            {copiedId === 'verify' ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#B8F36A]" />
                                <span className="text-[#B8F36A]">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="p-4 text-[11px] sm:text-xs font-mono text-[#F4F5F7]/90 overflow-x-auto leading-relaxed">
                          <code>{CONTRIBUTING_VERIFY_COMMANDS}</code>
                        </pre>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'testing' && (
                  <motion.div
                    key="testing"
                    initial={prefersReducedMotion ? undefined : {opacity: 0, y: 6}}
                    animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
                    exit={prefersReducedMotion ? undefined : {opacity: 0, y: -4}}
                    transition={{duration: 0.2}}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                  >
                    {/* Ground rules */}
                    <div className="lg:col-span-5 rounded-xl border border-rose-400/30 bg-[#101216] p-5 space-y-3">
                      <p className="font-mono text-xs text-rose-300">
                        Ground Rules · Will Not Be Merged
                      </p>
                      <ul className="space-y-2.5 text-xs sm:text-sm text-[#9298A3]">
                        {CONTRIBUTING_GROUND_RULES.map((rule) => (
                          <li key={rule} className="flex items-start gap-2.5">
                            <span className="text-rose-400 font-mono mt-0.5">×</span>
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="pt-3 border-t border-[#252A32] text-xs text-[#9298A3]">
                        Critique the work, not the person. Questions from beginners are welcome.
                      </p>
                    </div>

                    {/* Testing matrix */}
                    <div className="lg:col-span-7 rounded-xl border border-[#252A32] bg-[#101216] overflow-hidden">
                      <div className="px-5 py-3.5 border-b border-[#252A32] flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs text-[#B8F36A]">
                          Offline Simulator Testing Matrix
                        </span>
                        <span className="font-mono text-[11px] text-[#9298A3]">
                          Automated tests NEVER touch a real phone
                        </span>
                      </div>
                      <div className="divide-y divide-[#252A32]/70">
                        {CONTRIBUTING_TESTING_MATRIX.map((row) => (
                          <div
                            key={row.crateOrArea}
                            className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                          >
                            <span className="font-mono text-xs text-[#F4F5F7] shrink-0">
                              {row.crateOrArea}
                            </span>
                            <span className="text-xs text-[#9298A3] sm:text-right">
                              {row.requirement}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'safety' && (
                  <motion.div
                    key="safety"
                    initial={prefersReducedMotion ? undefined : {opacity: 0, y: 6}}
                    animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
                    exit={prefersReducedMotion ? undefined : {opacity: 0, y: -4}}
                    transition={{duration: 0.2}}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                  >
                    <div className="lg:col-span-7 rounded-xl border border-[#B8F36A]/35 bg-[#101216] p-5 space-y-4">
                      <div className="space-y-1">
                        <p className="font-mono text-xs text-[#B8F36A]">
                          Mandatory Safety Evidence in PRs
                        </p>
                        <p className="text-xs sm:text-sm text-[#9298A3]">
                          Changes touching{' '}
                          <code className="font-mono text-[#F4F5F7]">crates/transport</code>,{' '}
                          <code className="font-mono text-[#F4F5F7]">crates/inspect</code>,{' '}
                          <code className="font-mono text-[#F4F5F7]">crates/sources</code>,{' '}
                          <code className="font-mono text-[#F4F5F7]">crates/signer</code>,{' '}
                          <code className="font-mono text-[#F4F5F7]">crates/planner</code>,{' '}
                          <code className="font-mono text-[#F4F5F7]">crates/executor</code>,{' '}
                          <code className="font-mono text-[#F4F5F7]">crates/registry</code>, or{' '}
                          <code className="font-mono text-[#F4F5F7]">registry/</code> fail
                          automated PR review if Safety evidence is missing.
                        </p>
                      </div>
                      <ul className="space-y-2.5 text-xs sm:text-sm text-[#F4F5F7]/90">
                        {CONTRIBUTING_SAFETY_EVIDENCE.map((item, i) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 rounded-lg border border-[#252A32] bg-[#08090B] px-3.5 py-2.5"
                          >
                            <span className="font-mono text-xs text-[#B8F36A]">0{i + 1}</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                      <div className="rounded-xl border border-[#252A32] bg-[#101216] p-5 space-y-2.5">
                        <p className="font-mono text-xs text-[#B8F36A]">Review Priority Order</p>
                        <p className="text-xs sm:text-sm text-[#9298A3] leading-relaxed">
                          1. <strong className="text-[#F4F5F7]">PR gate</strong> must be green.
                          <br />
                          2. Automated review adds heuristic labels &amp; warnings.
                          <br />
                          3. Maintainer review evaluates in strict order:{' '}
                          <span className="text-[#F4F5F7]">
                            device safety → security → privacy → reliability → honest wording
                          </span>
                          .
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#252A32] bg-[#101216] p-5 space-y-2">
                        <p className="font-mono text-xs text-[#F4F5F7]">AI-Assisted Work Policy</p>
                        <p className="text-xs text-[#9298A3] leading-relaxed">
                          Allowed with the same engineering bar. Contributors are responsible for
                          every line, every dependency, and every device fact—never let an agent
                          run write or erase commands against a real phone unattended.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'recipes' && (
                  <motion.div
                    key="recipes"
                    initial={prefersReducedMotion ? undefined : {opacity: 0, y: 6}}
                    animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
                    exit={prefersReducedMotion ? undefined : {opacity: 0, y: -4}}
                    transition={{duration: 0.2}}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                  >
                    {/* Recipe shape */}
                    <div className="lg:col-span-5 rounded-xl border border-[#252A32] bg-[#08090B] overflow-hidden flex flex-col">
                      <div className="px-4 py-2.5 border-b border-[#252A32] flex items-center justify-between gap-2 bg-[#101216]">
                        <span className="font-mono text-[11px] text-[#B8F36A]">
                          Device Recipe Shape (Data Only)
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy('recipe', CONTRIBUTING_RECIPE_YAML)}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9298A3] hover:text-[#B8F36A] cursor-pointer"
                        >
                          {copiedId === 'recipe' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#B8F36A]" />
                              <span className="text-[#B8F36A]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 text-[11px] sm:text-xs font-mono text-[#F4F5F7]/90 overflow-x-auto leading-relaxed flex-1">
                        <code>{CONTRIBUTING_RECIPE_YAML}</code>
                      </pre>
                      <div className="px-4 py-3 border-t border-[#252A32] bg-[#101216]/70 text-[11px] text-[#9298A3]">
                        Requires ROM + stock restore SHA-256 hashes, firmware minimum,
                        anti-rollback, and spare-phone test result (else{' '}
                        <code className="font-mono text-amber-300">experimental: true</code>).
                      </div>
                    </div>

                    {/* Issue reporting table */}
                    <div className="lg:col-span-7 rounded-xl border border-[#252A32] bg-[#101216] overflow-hidden flex flex-col justify-between">
                      <div>
                        <div className="px-5 py-3.5 border-b border-[#252A32] flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#B8F36A]">
                            Reporting Problems
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-300">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Remove serials &amp; IMEI from every log &amp; screenshot
                          </span>
                        </div>
                        <div className="divide-y divide-[#252A32]/70">
                          {CONTRIBUTING_REPORT_TYPES.map((rep) => (
                            <div
                              key={rep.template}
                              className="px-5 py-3 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-xs"
                            >
                              <div className="sm:col-span-4 font-medium text-[#F4F5F7]">
                                {rep.situation}
                              </div>
                              <div className="sm:col-span-3 font-mono text-[#B8F36A]">
                                {rep.template}
                              </div>
                              <div className="sm:col-span-5 text-[#9298A3]">{rep.guidance}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="px-5 py-3 border-t border-[#252A32] bg-[#08090B]/70 text-[11px] text-[#9298A3]">
                        All contributions are licensed under <strong className="text-[#F4F5F7]">GNU GPL-3.0</strong>. Do not copy code or data whose licence you have not checked.
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
