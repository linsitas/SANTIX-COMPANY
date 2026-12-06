import React from 'react';

interface SantixLogoProps {
  compact?: boolean;
  className?: string;
}

export const SantixLogo: React.FC<SantixLogoProps> = ({ compact = false, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        className="w-8 h-8 shrink-0"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="10"
          fill="#0A0A0A"
          stroke="#D4AF37"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        {/* Minimalist crown */}
        <path
          d="M22 17 L26 11 L32 15 L38 11 L42 17 L40 20 L24 20 Z"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Stylized Monogram S */}
        <path
          d="M40 25 C40 22.5 36.5 21 32 21 C26.5 21 23 23.5 23 27.5 C23 31.8 27.5 33 32.5 34.2 C37.8 35.5 41 37 41 41.8 C41 46.5 36.8 49 31.5 49 C26.2 49 22.8 47 22 44.2"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        {/* Subtle laurel line */}
        <path
          d="M20 53 Q32 55.5 44 53"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="1.2"
          strokeOpacity="0.8"
          strokeLinecap="round"
        />
      </svg>
      {!compact && (
        <span className="font-display text-lg md:text-xl font-semibold tracking-[0.14em] text-white">
          SANTIX <span className="text-[#D4AF37] font-normal">COMPANY</span>
        </span>
      )}
    </span>
  );
};
