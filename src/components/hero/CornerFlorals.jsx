import React from 'react';
import { motion } from 'framer-motion';

/**
 * CornerFlorals Component
 * Luxurious champagne and ivory roses, golden foliage, and deep maroon (#7A1F2B) accent rosebuds
 * positioned at the arch corners with a gentle organic sway animation.
 */
export const CornerFlorals = ({ position = 'top-left' }) => {
  const isLeft = position.includes('left');
  const isTop = position.includes('top');

  return (
    <motion.div
      animate={{
        rotate: isLeft ? [-1.5, 2, -1.5] : [1.5, -2, 1.5],
        y: [0, -3, 0],
      }}
      transition={{
        duration: 5.5,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: isLeft ? 0 : 1.5,
      }}
      className={`absolute z-25 pointer-events-none ${
        isTop ? 'top-0' : 'bottom-0'
      } ${isLeft ? 'left-0 origin-top-left' : 'right-0 origin-top-right'}`}
      style={{
        transform: !isLeft ? 'scaleX(-1)' : undefined,
      }}
    >
      <svg
        width="110"
        height="110"
        viewBox="0 0 110 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="filter drop-shadow-[0_4px_8px_rgba(59,76,93,0.25)]"
      >
        {/* Soft Champagne Gold Branches / Vine Sprigs */}
        <path
          d="M 5,5 Q 35,25 75,18 Q 95,15 105,8"
          stroke="#D2B26D"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 5,5 Q 25,45 20,85 Q 18,98 10,105"
          stroke="#D2B26D"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Soft Ice Blue & Champagne Gold Leaves */}
        <path
          d="M 45,20 C 58,12 68,18 70,26 C 58,30 48,25 45,20 Z"
          fill="#BDD1E2"
          stroke="#D2B26D"
          strokeWidth="0.8"
        />
        <path
          d="M 22,48 C 14,60 20,70 28,72 C 32,60 27,50 22,48 Z"
          fill="#BDD1E2"
          stroke="#D2B26D"
          strokeWidth="0.8"
        />
        <path
          d="M 75,18 C 88,14 96,22 96,30 C 84,32 78,24 75,18 Z"
          fill="#EDE0B8"
          stroke="#D2B26D"
          strokeWidth="0.6"
        />

        {/* Powder Blue (#96AFC8) Hydrangea / Rosebud Accent */}
        <g transform="translate(68, 38)">
          <path
            d="M 0,0 C 6,-8 14,-6 15,2 C 16,10 6,14 0,12 C -6,10 -6,2 0,0 Z"
            fill="#96AFC8"
            stroke="#3B4C5D"
            strokeWidth="0.8"
          />
          <path
            d="M 2,2 C 6,-2 10,0 11,5 C 11,8 6,10 3,9"
            stroke="#FBF8F3"
            strokeWidth="0.6"
            fill="none"
          />
          <path d="M 0,12 L -4,18" stroke="#62768A" strokeWidth="1" />
        </g>

        {/* Secondary Powder Blue Petal Accent */}
        <g transform="translate(28, 78)">
          <path
            d="M 0,0 C 8,-4 14,2 12,8 C 10,14 2,12 0,6 Z"
            fill="#96AFC8"
            stroke="#3B4C5D"
            strokeWidth="0.7"
          />
        </g>

        {/* Main Crystal Ivory / White Rose Bloom with Ice Blue Highlights */}
        <g transform="translate(36, 36)">
          {/* Outer Petals */}
          <circle cx="0" cy="0" r="22" fill="#FBF8F3" stroke="#BDD1E2" strokeWidth="0.8" />
          <path
            d="M -16,-8 C -12,-20 12,-20 16,-8 C 22,6 8,20 -2,22 C -14,22 -22,8 -16,-8 Z"
            fill="#EFF4F9"
            stroke="#BDD1E2"
            strokeWidth="0.7"
          />
          {/* Mid Layer Petals */}
          <path
            d="M -10,-5 C -8,-14 8,-14 10,-5 C 14,4 5,13 -1,14 C -8,14 -13,5 -10,-5 Z"
            fill="#FBF8F3"
            stroke="#D2B26D"
            strokeWidth="0.5"
          />
          {/* Core Swirl */}
          <path
            d="M -4,-2 C -2,-7 4,-7 5,-2 C 7,3 2,7 -1,7 C -4,7 -6,3 -4,-2 Z"
            fill="#BDD1E2"
          />
          <path
            d="M -1,-1 Q 2,-4 3,-1 Q 4,2 1,3 Q -2,2 -1,-1"
            stroke="#3B4C5D"
            strokeWidth="0.7"
            fill="none"
          />
        </g>

        {/* Small Crystal Ivory Rosebud */}
        <g transform="translate(14, 22)">
          <ellipse cx="0" cy="0" rx="10" ry="11" fill="#FBF8F3" stroke="#BDD1E2" strokeWidth="0.7" />
          <path
            d="M -4,-4 C -2,-9 4,-9 5,-3 C 6,3 1,7 -2,6"
            stroke="#D2B26D"
            strokeWidth="0.6"
            fill="none"
          />
        </g>

        {/* Champagne Gold Bead Stamens / Sparkles */}
        <circle cx="56" cy="18" r="1.5" fill="#D2B26D" />
        <circle cx="20" cy="62" r="1.5" fill="#D2B26D" />
        <circle cx="82" cy="42" r="1.2" fill="#EDE0B8" />
      </svg>
    </motion.div>
  );
};

export default CornerFlorals;

