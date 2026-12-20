import React from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ArrowRight, ArrowDown, Tag, ArrowUpRight} from 'lucide-react';
import {DeviceShowcase} from './DeviceShowcase';
import {AtharvSignature} from './AtharvSignature';
import {MagneticWrapper} from './ui/MotionPrimitives';
import {GITHUB_RELEASES_URL, GITHUB_RELEASE_URL} from '../data/rompilotData';

export const Hero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="overview" className="relative pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden">
      {/* Cinematic energy beam entrance */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{scaleX: 0, opacity: 0.9}}
          animate={{scaleX: 1, opacity: 0}}
          transition={{duration: 1.1, ease: [0.16, 1, 0.3, 1]}}
          style={{transformOrigin: 'left'}}
          className="absolute top-16 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#B8F36A]/80 to-transparent pointer-events-none"
        />
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Hero Copy Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Status label */}
            <motion.p
              initial={prefersReducedMotion ? undefined : {opacity: 0, y: 10}}
              animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
              className="font-mono text-xs tracking-wider text-[#B8F36A]"
            >
              OPEN SOURCE · v0.0.1 PRE-ALPHA · READ-ONLY · WRITES DISABLED
            </motion.p>

            {/* Staggered Masked Hero Headline with light sweep */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight text-[#F4F5F7] leading-[1.06] text-balance space-y-1">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? undefined : {y: '105%', opacity: 0}}
                  animate={prefersReducedMotion ? undefined : {y: '0%', opacity: 1}}
                  transition={{duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
                >
                  Your Android.
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? undefined : {y: '105%', opacity: 0}}
                  animate={prefersReducedMotion ? undefined : {y: '0%', opacity: 1}}
                  transition={{duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
                >
                  Your ROM.
                </motion.span>
              </span>
              <span className="relative block overflow-hidden">
                <motion.span
                  className="relative inline-block text-[#B8F36A]"
                  initial={
                    prefersReducedMotion
                      ? undefined
                      : {y: '105%', opacity: 0, filter: 'blur(4px)'}
                  }
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {y: '0%', opacity: 1, filter: 'blur(0px)'}
                  }
                  transition={{duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1]}}
                >
                  Your Control.
                  {!prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      initial={{x: '-120%', opacity: 0}}
                      animate={{x: '140%', opacity: [0, 0.9, 0]}}
                      transition={{duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1]}}
                      className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/55 to-transparent skew-x-[-22deg] pointer-events-none"
                    />
                  )}
                </motion.span>
              </span>
            </h1>

            {/* Supporting copy */}
            <motion.p
              initial={prefersReducedMotion ? undefined : {opacity: 0, y: 12}}
              animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.36, ease: [0.16, 1, 0.3, 1]}}
              className="text-base sm:text-lg text-[#9298A3] leading-relaxed max-w-xl"
            >
              Read-only Android device intelligence. Scan over USB or Wi-Fi without modifying your
              device, inspect local ROM files with Drop &amp; Check (L0–L3), and keep writes disabled
              in default and Nightly builds — Writes Disabled (Nightly Safe). 0 real phones flashed.
            </motion.p>

            {/* Primary & Secondary Magnetic CTAs */}
            <motion.div
              initial={prefersReducedMotion ? undefined : {opacity: 0, y: 12}}
              animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.44, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticWrapper>
                <motion.a
                  whileTap={prefersReducedMotion ? undefined : {scale: 0.98}}
                  href="#phone-scenes"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#08090B] bg-[#B8F36A] hover:bg-[#c8f789] rounded-lg transition-colors duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F5F7]"
                >
                  <span>Explore RomPilot</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
              </MagneticWrapper>

              <MagneticWrapper>
                <motion.a
                  whileTap={prefersReducedMotion ? undefined : {scale: 0.98}}
                  href="#workflow"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#3A414D] rounded-lg transition-colors duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
                >
                  <span>Discover how it works</span>
                  <ArrowDown className="w-4 h-4 text-[#9298A3]" />
                </motion.a>
              </MagneticWrapper>

              <MagneticWrapper>
                <motion.a
                  whileTap={prefersReducedMotion ? undefined : {scale: 0.98}}
                  href={GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#B8F36A]/50 rounded-lg transition-colors duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
                >
                  <Tag className="w-4 h-4 text-[#B8F36A]" />
                  <span>All Releases</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#9298A3]" />
                </motion.a>
              </MagneticWrapper>

              <MagneticWrapper>
                <motion.a
                  whileTap={prefersReducedMotion ? undefined : {scale: 0.98}}
                  href={GITHUB_RELEASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F4F5F7] border border-[#252A32] bg-[#101216] hover:bg-[#15181D] hover:border-[#B8F36A]/50 rounded-lg transition-colors duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36A]"
                >
                  <span>Nightly Pre-release</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#9298A3]" />
                </motion.a>
              </MagneticWrapper>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? undefined : {opacity: 0, y: 8}}
              animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
              transition={{duration: 0.4, delay: 0.48}}
              className="text-xs text-[#9298A3] leading-relaxed"
            >
              Verify downloads with <code className="font-mono text-[#F4F5F7]">SHA256SUMS</code> and{' '}
              <code className="font-mono text-[#F4F5F7]">gh attestation verify</code>. Nightly is an
              unsigned pre-release with Writes Disabled (real_flash_enabled: false).
            </motion.p>

            {/* Three subtle value propositions */}
            <motion.div
              initial={prefersReducedMotion ? undefined : {opacity: 0}}
              animate={prefersReducedMotion ? undefined : {opacity: 1}}
              transition={{duration: 0.5, delay: 0.52}}
              className="pt-4 border-t border-[#252A32] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#9298A3]"
            >
              <span>USB + Wi-Fi Read-Only Scout</span>
              <span aria-hidden="true" className="text-[#3A414D]">
                ·
              </span>
              <span>Drop &amp; Check (L0–L3)</span>
              <span aria-hidden="true" className="text-[#3A414D]">
                ·
              </span>
              <span>Writes Disabled (Nightly Safe)</span>
            </motion.div>

            {/* Personal Creator Signature — ATHARV */}
            <AtharvSignature variant="compact" />
          </div>

          {/* Hero 3D Smartphone Visual Column */}
          <div className="lg:col-span-7">
            <DeviceShowcase />
          </div>
        </div>
      </div>
    </section>
  );
};
