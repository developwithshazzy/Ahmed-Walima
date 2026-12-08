import React from 'react';
import { motion } from 'framer-motion';

/**
 * Hanging Lantern Component
 * Mughal / Moroccan golden fanoos with warm candle glow, subtle deep maroon halo accents,
 * and realistic pendulum swinging animation.
 */
const Lantern = ({ side = 'left', delay = 0, chainHeight = 60 }) => {
  return (
    <motion.div
      initial={{ rotate: side === 'left' ? -3 : 3 }}
      animate={{ rotate: side === 'left' ? [ -3.5, 3.5, -3.5 ] : [ 3.5, -3.5, 3.5 ] }}
      transition={{
        duration: 4.8,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      className="absolute top-0 z-20 flex flex-col items-center pointer-events-none origin-top"
      style={{
        left: side === 'left' ? '8px' : 'auto',
        right: side === 'right' ? '8px' : 'auto',
      }}
    >
      {/* Golden Chain Links */}
      <div
        className="w-[1.5px] bg-gradient-to-b from-gold-deep via-gold to-gold-deep opacity-80"
        style={{ height: `${chainHeight}px` }}
      />

      {/* Hanging Ring */}
      <div className="w-2.5 h-2.5 rounded-full border border-gold/70 -mt-1 bg-cream-100 shadow-sm" />

      {/* Lantern Body & Glow Wrapper */}
      <div className="relative flex items-center justify-center -mt-0.5">
        {/* Warm Ambient Glow with Subtle Deep Maroon (#7A1F2B) Outer Rim */}
        <motion.div
          animate={{
            scale: [0.95, 1.08, 0.95],
            opacity: [0.75, 0.95, 0.75],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute w-20 h-24 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(251, 248, 243, 0.85) 0%, rgba(210, 178, 109, 0.5) 45%, rgba(150, 175, 200, 0.35) 75%, transparent 100%)',
            filter: 'blur(10px)',
          }}
        />

        {/* Detailed Ornate Lantern SVG */}
        <svg
          width="42"
          height="76"
          viewBox="0 0 42 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative drop-shadow-[0_4px_8px_rgba(27,38,50,0.35)]"
        >
          {/* Top Cap & Finial */}
          <path
            d="M 21,2 L 23,6 L 27,10 L 21,12 L 15,10 L 19,6 Z"
            fill="#D2B26D"
            stroke="#8E6E2E"
            strokeWidth="0.8"
          />
          {/* Lantern Dome Roof */}
          <path
            d="M 12,12 C 12,12 21,8 30,12 L 34,18 L 8,18 Z"
            fill="url(#goldMetalGrad)"
            stroke="#8E6E2E"
            strokeWidth="0.8"
          />

          {/* Glass Chamber with Jali Pattern */}
          <rect
            x="9"
            y="18"
            width="24"
            height="34"
            rx="2"
            fill="url(#lanternGlowGrad)"
            stroke="#D2B26D"
            strokeWidth="1.2"
          />

          {/* Internal Candle / Diya Flame */}
          <ellipse cx="21" cy="38" rx="3.5" ry="7" fill="#FBF8F3" />
          <ellipse cx="21" cy="37" rx="2" ry="4" fill="#EDE0B8" />
          <line x1="21" y1="45" x2="21" y2="48" stroke="#3B4C5D" strokeWidth="1.2" />

          {/* Mughal Lattice / Jali Windows */}
          <path
            d="M 15,18 L 15,52 M 21,18 L 21,52 M 27,18 L 27,52"
            stroke="#D2B26D"
            strokeWidth="0.75"
            opacity="0.8"
          />
          <path
            d="M 9,26 L 33,26 M 9,35 L 33,35 M 9,44 L 33,44"
            stroke="#D2B26D"
            strokeWidth="0.75"
            opacity="0.8"
          />
          {/* Arch details in lantern panes */}
          <path
            d="M 15,26 C 15,22 21,20 21,20 C 21,20 27,22 27,26"
            stroke="#8E6E2E"
            strokeWidth="0.8"
            fill="none"
          />

          {/* Bottom Base */}
          <path
            d="M 8,52 L 34,52 L 30,58 L 12,58 Z"
            fill="url(#goldMetalGrad)"
            stroke="#8E6E2E"
            strokeWidth="0.8"
          />

          {/* Bottom Tassel / Drop Bead with Powder Blue Accent */}
          <circle cx="21" cy="62" r="2.5" fill="#96AFC8" stroke="#D2B26D" strokeWidth="0.7" />
          <path d="M 21,64 L 21,74" stroke="#D2B26D" strokeWidth="1.2" />
          <circle cx="21" cy="74" r="1.5" fill="#EDE0B8" />

          {/* Gradients */}
          <defs>
            <linearGradient id="goldMetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#EDE0B8" />
              <stop offset="45%" stop-color="#D2B26D" />
              <stop offset="85%" stop-color="#8E6E2E" />
              <stop offset="100%" stop-color="#FBF8F3" />
            </linearGradient>
            <radialGradient id="lanternGlowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#FBF8F3" stop-opacity="0.95" />
              <stop offset="40%" stop-color="#EDE0B8" stop-opacity="0.85" />
              <stop offset="75%" stop-color="#BDD1E2" stop-opacity="0.65" />
              <stop offset="100%" stop-color="#3B4C5D" stop-opacity="0.45" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </motion.div>
  );
};

export const HangingLanterns = () => {
  return (
    <>
      <Lantern side="left" chainHeight={45} delay={0} />
      <Lantern side="right" chainHeight={55} delay={1.2} />
    </>
  );
};

export default HangingLanterns;

