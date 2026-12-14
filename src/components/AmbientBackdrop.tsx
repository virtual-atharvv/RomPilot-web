import React from 'react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';

const PARTICLES = [
  {x: '12%', y: '18%', size: 2, duration: 9, delay: 0},
  {x: '28%', y: '42%', size: 1.5, duration: 12, delay: 1.5},
  {x: '46%', y: '14%', size: 2, duration: 11, delay: 0.7},
  {x: '68%', y: '26%', size: 1.5, duration: 10, delay: 2.1},
  {x: '82%', y: '16%', size: 2, duration: 13, delay: 0.4},
  {x: '91%', y: '52%', size: 1.5, duration: 9.5, delay: 1.1},
  {x: '19%', y: '74%', size: 1.5, duration: 11.5, delay: 2.6},
  {x: '63%', y: '68%', size: 2, duration: 10.5, delay: 1.8},
];

export const AmbientBackdrop: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const {scrollYProgress} = useScroll();
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.06, 0.04, 0.07]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Base fine engineering grid */}
      <div className="absolute inset-0 bg-engineering-grid opacity-30" />

      {/* Scroll-coupled subtle radial highlight */}
      {!prefersReducedMotion ? (
        <motion.div
          style={{y: glowY, opacity: glowOpacity}}
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[520px] rounded-full bg-[#B8F36A] blur-[170px]"
        />
      ) : (
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[520px] rounded-full bg-[#B8F36A]/[0.05] blur-[170px]" />
      )}

      {/* Restrained floating atmospheric particles */}
      {!prefersReducedMotion &&
        PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            style={{left: p.x, top: p.y, width: p.size, height: p.size}}
            className="absolute rounded-full bg-[#B8F36A]/35"
            animate={{
              y: [0, -18, 0],
              opacity: [0.15, 0.45, 0.15],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
    </div>
  );
};
