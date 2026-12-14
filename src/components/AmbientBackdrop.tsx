import React from 'react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';

export const AmbientBackdrop: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const {scrollYProgress} = useScroll();
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#07080A]"
    >
      {/* Ultra-restrained studio radial olive-lime atmosphere */}
      {!prefersReducedMotion ? (
        <motion.div
          style={{y: glowY}}
          className="absolute -top-40 right-[8%] w-[760px] h-[540px] rounded-full bg-[#B8F36A]/[0.045] blur-[160px]"
        />
      ) : (
        <div className="absolute -top-40 right-[8%] w-[760px] h-[540px] rounded-full bg-[#B8F36A]/[0.04] blur-[160px]" />
      )}

      <div className="absolute top-[42%] -left-48 w-[620px] h-[480px] rounded-full bg-[#B8F36A]/[0.025] blur-[160px]" />
    </div>
  );
};
