import React from 'react';
import { motion } from 'framer-motion';
import DateFlourish from './DateFlourish';
import weddingData from '../../data/wedding';
import { Sparkles } from 'lucide-react';

/**
 * The Date Section
 * Displays Day, Month, and Year (24 December 2026) directly on luxury embossed cards
 * without any scratch layer, followed by the floral flourish and Save the Date banner.
 */
export const DateSection = () => {
  const { eventDate, scratchCard } = weddingData;

  const dateCards = [
    {
      label: 'DAY',
      value: eventDate.day,
      sublabel: eventDate.dayOfWeek,
    },
    {
      label: 'MONTH',
      value: eventDate.month,
      sublabel: eventDate.hijriMonth || 'Rajab',
    },
    {
      label: 'YEAR',
      value: eventDate.year,
      sublabel: '1448 AH',
    },
  ];

  return (
    <section
      id="section-date"
      className="relative w-full py-10 px-4 flex flex-col items-center justify-center bg-cream-100 text-center overflow-hidden border-t border-b border-powder/35"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 50%, rgba(251, 248, 243, 0.96) 0%, rgba(226, 236, 245, 0.92) 68%, rgba(189, 209, 226, 0.55) 100%)',
      }}
    >
      {/* Background Soft Powder Blue & Champagne Gold Ambient Glow */}
      <div
        className="absolute w-72 h-44 rounded-full pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(ellipse, rgba(150, 175, 200, 0.45) 0%, rgba(210, 178, 109, 0.2) 60%, transparent 80%)',
          filter: 'blur(25px)',
        }}
      />

      {/* =========================================================================
          SECTION HEADING: "The Date" with gold diamond ornaments on both sides
          ========================================================================= */}
      <div className="z-10 space-y-1.5 mb-6">
        <div className="flex items-center justify-center space-x-3">
          {/* Left Gold Diamond Ornament */}
          <span className="text-gold-deep text-xs sm:text-sm drop-shadow-sm select-none">
            ◆
          </span>
          <span className="w-8 h-[1px] bg-gradient-to-r from-transparent via-gold-deep/60 to-gold-deep" />

          {/* Heading */}
          <h2 className="font-cinzel text-xl sm:text-2xl font-bold tracking-[0.25em] text-brown-dark uppercase drop-shadow-sm">
            The Date
          </h2>

          {/* Right Gold Diamond Ornament */}
          <span className="w-8 h-[1px] bg-gradient-to-l from-transparent via-gold-deep/60 to-gold-deep" />
          <span className="text-gold-deep text-xs sm:text-sm drop-shadow-sm select-none">
            ◆
          </span>
        </div>

        {/* Subtext */}
        <p className="font-cormorant text-xs sm:text-sm text-brown-light italic tracking-wider">
          {scratchCard?.instruction || 'Mark your calendar for our special day'}
        </p>
      </div>

      {/* =========================================================================
          DATE CARDS: Day, Month, Year (Directly Visible — No Scratch Layer)
          ========================================================================= */}
      <div className="z-10 w-full max-w-[340px] flex items-center justify-center gap-3 sm:gap-4 px-2">
        {dateCards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.65, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-1 min-w-[95px] max-w-[110px] aspect-square select-none"
          >
            <div className="w-full h-full rounded-2xl bg-gradient-to-b from-[#FFFDFB] via-[#FBF8F3] to-[#E6EFF7] p-2 flex flex-col items-center justify-between shadow-emboss border border-gold/50 relative overflow-hidden">
              {/* Subtle Inner Arch Filigree */}
              <div className="absolute inset-1 rounded-xl border border-dashed border-powder/55 pointer-events-none" />

              {/* Card Header Label ("DAY", "MONTH", "YEAR") */}
              <span className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.2em] text-gold-deep font-semibold uppercase pt-1">
                {card.label}
              </span>

              {/* Date Value ("25", "December", "2026") */}
              <div className="my-auto text-center flex flex-col items-center justify-center">
                <span
                  className={`font-cormorant font-bold text-[#3B4C5D] leading-none tracking-tight ${
                    card.value.length > 5
                      ? 'text-lg sm:text-xl'
                      : 'text-2xl sm:text-3xl'
                  }`}
                  style={{
                    textShadow:
                      '0 1px 2px rgba(255,255,255,0.85), 0 2px 4px rgba(59,76,93,0.14)',
                  }}
                >
                  {card.value}
                </span>
                {card.sublabel && (
                  <span className="font-cormorant text-[10px] text-brown-light/90 italic mt-0.5">
                    {card.sublabel}
                  </span>
                )}
              </div>

              {/* Tiny Decorative Botanical Accent */}
              <span className="text-[7px] text-gold-deep/75 pb-0.5">❦</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* =========================================================================
          DECORATIVE GOLD LINE-ART ARCH / FLORAL FLOURISH
          ========================================================================= */}
      <DateFlourish />

      {/* =========================================================================
          CELEBRATION BANNER: Directly Displayed Below the Cards (Midnight Slate & Powder Blue)
          ========================================================================= */}
      <div className="z-10 mt-2 px-5 py-2.5 rounded-full bg-cream-50/95 border border-powder/60 shadow-paper flex items-center space-x-2 text-center">
        <Sparkles className="w-4 h-4 text-gold-deep fill-gold/25 animate-pulse" />
        <span className="font-cormorant italic text-xl sm:text-2xl text-[#3B4C5D] leading-none pt-0.5 font-semibold">
          {scratchCard?.revealedMessage || 'Save the Date! ✨'}
        </span>
        <span className="font-cormorant text-xs sm:text-[13px] font-bold uppercase text-[#3B4C5D] tracking-wider">
          • {eventDate.formatted}
        </span>
      </div>
    </section>
  );
};

export default DateSection;
