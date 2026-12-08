import React from 'react';
import { motion } from 'framer-motion';

/**
 * WaxSeal Component
 * Luxury cream/ivory wax seal with a raised outer rim, glossy highlights,
 * organic molten wax contours, and an embossed gold monogram (e.g. "D&A").
 * Handles the tap glow burst and cracking/fade transition.
 */
export const WaxSeal = ({ monogram = 'D&A', isOpening = false, onClick }) => {
  return (
    <div className="relative flex items-center justify-center cursor-pointer select-none">
      {/* Golden Aura / Light Burst when tapped */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={
          isOpening
            ? {
                opacity: [0, 1, 0.9, 0],
                scale: [0.8, 1.4, 2.2, 3],
              }
            : {
                opacity: [0.35, 0.65, 0.35],
                scale: [0.98, 1.04, 0.98],
              }
        }
        transition={
          isOpening
            ? { duration: 1.2, ease: 'easeOut' }
            : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
        }
        className="absolute w-36 h-36 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(210, 178, 109, 0.85) 0%, rgba(150, 175, 200, 0.45) 45%, rgba(150, 175, 200, 0) 70%)',
          filter: 'blur(8px)',
        }}
      />

      {/* Main Wax Seal Disk */}
      <motion.div
        animate={
          isOpening
            ? {
                scale: [1, 1.18, 1.15, 0.85, 0],
                opacity: [1, 1, 0.9, 0.4, 0],
                rotate: [0, 2, -2, 6, 0],
                filter: [
                  'brightness(1)',
                  'brightness(1.5) drop-shadow(0 0 25px rgba(245,230,184,1))',
                  'brightness(2) drop-shadow(0 0 40px rgba(245,230,184,1))',
                  'brightness(1.2)',
                  'brightness(0.8)',
                ],
              }
            : {
                scale: 1,
                opacity: 1,
              }
        }
        transition={
          isOpening
            ? { duration: 1.1, ease: [0.25, 1, 0.5, 1] }
            : { duration: 0.2 }
        }
        whileHover={!isOpening ? { scale: 1.05 } : {}}
        whileTap={!isOpening ? { scale: 0.97 } : {}}
        onClick={onClick}
        className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center z-50"
        style={{
          transform: 'translateZ(80px)',
          // Realistic wax color: Powder Blue & Midnight Slate Walima seal
          background:
            'radial-gradient(circle at 35% 30%, #BDD1E2 0%, #96AFC8 42%, #5C7691 82%, #3B4C5D 100%)',
          boxShadow: `
            0 12px 24px -4px rgba(59, 76, 93, 0.45),
            0 6px 12px -2px rgba(59, 76, 93, 0.28),
            inset 2px 2px 4px rgba(251, 248, 243, 0.75),
            inset -3px -3px 6px rgba(30, 42, 54, 0.45)
          `,
        }}
      >
        {/* Organic Molten Wax Scalloped Outer Edge */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <path
            d="M 50,5 
               C 62,4 72,10 81,18 
               C 90,26 96,37 95,50 
               C 96,62 89,73 81,81 
               C 72,89 61,95 49,95 
               C 36,96 26,89 18,81 
               C 10,72 4,61 5,49 
               C 4,37 10,26 19,18 
               C 28,10 38,4 50,5 Z"
            fill="none"
            stroke="rgba(255, 255, 255, 0.6)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Outer Raised Lip / Rim */}
        <div
          className="absolute inset-1.5 sm:inset-2 rounded-full pointer-events-none"
          style={{
            border: '2px solid rgba(210, 178, 109, 0.65)',
            boxShadow: `
              inset 1.5px 1.5px 3px rgba(251, 248, 243, 0.7),
              inset -1.5px -1.5px 3px rgba(30, 42, 54, 0.35),
              1px 1px 2px rgba(251, 248, 243, 0.45)
            `,
          }}
        />

        {/* Inner Recessed Disk */}
        <div
          className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-col items-center justify-center"
          style={{
            background:
              'radial-gradient(circle at 45% 45%, #556D85 0%, #3B4C5D 70%, #2B3A49 100%)',
            boxShadow: `
              inset 2px 2px 4px rgba(20, 30, 40, 0.5),
              inset -2px -2px 4px rgba(189, 209, 226, 0.4),
              0 1px 2px rgba(251, 248, 243, 0.3)
            `,
          }}
        >
          {/* Subtle Beaded Circle Accent */}
          <div
            className="absolute inset-1 rounded-full border border-dashed border-gold/55 pointer-events-none"
            style={{ strokeDasharray: '2 3' }}
          />

          {/* Champagne Gold & Crystal Ivory Monogram */}
          <div className="relative flex items-center justify-center">
            <span
              className="font-cormorant italic text-xl sm:text-2xl font-bold tracking-wider select-none leading-none pt-0.5 text-[#FBF8F3]"
              style={{
                textShadow: '0 1px 3px rgba(27, 38, 50, 0.75), 0 0 8px rgba(210, 178, 109, 0.55)',
              }}
            >
              {monogram}
            </span>
          </div>

          {/* Tiny Botanical Motif beneath monogram */}
          <span className="text-[9px] text-gold-light/90 select-none -mt-0.5">
            ❦
          </span>
        </div>

        {/* Realistic Glossy Specular Arc across upper rim */}
        <div
          className="absolute top-1 left-3 right-3 h-5 rounded-t-full pointer-events-none opacity-70"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0) 100%)',
            clipPath: 'ellipse(45% 80% at 50% 10%)',
          }}
        />

        {/* Seal Crack Lines Overlay on tap */}
        {isOpening && (
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full pointer-events-none z-30"
            style={{
              filter: 'drop-shadow(0 0 4px #FFEAB5)',
            }}
          >
            <motion.path
              d="M 50,10 L 48,35 L 53,46 L 46,62 L 54,80 L 50,92"
              fill="none"
              stroke="#FFF8E7"
              strokeWidth="2.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
            <motion.path
              d="M 20,48 L 40,51 L 52,47 L 68,52 L 85,46"
              fill="none"
              stroke="#FFEAB5"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            />
          </svg>
        )}
      </motion.div>
    </div>
  );
};

export default WaxSeal;

