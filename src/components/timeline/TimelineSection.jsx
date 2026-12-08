import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import TimelineIcon from './TimelineIcons';
import weddingData from '../../data/wedding';

/**
 * Wedding Timeline Section
 * Vertical center gold line with animated drawing progress as the user scrolls,
 * diamond node connectors, and alternating left/right event cards.
 */
export const TimelineSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 70%'],
  });

  const scaleYProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const { timeline } = weddingData;

  return (
    <section
      ref={containerRef}
      id="section-timeline"
      className="relative w-full py-12 px-3 sm:px-5 rounded-3xl bg-gradient-to-b from-[#FBF8F3] via-[#EFF4F9] to-[#E2ECF5] border border-powder/40 overflow-hidden"
    >
      {/* =========================================================================
          SECTION HEADING: "Walima Timeline" + Ornamental Underline
          ========================================================================= */}
      <div className="text-center z-10 mb-10 space-y-2">
        <h2 className="font-cinzel text-xl sm:text-2xl font-bold tracking-[0.25em] text-brown-dark uppercase drop-shadow-sm">
          Walima Timeline
        </h2>

        {/* Thin Ornamental Underline with Center Diamond */}
        <div className="flex items-center justify-center space-x-2">
          <span className="w-12 h-[1px] bg-gradient-to-r from-transparent via-gold/60 to-gold-deep" />
          <span className="text-gold-deep text-xs">◆</span>
          <span className="w-12 h-[1px] bg-gradient-to-l from-transparent via-gold/60 to-gold-deep" />
        </div>
      </div>

      {/* =========================================================================
          TIMELINE CONTAINER (Central Line + Alternating Left/Right Events)
          ========================================================================= */}
      <div className="relative w-full max-w-[370px] mx-auto py-2">
        {/* Background Inactive Center Track */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-powder/45" />

        {/* Animated Powder Blue & Midnight Slate Center Line that draws downward on scroll */}
        <motion.div
          style={{ scaleY: scaleYProgress }}
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#3B4C5D] via-[#96AFC8] to-[#3B4C5D] origin-top z-10 shadow-[0_0_8px_rgba(150,175,200,0.65)]"
        />

        {/* Timeline Events Loop */}
        <div className="relative z-20 space-y-8 sm:space-y-10">
          {timeline.map((event, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25, x: isEven ? -20 : 20 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
                className={`relative flex items-center ${
                  isEven ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Event Content Card (Width: ~44% to leave space for center node) */}
                <div
                  className={`w-[44%] ${
                    isEven ? 'text-right pr-3 sm:pr-4' : 'text-left pl-3 sm:pl-4'
                  }`}
                >
                  <div className="inline-block py-2 px-3 sm:py-2.5 sm:px-3.5 rounded-2xl bg-cream-50/95 border border-powder/50 shadow-paper backdrop-blur-[2px]">
                    {/* Time Pill */}
                    <span className="font-cinzel text-[10px] sm:text-[11px] font-bold text-[#3B4C5D] tracking-wider uppercase block">
                      {event.time}
                    </span>

                    {/* Title */}
                    <h3 className="font-cormorant text-sm sm:text-base font-bold text-brown-dark leading-snug mt-0.5">
                      {event.title}
                    </h3>
                  </div>
                </div>

                {/* Central Diamond Node + Gold Icon */}
                <div className="absolute left-1/2 -translate-x-1/2 z-30 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-b from-[#FFFDFB] to-[#E2ECF5] border border-gold shadow-[0_2px_8px_rgba(59,76,93,0.2)] flex items-center justify-center text-gold-deep"
                  >
                    <TimelineIcon name={event.icon} className="w-4 h-4 sm:w-5 sm:h-5 text-gold-deep" />
                  </motion.div>
                </div>

                {/* Empty Balancing Spacer for Alternating Layout */}
                <div className="w-[44%]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;

