import React from 'react';

/**
 * DateFlourish Component
 * Decorative gold line-art arch and floral flourish beneath the scratch cards.
 * Features Mughal symmetry, floral scrollwork, and subtle deep maroon accents.
 */
export const DateFlourish = () => {
  return (
    <div className="w-full max-w-[280px] mx-auto my-3 pointer-events-none select-none flex items-center justify-center">
      <svg
        viewBox="0 0 280 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto filter drop-shadow-[0_1px_2px_rgba(255,255,255,0.7)]"
      >
        {/* Center Diamond Ornament */}
        <path
          d="M 140,15 L 144,20 L 140,25 L 136,20 Z"
          fill="#D2B26D"
          stroke="#8E6E2E"
          strokeWidth="0.8"
        />
        <circle cx="140" cy="20" r="1.5" fill="#3B4C5D" />

        {/* Left Side Scrollwork */}
        <path
          d="M 132,20 C 115,20 100,10 82,12 C 64,14 55,25 35,22 C 25,20 18,15 10,20"
          stroke="url(#flourishGold)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 108,18 Q 100,28 88,24 Q 80,20 85,14"
          stroke="#D2B26D"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <path
          d="M 60,18 C 55,10 42,12 45,22"
          stroke="#D2B26D"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        {/* Left End Droplet */}
        <circle cx="10" cy="20" r="2" fill="#D2B26D" />
        <circle cx="28" cy="18" r="1.2" fill="#96AFC8" />

        {/* Right Side Scrollwork (Mirror) */}
        <path
          d="M 148,20 C 165,20 180,10 198,12 C 216,14 225,25 245,22 C 255,20 262,15 270,20"
          stroke="url(#flourishGold)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 172,18 Q 180,28 192,24 Q 200,20 195,14"
          stroke="#D2B26D"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <path
          d="M 220,18 C 225,10 238,12 235,22"
          stroke="#D2B26D"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        {/* Right End Droplet */}
        <circle cx="270" cy="20" r="2" fill="#D2B26D" />
        <circle cx="252" cy="18" r="1.2" fill="#96AFC8" />

        {/* Small Upper Arch Crown */}
        <path
          d="M 125,15 Q 140,6 155,15"
          stroke="#D2B26D"
          strokeWidth="0.8"
          fill="none"
        />
        <circle cx="140" cy="8" r="1.2" fill="#D2B26D" />

        {/* Gradients */}
        <defs>
          <linearGradient id="flourishGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#96AFC8" stop-opacity="0.35" />
            <stop offset="25%" stop-color="#D2B26D" />
            <stop offset="50%" stop-color="#EDE0B8" />
            <stop offset="75%" stop-color="#D2B26D" />
            <stop offset="100%" stop-color="#96AFC8" stop-opacity="0.35" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default DateFlourish;

