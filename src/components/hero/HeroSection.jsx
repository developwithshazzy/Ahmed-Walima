import React from 'react';
import { motion } from 'framer-motion';
import HangingLanterns from './HangingLanterns';
import CornerFlorals from './CornerFlorals';
import GoldDust from './GoldDust';
import weddingData from '../../data/wedding';

/**
 * Hero Screen
 * - Full-bleed background with hero.jpg (Grand Mosque sunset couple)
 * - Warm atmospheric gradient overlays for high-contrast legibility
 * - Hanging golden lanterns and ambient gold dust particles
 * - Parents' formal announcement paragraph
 * - Bride & Groom names in large script (date omitted here as requested)
 * - Scroll down indicator
 */
export const HeroSection = ({ isVisible = true }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.1,
      },
    },
  };

  const itemFadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.section
      id="section-hero"
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      className="relative min-h-[100dvh] sm:min-h-[844px] w-full flex flex-col justify-between items-center px-4 py-8 overflow-hidden select-none"
    >
      {/* =========================================================================
          FULL BACKGROUND IMAGE: hero.jpg
          ========================================================================= */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <img
          src="/hero.jpeg"
          alt="Ahmed and Areeba Walima Celebration"
          className="w-full h-full object-cover object-[center_35%] scale-105"
        />

        {/* Multi-layered Midnight Slate & Powder Blue cinematic gradient overlays */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(27, 38, 50, 0.88) 0%, rgba(43, 58, 73, 0.68) 30%, rgba(59, 76, 93, 0.42) 55%, rgba(27, 38, 50, 0.9) 100%)',
          }}
        />

        {/* Soft Powder Blue & Champagne Gold Glow Core */}
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(189, 209, 226, 0.35) 0%, rgba(150, 175, 200, 0.2) 55%, transparent 80%)',
          }}
        />
      </div>

      {/* Floating Gold Dust Particles */}
      <GoldDust count={26} />

      {/* Hanging Golden Lanterns (Top-left & Top-right) */}
      <HangingLanterns />

      {/* Corner Floral Garlands */}
      <CornerFlorals position="top-left" />
      <CornerFlorals position="top-right" />

      {/* =========================================================================
          1. TOP SECTION: Bismillah, Parents Announcement & "The Wedding Celebration of"
          All shifted up into the top area to seamlessly fill the space below Bismillah
          ========================================================================= */}
      <div className="w-full max-w-[380px] mx-auto text-center z-10 pt-3 sm:pt-5 space-y-2">
        {/* Arabic Calligraphy: Bismillah */}
        <motion.div variants={itemFadeUp}>
          <p className="font-amiri text-gold-light text-2xl sm:text-3xl font-bold tracking-wider drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] select-none">
            {weddingData.bismillah}
          </p>
        </motion.div>

        {/* Decorative Gold Diamond Ornament */}
        <motion.div
          variants={itemFadeUp}
          className="flex items-center justify-center space-x-3 pt-0.5"
        >
          <span className="w-12 h-[0.75px] bg-gradient-to-r from-transparent via-gold-light/60 to-gold-light" />
          <span className="text-gold-light text-xs drop-shadow-sm">◆</span>
          <span className="w-12 h-[0.75px] bg-gradient-to-l from-transparent via-gold-light/60 to-gold-light" />
        </motion.div>

        {/* Parents' Line (Groom's Parents: Mr. & Mrs. Zafar Iqbal) */}
        <motion.h2
          variants={itemFadeUp}
          className="font-cormorant text-lg sm:text-xl italic font-semibold text-[#FBF8F3] leading-snug drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] px-2"
        >
          {weddingData.parentsAnnouncement}
        </motion.h2>

        {/* Invitation Sub-line */}
        <motion.p
          variants={itemFadeUp}
          className="font-cormorant text-sm sm:text-base italic tracking-[0.12em] text-gold-light font-medium leading-none drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)]"
        >
          Invites you to
        </motion.p>

        {/* Delicate Lead Tag */}
        <motion.p
          variants={itemFadeUp}
          className="font-cinzel text-xs sm:text-[13px] tracking-[0.28em] text-[#FBF8F3] uppercase font-semibold drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] pt-0.5"
        >
          The Walima Celebration of
        </motion.p>
      </div>

      {/* =========================================================================
          2. CENTER SECTION: Groom & Bride Names in Prominent Script (Groom First)
          ========================================================================= */}
      <div className="w-full max-w-[380px] mx-auto text-center z-10 my-auto py-2">
        <motion.div variants={itemFadeUp} className="space-y-2">
          <h1
            className="font-cormorant italic font-semibold text-[50px] sm:text-[62px] text-[#FBF8F3] leading-tight select-none py-1"
            style={{
              textShadow:
                '0 2px 14px rgba(27, 38, 50, 0.95), 0 0 25px rgba(210, 178, 109, 0.45)',
            }}
          >
            {weddingData.groom.firstName}{' '}
            <span className="font-cormorant text-3xl sm:text-4xl text-gold-light inline-block mx-1.5 font-light italic opacity-95">
              &amp;
            </span>{' '}
            {weddingData.bride.firstName}
          </h1>

          {/* Thin Gold Divider */}
          <div className="flex items-center justify-center space-x-2 pt-1">
            <span className="w-10 h-[0.5px] bg-gold-light/45" />
            <span className="text-[11px] text-gold-light">❦</span>
            <span className="w-10 h-[0.5px] bg-gold-light/45" />
          </div>
        </motion.div>
      </div>

      {/* Bottom spacer for the persistent floating Scroll Down indicator */}
      <div className="h-12 w-full pointer-events-none" />
    </motion.section>
  );
};

export default HeroSection;
