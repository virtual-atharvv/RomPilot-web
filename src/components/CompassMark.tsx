import React from 'react';

interface CompassMarkProps {
  className?: string;
  animateNeedle?: boolean;
}

export const CompassMark: React.FC<CompassMarkProps> = ({
  className = 'w-7 h-7',
  animateNeedle = false,
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="16" cy="16" r="13.25" stroke="#C49B52" strokeWidth="1.5" />
    <path d="M16 2.75V5.5M16 26.5V29.25M2.75 16H5.5M26.5 16H29.25" stroke="#2E2938" strokeWidth="1.25" />
    <g className={animateNeedle ? 'compass-needle-once' : undefined}>
      <path d="M16 6.2L19.1 16L16 25.8L12.9 16Z" stroke="#EDE3CC" strokeWidth="1.15" />
      <path d="M16 6.2L19.1 16H16Z" fill="#C49B52" />
      <path d="M16 25.8L12.9 16H16Z" fill="#5FA790" />
    </g>
    <circle cx="16" cy="16" r="1.6" fill="#100E14" stroke="#EDE3CC" strokeWidth="1" />
  </svg>
);
