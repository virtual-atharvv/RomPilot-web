import React, {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {
  TELEGRAM_URL,
  TELEGRAM_HANDLE,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
} from '../data/rompilotData';
import {Reveal, SectionHeader} from './ui/MotionPrimitives';

const TelegramBrandIcon: React.FC<{hovered: boolean}> = ({hovered}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={
        prefersReducedMotion
          ? undefined
          : hovered
            ? {y: -2, scale: 1.06}
            : {y: 0, scale: 1}
      }
      transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
      className="relative w-12 h-12 rounded-xl border border-[#252A32] bg-[#101216] group-hover:border-[#26A5E4]/60 flex items-center justify-center overflow-hidden transition-colors duration-200"
    >
      {/* Elegant Telegram blue ambient glow on hover */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-[#26A5E4]/15 blur-md transition-opacity duration-300 pointer-events-none ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Subtle light sweep across the icon */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={hovered ? {x: ['-130%', '140%'], opacity: [0, 0.85, 0]} : {x: '-130%', opacity: 0}}
          transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
          className="absolute inset-y-0 w-7 bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-[-20deg] pointer-events-none"
        />
      )}

      {/* Official Telegram Simple Icons Vector */}
      <motion.svg
        viewBox="0 0 24 24"
        className={`relative z-10 w-6 h-6 transition-colors duration-200 ${
          hovered ? 'text-[#29B6F6]' : 'text-[#F4F5F7]'
        }`}
        fill="currentColor"
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : hovered
              ? {x: 1.5, y: -1.5}
              : {x: 0, y: 0}
        }
        transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
      >
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </motion.svg>
    </motion.div>
  );
};

const InstagramBrandIcon: React.FC<{hovered: boolean}> = ({hovered}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={
        prefersReducedMotion
          ? undefined
          : hovered
            ? {scale: 1.07, rotate: -4}
            : {scale: 1, rotate: 0}
      }
      transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
      className="relative w-12 h-12 rounded-xl border border-[#252A32] bg-[#101216] group-hover:border-[#E1306C]/60 flex items-center justify-center overflow-hidden transition-colors duration-200"
    >
      {/* Subtle Instagram-inspired brand glow on hover */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-tr from-[#FCAF45]/20 via-[#E1306C]/20 to-[#833AB4]/20 blur-md transition-opacity duration-300 pointer-events-none ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Official Instagram Simple Icons Vector with smooth gradient reveal */}
      <svg
        viewBox="0 0 24 24"
        className="relative z-10 w-6 h-6"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ig-brand-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FCAF45" />
            <stop offset="30%" stopColor="#F77737" />
            <stop offset="65%" stopColor="#E1306C" />
            <stop offset="100%" stopColor="#833AB4" />
          </linearGradient>
        </defs>
        <path
          fill={hovered ? 'url(#ig-brand-gradient)' : '#F4F5F7'}
          className="transition-all duration-200"
          d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
        />
      </svg>
    </motion.div>
  );
};

export const SocialConnect: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredCard, setHoveredCard] = useState<'telegram' | 'instagram' | null>(null);

  return (
    <section
      id="connect"
      aria-label="Connect with ATHARV"
      className="py-20 sm:py-24 border-t border-[#252A32] bg-[#101216]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-5 space-y-4">
            <SectionHeader
              kicker="Creator · ATHARV"
              title="Connect with ATHARV"
              subtitle="Stay connected beyond the build. Exploring the intersection of Android engineering, software architecture, and product craft."
            />
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Telegram Profile Card */}
            <motion.a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Connect on Telegram with ${TELEGRAM_HANDLE} (opens in a new tab)`}
              onMouseEnter={() => setHoveredCard('telegram')}
              onMouseLeave={() => setHoveredCard(null)}
              onFocus={() => setHoveredCard('telegram')}
              onBlur={() => setHoveredCard(null)}
              initial={prefersReducedMotion ? undefined : {opacity: 0, y: 16}}
              whileInView={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.45, delay: 0, ease: [0.16, 1, 0.3, 1]}}
              whileHover={prefersReducedMotion ? undefined : {y: -3}}
              whileTap={prefersReducedMotion ? undefined : {scale: 0.99}}
              className="group relative rounded-2xl border border-[#252A32] bg-[#08090B] hover:bg-[#101319] hover:border-[#26A5E4]/50 transition-colors duration-200 p-6 flex flex-col justify-between gap-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#26A5E4] min-h-[212px]"
            >
              <div className="flex items-start justify-between gap-4">
                <TelegramBrandIcon hovered={hoveredCard === 'telegram'} />
                <span className="font-mono text-xs text-[#9298A3] group-hover:text-[#F4F5F7] transition-colors">
                  Telegram
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="font-display text-xl font-semibold text-[#F4F5F7] group-hover:text-[#29B6F6] transition-colors">
                  {TELEGRAM_HANDLE}
                </p>
                <p className="text-xs sm:text-sm text-[#9298A3] leading-relaxed">
                  Direct updates, technical discussions, and Android engineering experiments.
                </p>
              </div>

              <div className="pt-3 border-t border-[#252A32]/70 flex items-center justify-between text-xs font-medium text-[#F4F5F7] group-hover:text-[#29B6F6] transition-colors">
                <span>Connect on Telegram</span>
                <ArrowUpRight className="w-4 h-4 text-[#9298A3] group-hover:text-[#29B6F6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </motion.a>

            {/* Instagram Profile Card */}
            <motion.a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow on Instagram ${INSTAGRAM_HANDLE} (opens in a new tab)`}
              onMouseEnter={() => setHoveredCard('instagram')}
              onMouseLeave={() => setHoveredCard(null)}
              onFocus={() => setHoveredCard('instagram')}
              onBlur={() => setHoveredCard(null)}
              initial={prefersReducedMotion ? undefined : {opacity: 0, y: 16}}
              whileInView={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              whileHover={prefersReducedMotion ? undefined : {y: -3}}
              whileTap={prefersReducedMotion ? undefined : {scale: 0.99}}
              className="group relative rounded-2xl border border-[#252A32] bg-[#08090B] hover:bg-[#121016] hover:border-[#E1306C]/50 transition-colors duration-200 p-6 flex flex-col justify-between gap-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E1306C] min-h-[212px]"
            >
              <div className="flex items-start justify-between gap-4">
                <InstagramBrandIcon hovered={hoveredCard === 'instagram'} />
                <span className="font-mono text-xs text-[#9298A3] group-hover:text-[#F4F5F7] transition-colors">
                  Instagram
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="font-display text-xl font-semibold text-[#F4F5F7] group-hover:text-[#F77737] transition-colors">
                  {INSTAGRAM_HANDLE}
                </p>
                <p className="text-xs sm:text-sm text-[#9298A3] leading-relaxed">
                  Design explorations, interface craft, and behind-the-scenes build notes.
                </p>
              </div>

              <div className="pt-3 border-t border-[#252A32]/70 flex items-center justify-between text-xs font-medium text-[#F4F5F7] group-hover:text-[#E1306C] transition-colors">
                <span>Follow on Instagram</span>
                <ArrowUpRight className="w-4 h-4 text-[#9298A3] group-hover:text-[#E1306C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};
