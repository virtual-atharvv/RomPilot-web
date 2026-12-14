import React, {useState} from 'react';
import {Plus, Minus} from 'lucide-react';
import {FAQ_ITEMS} from '../data/rompilotData';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28 border-t border-[#252A32] bg-[#101216]/35">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="Frequently Asked Questions"
            title="Clear answers before you begin."
            subtitle="Everything you need to know about RomPilot's current status, technical boundaries, and safety model."
          />
        </Reveal>

        <div className="mt-12 divide-y divide-[#252A32] rounded-2xl border border-[#252A32] bg-[#08090B] overflow-hidden">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#101216] transition-colors cursor-pointer"
                >
                  <span className="font-display text-sm sm:text-base font-medium text-[#F4F5F7]">
                    {item.question}
                  </span>
                  <span className="shrink-0 text-[#9298A3]">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#B8F36A]" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-[#9298A3] leading-relaxed bg-[#101216]/40">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
