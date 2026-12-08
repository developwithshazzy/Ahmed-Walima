import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FloralPattern from './FloralEmbossing';
import WaxSeal from './WaxSeal';
import SparkleParticles from './SparkleParticles';
import weddingData from '../../data/wedding';

/**
 * Envelope Intro Screen
 * Full viewport luxury cream embossed paper envelope with 3D folding flaps,
 * tone-on-tone floral blind embossing, ivory/gold wax seal, and 3-second entrance transition.
 */
export const EnvelopeSection = ({ onOpenComplete }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  // Compute monogram initials from config (Groom's family hosting: "A&A")
  const groomInitial = weddingData.groom.firstName?.[0] || 'A';
  const brideInitial = weddingData.bride.firstName?.[0] || 'A';
  const monogram = `${groomInitial}&${brideInitial}`;

  const handleEnvelopeTap = () => {
    if (isOpening || isOpened) return;

    setIsOpening(true);

    // Schedule completion of the 3-second sequence
    setTimeout(() => {
      setIsOpened(true);
      if (onOpenComplete) {
        onOpenComplete();
      }
    }, 2900);
  };

  if (isOpened) {
    return null;
  }

  return (
    <div
      onClick={handleEnvelopeTap}
      className="absolute inset-0 z-30 w-full h-full overflow-hidden select-none cursor-pointer flex flex-col justify-between items-center bg-[#FBF8F3] touch-none"
      style={{
        perspective: '1400px',
        perspectiveOrigin: '50% 50%',
      }}
    >
      {/* Background Midnight Slate & Powder Blue Reveal Chamber behind the flaps */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpening ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 bg-gradient-to-b from-[#2B3A49] via-[#3B4C5D] to-[#2B3A49] flex items-center justify-center overflow-hidden"
      >
        {/* Subtle Interior Lining Pattern */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(210, 178, 109, 0.45) 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />

        {/* Soft Powder Blue & Champagne Gold Glow Core */}
        <div
          className="absolute w-72 h-72 rounded-full pointer-events-none transition-opacity duration-1000"
          style={{
            background:
              'radial-gradient(circle, rgba(210, 178, 109, 0.65) 0%, rgba(150, 175, 200, 0.35) 50%, transparent 75%)',
            filter: 'blur(30px)',
            opacity: isOpening ? 1 : 0,
          }}
        />

        {/* Champagne Gold Light Rays & Sparkle Burst */}
        <SparkleParticles isOpening={isOpening} />
      </motion.div>

      {/* =========================================================================
          THE ENVELOPE (4 Embossed Flaps Meeting at Center — Walima Palette)
          ========================================================================= */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        {/* 1. LEFT FLAP (Soft Ice Blue & Powder Blue linen paper flap) */}
        <motion.div
          animate={
            isOpening
              ? {
                  x: '-125%',
                  opacity: [1, 1, 0.4, 0],
                }
              : { x: '0%', opacity: 1 }
          }
          transition={{
            duration: 1.5,
            delay: 0.9,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="absolute top-0 -left-[1px] w-[calc(50%+2px)] h-full origin-left z-10"
          style={{
            clipPath: 'polygon(0% -1%, 100% 50%, 0% 101%)',
            background: 'linear-gradient(135deg, #EBF2F8 0%, #BDD1E2 60%, #96AFC8 100%)',
            boxShadow: 'inset 3px 0 10px rgba(59, 76, 93, 0.16)',
          }}
        >
          {/* Subtle flap bevel edge & embossing */}
          <div className="absolute inset-0 pointer-events-none">
            <FloralPattern opacity={0.28} className="scale-75 -translate-x-12" />
          </div>
          {/* Flap edge shadow line */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to right, transparent 80%, rgba(59, 76, 93, 0.16) 100%)',
            }}
          />
        </motion.div>

        {/* 2. RIGHT FLAP (Soft Ice Blue & Powder Blue linen paper flap) */}
        <motion.div
          animate={
            isOpening
              ? {
                  x: '125%',
                  opacity: [1, 1, 0.4, 0],
                }
              : { x: '0%', opacity: 1 }
          }
          transition={{
            duration: 1.5,
            delay: 0.9,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="absolute top-0 -right-[1px] w-[calc(50%+2px)] h-full origin-right z-10"
          style={{
            clipPath: 'polygon(100% -1%, 0% 50%, 100% 101%)',
            background: 'linear-gradient(225deg, #EBF2F8 0%, #BDD1E2 60%, #96AFC8 100%)',
            boxShadow: 'inset -3px 0 10px rgba(59, 76, 93, 0.16)',
          }}
        >
          {/* Subtle flap bevel edge & embossing */}
          <div className="absolute inset-0 pointer-events-none">
            <FloralPattern opacity={0.28} className="scale-75 translate-x-12" />
          </div>
          {/* Flap edge shadow line */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to left, transparent 80%, rgba(59, 76, 93, 0.16) 100%)',
            }}
          />
        </motion.div>

        {/* 3. BOTTOM FLAP (Crystal Ivory linen flap folding up) */}
        <motion.div
          animate={
            isOpening
              ? {
                  rotateX: 175,
                  opacity: [1, 1, 0.7, 0],
                  y: '10%',
                }
              : { rotateX: 0, opacity: 1, y: '0%' }
          }
          transition={{
            duration: 1.6,
            delay: 0.6,
            ease: [0.45, 0, 0.15, 1],
          }}
          className="absolute -bottom-[1px] left-0 w-full h-[calc(50%+2px)] origin-bottom z-14"
          style={{
            transformStyle: 'preserve-3d',
            clipPath: 'polygon(-1% 100%, 101% 100%, 50% 0%)',
            background: 'linear-gradient(0deg, #FBF8F3 0%, #F3F6FA 62%, #DCE7F2 100%)',
            filter: 'drop-shadow(0 -6px 12px rgba(59, 76, 93, 0.18))',
          }}
        >
          {/* Paper texture and blind floral embossing on bottom flap */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <FloralPattern opacity={0.32} className="scale-90 translate-y-16" />
          </div>

          {/* Champagne Gold hairline border trim on bottom triangle edges */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <polyline
              points="0,100 50,0 100,100"
              fill="none"
              stroke="rgba(210, 178, 109, 0.6)"
              strokeWidth="0.8"
            />
            <polyline
              points="2,100 50,4 98,100"
              fill="none"
              stroke="rgba(255, 255, 255, 0.9)"
              strokeWidth="0.5"
            />
          </svg>
        </motion.div>

        {/* 4. TOP FLAP (Crystal Ivory & Soft Ice Blue flap folding down) */}
        <motion.div
          animate={
            isOpening
              ? {
                  rotateX: -175,
                  opacity: [1, 1, 0.8, 0],
                  y: '-10%',
                }
              : { rotateX: 0, opacity: 1, y: '0%' }
          }
          transition={{
            duration: 1.6,
            delay: 0.5,
            ease: [0.45, 0, 0.15, 1],
          }}
          className="absolute -top-[1px] left-0 w-full h-[calc(50%+2px)] origin-top z-15"
          style={{
            transformStyle: 'preserve-3d',
            clipPath: 'polygon(-1% 0%, 101% 0%, 50% 100%)',
            background: 'linear-gradient(180deg, #FBF8F3 0%, #F4F7FB 55%, #D7E4F0 100%)',
            filter: 'drop-shadow(0 12px 18px rgba(59, 76, 93, 0.25))',
          }}
        >
          {/* Paper texture and blind floral embossing on top flap */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <FloralPattern opacity={0.35} className="scale-90 -translate-y-16" />
          </div>

          {/* Champagne Gold hairline border trim on top triangle edges */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <polyline
              points="0,0 50,100 100,0"
              fill="none"
              stroke="rgba(210, 178, 109, 0.7)"
              strokeWidth="0.85"
            />
            <polyline
              points="2,0 50,96 98,0"
              fill="none"
              stroke="rgba(255, 255, 255, 0.92)"
              strokeWidth="0.6"
            />
          </svg>

          {/* Soft shadow cast at the tip of the top flap */}
          <div
            className="absolute bottom-0 left-1/4 right-1/4 h-8 pointer-events-none opacity-40"
            style={{
              background:
                'radial-gradient(ellipse at 50% 100%, rgba(59, 76, 93, 0.38) 0%, transparent 70%)',
            }}
          />
        </motion.div>
      </div>

      {/* =========================================================================
          CENTER WAX SEAL (Cream/Ivory with Gold Monogram D&A)
          Brought to the FRONT so it sits proudly on top of all flaps
          ========================================================================= */}
      <div
        className="absolute inset-0 flex items-center justify-center z-50 pointer-events-auto"
        style={{
          transform: 'translateZ(80px)',
          transformStyle: 'preserve-3d',
        }}
      >
        <WaxSeal
          monogram={monogram}
          isOpening={isOpening}
          onClick={handleEnvelopeTap}
        />
      </div>

      {/* =========================================================================
          BOTTOM HINT: "Tap to open" with gentle pulse
          ========================================================================= */}
      <AnimatePresence>
        {!isOpening && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10, transition: { duration: 0.3 } }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="absolute bottom-10 z-25 flex flex-col items-center pointer-events-none"
          >
            <motion.div
              animate={{
                scale: [1, 1.06, 1],
                opacity: [0.75, 1, 0.75],
                y: [0, -3, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="flex flex-col items-center space-y-1.5"
            >
              {/* Subtle gold icon indicator */}
              <div className="w-6 h-6 rounded-full border border-gold/40 flex items-center justify-center bg-cream-100/60 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-deep animate-ping" />
              </div>

              {/* Hint text */}
              <p className="font-cinzel text-[10px] tracking-[0.25em] text-brown-dark/90 uppercase font-medium drop-shadow-sm">
                Tap to open
              </p>

              {/* Couple's celebratory whisper */}
              <p className="font-cormorant italic text-sm text-gold-deep tracking-wide font-medium">
                With the blessings of Allah
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          FINAL SCREEN-WIDE LIGHT CROSSFADE FLASH (t = 2.0s to 3.0s)
          ========================================================================= */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={
          isOpening
            ? {
                opacity: [0, 0, 0.3, 0.95, 0],
              }
            : { opacity: 0 }
        }
        transition={{
          duration: 2.9,
          times: [0, 0.55, 0.75, 0.9, 1],
          ease: 'easeInOut',
        }}
        className="absolute inset-0 bg-[#FBF8F3] z-40 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 100px rgba(189, 209, 226, 0.75)',
        }}
      />
    </div>
  );
};

export default EnvelopeSection;
