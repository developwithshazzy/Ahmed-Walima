import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * Persistent Floating "Scroll down" Button
 * Stays visible at the bottom of the screen while scrolling through the invitation,
 * and smoothly hides once the user reaches the end of the page.
 * Works seamlessly on both mobile (window scroll) and desktop (phone frame container scroll).
 */
export const ScrollDownButton = ({ containerRef, enabled = false }) => {
  const [showButton, setShowButton] = useState(true);

  const isContainerScrollable = useCallback(() => {
    const el = containerRef?.current;
    if (!el) return false;
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    return (
      (overflowY === 'auto' || overflowY === 'scroll') &&
      el.scrollHeight > el.clientHeight + 10
    );
  }, [containerRef]);

  const checkScrollPosition = useCallback(() => {
    if (!enabled) return;

    const threshold = 50; // Hide when within 50px of the bottom of the page
    const el = containerRef?.current;

    if (isContainerScrollable() && el) {
      const distanceFromBottom = el.scrollHeight - (el.scrollTop + el.clientHeight);
      setShowButton(distanceFromBottom > threshold);
    } else {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const distanceFromBottom = docHeight - (scrollTop + viewportHeight);
      setShowButton(distanceFromBottom > threshold);
    }
  }, [containerRef, enabled, isContainerScrollable]);

  useEffect(() => {
    if (!enabled) return;

    // Initial check (and slight delayed check after animations settle)
    checkScrollPosition();
    const timer = setTimeout(checkScrollPosition, 350);

    const el = containerRef?.current;
    window.addEventListener('scroll', checkScrollPosition, { passive: true });
    window.addEventListener('resize', checkScrollPosition, { passive: true });
    if (el) {
      el.addEventListener('scroll', checkScrollPosition, { passive: true });
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', checkScrollPosition);
      window.removeEventListener('resize', checkScrollPosition);
      if (el) {
        el.removeEventListener('scroll', checkScrollPosition);
      }
    };
  }, [enabled, containerRef, checkScrollPosition]);

  const handleScrollDown = () => {
    const el = containerRef?.current;
    if (isContainerScrollable() && el) {
      el.scrollBy({
        top: Math.round(el.clientHeight * 0.72),
        behavior: 'smooth',
      });
    } else {
      window.scrollBy({
        top: Math.round(window.innerHeight * 0.72),
        behavior: 'smooth',
      });
    }
  };

  return (
    <AnimatePresence>
      {enabled && showButton && (
        <motion.button
          type="button"
          onClick={handleScrollDown}
          aria-label="Scroll down"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14, transition: { duration: 0.25 } }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-40 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#B59249] via-[#D2B26D] to-[#B59249] hover:from-[#A3813B] hover:via-[#C7A55C] hover:to-[#A3813B] border-2 border-[#FBF8F3]/90 shadow-[0_6px_22px_rgba(27,38,50,0.45)] flex items-center space-x-1.5 cursor-pointer active:scale-95 transition-all"
        >
          <span className="font-cinzel text-[10px] tracking-[0.22em] text-[#1E2A36] uppercase font-bold">
            Scroll down
          </span>
          <motion.span
            animate={{ y: [0, 3, 0] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="inline-flex items-center"
          >
            <ChevronDown className="w-3.5 h-3.5 text-[#1E2A36] stroke-[2.6]" />
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollDownButton;
