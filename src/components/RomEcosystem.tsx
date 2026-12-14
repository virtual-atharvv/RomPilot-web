import React from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ROM_ECOSYSTEM_PROJECTS} from '../data/rompilotData';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

export const RomEcosystem: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 border-t border-[#252A32]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              kicker="ROM Ecosystem"
              title="One place to explore the custom ROM ecosystem."
              subtitle="Initial registry architecture is designed around established, transparent custom ROM projects and verifiable community metadata."
            />
            <p className="text-xs text-[#9298A3] max-w-sm leading-relaxed">
              Ecosystem examples only. Listing a project here does not claim current support for
              every device or build.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ROM_ECOSYSTEM_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.name}
              initial={prefersReducedMotion ? undefined : {opacity: 0, y: 18}}
              whileInView={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1]}}
              whileHover={prefersReducedMotion ? undefined : {y: -3}}
              className={`rounded-2xl border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#3A414D] transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#B8F36A]">
                    {project.classification}
                  </span>
                  <span className="font-mono text-[11px] text-[#9298A3]">Ecosystem Example</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F5F7]">
                  {project.name}
                </h3>

                <p className="text-sm text-[#9298A3] leading-relaxed">{project.description}</p>
              </div>

              <div className="pt-4 border-t border-[#252A32] font-mono text-xs text-[#F4F5F7]/85">
                {project.focus}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
