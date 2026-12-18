import React from 'react';

export const SakuraBlossomIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* 5 notched sakura petals */}
    {[0, 72, 144, 216, 288].map((angle) => (
      <path
        key={angle}
        d="M16 14C14.2 10.6 12.6 7.5 13.7 4.9C14.3 3.6 15.2 4.1 16 5.5C16.8 4.1 17.7 3.6 18.3 4.9C19.4 7.5 17.8 10.6 16 14Z"
        fill="#E9A9B8"
        stroke="#B8506B"
        strokeWidth="0.9"
        strokeLinejoin="round"
        transform={`rotate(${angle} 16 16)`}
      />
    ))}
    <circle cx="16" cy="16" r="2.1" fill="#8B4A3E" />
  </svg>
);

export const SakuraBranchCorner: React.FC<{ className?: string }> = ({
  className = 'w-56 h-40',
}) => (
  <svg
    viewBox="0 0 260 170"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Cedar brown branch */}
    <path
      d="M-8 14C42 26 88 52 138 56C174 59 208 42 246 28"
      stroke="#6B4C3E"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M78 44C102 68 124 94 162 114"
      stroke="#6B4C3E"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M152 54C178 72 204 82 228 84"
      stroke="#6B4C3E"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    {/* Blossoms */}
    {[
      { x: 56, y: 26, s: 0.95 },
      { x: 112, y: 50, s: 1.15 },
      { x: 146, y: 98, s: 0.9 },
      { x: 196, y: 46, s: 1.05 },
      { x: 222, y: 80, s: 0.78 },
      { x: 24, y: 46, s: 0.7 },
    ].map((b, idx) => (
      <g key={idx} transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}>
        {[0, 72, 144, 216, 288].map((a) => (
          <path
            key={a}
            d="M0 -2C-2.8 -6.5 -4.2 -10.5 -2.4 -13.2C-1.3 -14.7 -0.4 -13.5 0 -11.9C0.4 -13.5 1.3 -14.7 2.4 -13.2C4.2 -10.5 2.8 -6.5 0 -2Z"
            fill="#F3C7D1"
            stroke="#C76B82"
            strokeWidth="0.8"
            transform={`rotate(${a})`}
          />
        ))}
        <circle cx="0" cy="0" r="2.2" fill="#7D493C" />
      </g>
    ))}
    {/* Floating petals */}
    <path
      d="M92 114C96 111 101 113 102 117C98 119 94 117 92 114Z"
      fill="#ECC1CB"
      opacity="0.85"
    />
    <path
      d="M188 128C192 124 197 126 198 131C194 132 190 130 188 128Z"
      fill="#ECC1CB"
      opacity="0.75"
    />
  </svg>
);

export const ToriiDivider: React.FC<{ className?: string }> = ({
  className = 'w-full',
}) => (
  <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 bg-[#E4D5CB]" />
    <svg
      width="30"
      height="24"
      viewBox="0 0 36 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Kasagi curved top beam */}
      <path
        d="M3 6C12 8.5 24 8.5 33 6"
        stroke="#B8506B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Nuki lower tie beam */}
      <path
        d="M6.5 12.5H29.5"
        stroke="#6B4C3E"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Pillars */}
      <path
        d="M11 8V25M25 8V25M18 7.5V12.5"
        stroke="#6B4C3E"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
    <div className="h-px flex-1 bg-[#E4D5CB]" />
  </div>
);

export const PagodaSilhouette: React.FC<{ className?: string }> = ({
  className = 'w-16 h-24',
}) => (
  <svg
    viewBox="0 0 80 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Spire */}
    <path d="M40 8V26" stroke="#7A5A4B" strokeWidth="2" strokeLinecap="round" />
    <circle cx="40" cy="14" r="2" fill="#B8506B" />
    {/* 5 tiered eaves */}
    {[26, 42, 58, 74, 90].map((y, idx) => {
      const half = 12 + idx * 4;
      return (
        <g key={y}>
          <path
            d={`M${40 - half} ${y + 6} Q40 ${y - 2} ${40 + half} ${y + 6}`}
            stroke="#5C4033"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="#F3E5E7"
          />
          <rect
            x={40 - (half - 5)}
            y={y + 6}
            width={(half - 5) * 2}
            height="9"
            fill="#EFE3D8"
            stroke="#7A5A4B"
            strokeWidth="1"
          />
        </g>
      );
    })}
    {/* Base */}
    <rect
      x="14"
      y="105"
      width="52"
      height="6"
      rx="1"
      fill="#7A5A4B"
      opacity="0.7"
    />
  </svg>
);
