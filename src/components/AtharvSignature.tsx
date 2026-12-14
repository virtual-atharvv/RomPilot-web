import React, {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {RotateCcw} from 'lucide-react';

interface AtharvSignatureProps {
  variant?: 'compact' | 'feature';
}

const LETTERS = ['A', 'T', 'H', 'A', 'R', 'V'];

export const AtharvSignature: React.FC<AtharvSignatureProps> = ({variant = 'compact'}) => {
  const prefersReducedMotion = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);

  if (variant === 'compact') {
    return (
      <motion.div
        initial={prefersReducedMotion ? undefined : {opacity: 0, y: 10}}
        animate={prefersReducedMotion ? undefined : {opacity: 1, y: 0}}
        transition={{duration: 0.6, delay: 0.55, ease: [0.16, 1, 0.3, 1]}}
        className="relative inline-flex items-center gap-3 pt-2"
      >
        <span className="text-xs text-[#9298A3]">Designed &amp; envisioned by</span>

        <span className="relative inline-flex items-center overflow-hidden py-0.5 px-1">
          {/* Controlled anime speed lines */}
          {!prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              initial={{scaleX: 0, opacity: 0.85}}
              animate={{scaleX: [0, 1, 0], opacity: [0.85, 0.9, 0]}}
              transition={{duration: 0.7, delay: 0.58, ease: [0.16, 1, 0.3, 1]}}
              style={{transformOrigin: 'left'}}
              className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-[#B8F36A] via-[#F4F5F7] to-transparent pointer-events-none"
            />
          )}

          {/* Light streak sweep */}
          {!prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              initial={{x: '-130%', opacity: 0}}
              animate={{x: '150%', opacity: [0, 0.95, 0]}}
              transition={{duration: 0.85, delay: 0.68, ease: [0.16, 1, 0.3, 1]}}
              className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#B8F36A]/65 to-transparent skew-x-[-22deg] pointer-events-none"
            />
          )}

          <span className="inline-flex items-center font-display text-xs font-bold tracking-[0.28em]">
            {LETTERS.map((char, i) => (
              <motion.span
                key={`${char}-${i}`}
                initial={
                  prefersReducedMotion
                    ? undefined
                    : {opacity: 0, y: 12, x: i % 2 === 0 ? -3 : 3, filter: 'blur(5px)'}
                }
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {opacity: 1, y: 0, x: 0, filter: 'blur(0px)'}
                }
                transition={{
                  duration: 0.38,
                  delay: 0.62 + i * 0.045,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={i === LETTERS.length - 1 ? 'text-[#B8F36A]' : 'text-[#F4F5F7]'}
              >
                {char}
              </motion.span>
            ))}
          </span>

          {/* Crisp underline signature stroke */}
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? undefined : {scaleX: 0}}
            animate={prefersReducedMotion ? undefined : {scaleX: 1}}
            transition={{duration: 0.5, delay: 0.94, ease: [0.16, 1, 0.3, 1]}}
            style={{transformOrigin: 'left'}}
            className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-[#B8F36A]/85 via-[#F4F5F7]/40 to-transparent"
          />
        </span>
      </motion.div>
    );
  }

  // Feature / Footer Title-Sequence Signature Block
  return (
    <div className="relative rounded-2xl border border-[#252A32] bg-[#101216]/90 px-6 py-7 sm:px-8 sm:py-8 overflow-hidden">
      {/* Controlled anime speed-line streaks in background */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            key={`streak-1-${replayKey}`}
            initial={{x: '-100%', opacity: 0}}
            whileInView={{x: '120%', opacity: [0, 0.45, 0]}}
            viewport={{once: true, amount: 0.4}}
            transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
            className="absolute top-1/3 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#B8F36A]/55 to-transparent"
          />
          <motion.div
            key={`streak-2-${replayKey}`}
            initial={{x: '-100%', opacity: 0}}
            whileInView={{x: '120%', opacity: [0, 0.3, 0]}}
            viewport={{once: true, amount: 0.4}}
            transition={{duration: 1.05, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="absolute top-2/3 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#F4F5F7]/30 to-transparent"
          />
          {[14, 38, 62, 84].map((leftPct, idx) => (
            <motion.span
              key={leftPct}
              style={{left: `${leftPct}%`, top: `${25 + idx * 14}%`}}
              className="absolute w-1 h-1 rounded-full bg-[#B8F36A]/45"
              animate={{y: [0, -10, 0], opacity: [0.15, 0.55, 0.15]}}
              transition={{duration: 3.4 + idx * 0.6, repeat: Infinity, ease: 'easeInOut'}}
            />
          ))}
        </div>
      )}

      <div
        key={replayKey}
        className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
      >
        <div className="space-y-2.5">
          <p className="font-mono text-[11px] text-[#9298A3] tracking-wider">
            Creator Signature
          </p>

          <div className="relative inline-block overflow-hidden py-1">
            {/* Thin energy line across typography */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{scaleX: 0, opacity: 0.95}}
                whileInView={{scaleX: [0, 1, 0], opacity: [0.95, 1, 0]}}
                viewport={{once: true, amount: 0.4}}
                transition={{duration: 0.72, ease: [0.16, 1, 0.3, 1]}}
                style={{transformOrigin: 'left'}}
                className="absolute top-1/2 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#B8F36A] via-[#F4F5F7] to-transparent pointer-events-none"
              />
            )}

            {/* Controlled glitch chromatic ghost flash */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{opacity: 0, x: -6}}
                whileInView={{opacity: [0, 0.45, 0], x: [-6, 4, 0]}}
                viewport={{once: true, amount: 0.4}}
                transition={{duration: 0.36, delay: 0.24, ease: 'easeOut'}}
                className="absolute inset-0 font-display text-2xl sm:text-3xl font-bold tracking-[0.26em] text-[#B8F36A]/45 pointer-events-none select-none py-1"
              >
                ATHARV
              </motion.div>
            )}

            {/* Light streak sweep */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{x: '-120%', opacity: 0}}
                whileInView={{x: '140%', opacity: [0, 0.9, 0]}}
                viewport={{once: true, amount: 0.4}}
                transition={{duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
                className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-[#B8F36A]/40 to-transparent skew-x-[-24deg] pointer-events-none"
              />
            )}

            {/* Masked letter-by-letter reveal with subtle motion blur */}
            <div className="flex items-center gap-2 sm:gap-3 font-display text-2xl sm:text-3xl font-bold tracking-[0.26em]">
              {LETTERS.map((char, idx) => (
                <span key={`${char}-${idx}`} className="inline-block overflow-hidden">
                  <motion.span
                    initial={
                      prefersReducedMotion
                        ? undefined
                        : {y: '112%', opacity: 0, filter: 'blur(7px)'}
                    }
                    whileInView={
                      prefersReducedMotion
                        ? undefined
                        : {y: '0%', opacity: 1, filter: 'blur(0px)'}
                    }
                    viewport={{once: true, amount: 0.4}}
                    transition={{
                      duration: 0.45,
                      delay: 0.14 + idx * 0.055,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`inline-block ${
                      idx === LETTERS.length - 1 ? 'text-[#B8F36A]' : 'text-[#F4F5F7]'
                    }`}
                  >
                    {char}
                  </motion.span>
                </span>
              ))}
            </div>

            {/* Signature underline stroke */}
            <svg
              aria-hidden="true"
              viewBox="0 0 240 10"
              className="w-full h-2.5 mt-1 overflow-visible"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M 0 5 Q 80 2, 160 5 T 240 4"
                fill="none"
                stroke="#B8F36A"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={prefersReducedMotion ? undefined : {pathLength: 0, opacity: 0}}
                whileInView={prefersReducedMotion ? undefined : {pathLength: 1, opacity: 0.85}}
                viewport={{once: true, amount: 0.4}}
                transition={{duration: 0.65, delay: 0.52, ease: [0.16, 1, 0.3, 1]}}
              />
            </svg>
          </div>

          <p className="text-xs sm:text-sm text-[#9298A3]">
            Designed &amp; envisioned by <span className="text-[#F4F5F7] font-medium">ATHARV</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="inline-flex items-center gap-2 self-start sm:self-center px-3.5 py-2 rounded-lg border border-[#252A32] bg-[#08090B] hover:bg-[#15181D] hover:border-[#3A414D] text-xs font-medium text-[#9298A3] hover:text-[#F4F5F7] transition-colors cursor-pointer shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Replay reveal</span>
        </button>
      </div>
    </div>
  );
};
