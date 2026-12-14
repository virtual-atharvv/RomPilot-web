import React, {useRef, useState, useEffect} from 'react';
import {motion, useReducedMotion, useMotionValue, useSpring} from 'motion/react';

export const RomPilotLogo: React.FC<{className?: string}> = ({className = 'w-7 h-7'}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="1" y="1" width="34" height="34" rx="8" fill="#101216" stroke="#252A32" strokeWidth="1.5" />
    <path
      d="M10.5 25V11H17.8C20.9 11 22.8 12.6 22.8 15.3C22.8 17.3 21.7 18.8 19.9 19.3L23.6 25H19.8L16.5 20H13.7V25H10.5ZM13.7 17.3H17.5C18.9 17.3 19.7 16.6 19.7 15.4C19.7 14.2 18.9 13.5 17.5 13.5H13.7V17.3Z"
      fill="#F4F5F7"
    />
    <rect x="24.5" y="10.5" width="4" height="4" rx="1" fill="#B8F36A" />
    <path d="M24.5 25H28.5" stroke="#B8F36A" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const Reveal: React.FC<RevealProps> = ({children, className = '', delay = 0}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{opacity: 0, y: 18}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.14}}
      transition={{duration: 0.5, delay, ease: [0.16, 1, 0.3, 1]}}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export const MagneticWrapper: React.FC<MagneticWrapperProps> = ({children, className = ''}) => {
  const prefersReducedMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, {stiffness: 260, damping: 20});
  const y = useSpring(rawY, {stiffness: 260, damping: 20});

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
    }
  }, []);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !canHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 4;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 4;
    rawX.set(dx);
    rawY.set(dy);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={prefersReducedMotion || !canHover ? undefined : {x, y}}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface SectionHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  kicker,
  title,
  subtitle,
  align = 'left',
}) => {
  return (
    <div className={align === 'center' ? 'max-w-3xl mx-auto text-center' : 'max-w-3xl'}>
      <p className="font-mono text-xs tracking-wider text-[#B8F36A] mb-3">{kicker}</p>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#F4F5F7] leading-[1.12] text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#9298A3] leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};
