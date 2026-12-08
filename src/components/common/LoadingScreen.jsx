import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import weddingData from '../../data/wedding';

/**
 * Initial Loading Screen
 * Displays a luxury cream & gold medallion with the couple's monogram "D&A"
 * while web fonts, audio buffers, and essential assets initialize.
 */
export const LoadingScreen = ({ onLoaded }) => {
  const [isLoading, setIsLoading] = useState(true);

  // Monogram initials from config (Groom first: A&A)
  const monogram = `${weddingData.groom.firstName?.[0] || 'A'}&${weddingData.bride.firstName?.[0] || 'A'}`;

  useEffect(() => {
    let isMounted = true;

    // Check if web fonts are loaded
    const checkAssetsLoaded = async () => {
      try {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Fallback gracefully if document.fonts is not supported
      }

      // Keep minimum display of 800ms for smooth visual feel
      setTimeout(() => {
        if (isMounted) {
          setIsLoading(false);
          if (onLoaded) onLoaded();
        }
      }, 900);
    };

    checkAssetsLoaded();

    return () => {
      isMounted = false;
    };
  }, [onLoaded]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FBF8F3] select-none"
        >
          {/* Subtle Powder Blue & Champagne Gold Glow behind the Medallion */}
          <div
            className="absolute w-60 h-60 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(189, 209, 226, 0.55) 0%, rgba(210, 178, 109, 0.25) 45%, transparent 70%)',
              filter: 'blur(25px)',
            }}
          />

          {/* Medallion with Monogram */}
          <div className="relative flex items-center justify-center">
            {/* Rotating Delicate Gold Filigree Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute w-32 h-32 rounded-full border border-dashed border-gold/55 pointer-events-none"
            />

            {/* Inner Embossed Crystal Ivory & Ice Blue Seal */}
            <motion.div
              animate={{
                scale: [0.97, 1.03, 0.97],
                boxShadow: [
                  '0 8px 24px rgba(59, 76, 93, 0.14)',
                  '0 12px 32px rgba(150, 175, 200, 0.35)',
                  '0 8px 24px rgba(59, 76, 93, 0.14)',
                ],
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-[#FFFDFB] via-[#FBF8F3] to-[#DCE8F3] border-2 border-gold/60 flex flex-col items-center justify-center relative shadow-paper"
            >
              {/* Champagne Gold Monogram */}
              <span
                className="font-cormorant italic text-3xl font-bold tracking-wider pt-1 select-none"
                style={{
                  background:
                    'linear-gradient(135deg, #D2B26D 0%, #B59249 50%, #3B4C5D 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {monogram}
              </span>

              {/* Tiny Botanical Motif */}
              <span className="text-[8px] text-gold-deep/70 select-none -mt-1">
                ❦
              </span>
            </motion.div>
          </div>

          {/* Loading Subtitle */}
          <div className="mt-8 text-center space-y-1">
            <p className="font-cinzel text-xs tracking-[0.3em] uppercase text-brown-dark font-medium">
              Loading Invitation
            </p>
            <p className="font-cormorant text-xs text-gold-deep italic tracking-wider">
              With the blessings of Allah
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;

