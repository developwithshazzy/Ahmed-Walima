import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';

/**
 * ScratchCard Component
 * Real HTML5 Canvas gold foil scratch card.
 * - Supports touch and mouse with touch-action: none
 * - Smooth brush stroke interpolation
 * - Computes scratched percentage via pixel alpha
 * - Auto-clears at ~55% with a soft fade, haptic vibration, and gold sparkle burst
 */
export const ScratchCard = ({
  label,
  value,
  sublabel,
  onRevealed,
  cardIndex = 0,
}) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isScratching, setIsScratching] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [revealProgress, setRevealProgress] = useState(0);
  const lastPointRef = useRef(null);
  const isCheckingRef = useRef(false);
  const scratchCountRef = useRef(0);

  // Initialize and paint the luxurious gold foil layer onto the canvas
  const initGoldFoilCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;

    // Reset composite operation
    ctx.globalCompositeOperation = 'source-over';

    // 1. Rich Royal Bridal Maroon Foil Gradient (Matches Bride's Suit)
    const maroonGrad = ctx.createLinearGradient(0, 0, w, h);
    maroonGrad.addColorStop(0, '#420B13');
    maroonGrad.addColorStop(0.2, '#7A1F2B');
    maroonGrad.addColorStop(0.45, '#962536');
    maroonGrad.addColorStop(0.68, '#6B1723');
    maroonGrad.addColorStop(0.85, '#852030');
    maroonGrad.addColorStop(1, '#380910');

    ctx.fillStyle = maroonGrad;
    ctx.fillRect(0, 0, w, h);

    // 2. Gold & Pearl Glitter Sparkle Specks
    for (let i = 0; i < 48; i++) {
      const rx = (Math.sin(i * 99) * 0.5 + 0.5) * w;
      const ry = (Math.cos(i * 77) * 0.5 + 0.5) * h;
      const r = (i % 3) * 0.8 + 0.6;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(245, 230, 184, 0.75)' : 'rgba(255, 255, 255, 0.6)';
      ctx.beginPath();
      ctx.arc(rx, ry, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Subtle Gilded Gold Border on Maroon Foil
    ctx.strokeStyle = 'rgba(245, 230, 184, 0.65)';
    ctx.lineWidth = 1;
    ctx.strokeRect(6, 6, w - 12, h - 12);

    ctx.strokeStyle = 'rgba(201, 162, 77, 0.35)';
    ctx.strokeRect(7, 7, w - 14, h - 14);

    // 4. Elegant Center Gold "SCRATCH" Invitation
    ctx.fillStyle = 'rgba(45, 8, 14, 0.75)';
    ctx.font = 'bold 9px "Cinzel Decorative", serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH', w / 2, h / 2 - 2);

    ctx.fillStyle = '#FFF4D0';
    ctx.font = 'bold 9px "Cinzel Decorative", serif';
    ctx.fillText('SCRATCH', w / 2, h / 2 - 3);

    // Little Gold Diamond
    ctx.fillStyle = '#E6C877';
    ctx.font = '8px serif';
    ctx.fillText('◆', w / 2, h / 2 + 12);
  }, []);

  useEffect(() => {
    initGoldFoilCanvas();
  }, [initGoldFoilCanvas]);

  // Trigger celebration haptic and sparkles when revealed
  const triggerRevealEffects = useCallback(() => {
    // 1. Gentle Haptic Vibration (on supported mobile devices)
    try {
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate([35, 40, 45]);
      }
    } catch {
      // Ignore vibration error on unsupported platforms
    }

    // 2. Soft Gold Sparkle Confetti Burst
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;

      confetti({
        particleCount: 22,
        spread: 55,
        startVelocity: 16,
        origin: { x, y },
        colors: ['#C9A24D', '#E6C877', '#F5E6B8', '#F8EBDD', '#7A1F2B'],
        ticks: 90,
        gravity: 0.85,
        shapes: ['circle'],
        scalar: 0.75,
      });
    }

    if (onRevealed) {
      onRevealed(cardIndex);
    }
  }, [cardIndex, onRevealed]);

  // Compute scratched percentage by sampling alpha channel
  const checkScratchPercentage = useCallback(() => {
    if (isRevealed || isCheckingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    isCheckingRef.current = true;
    try {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width;
      const height = canvas.height;
      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      const totalPixels = data.length / 4;
      let clearPixels = 0;

      // Sample every 16th pixel for maximum 60fps performance
      const step = 16;
      let sampled = 0;
      for (let i = 3; i < data.length; i += 4 * step) {
        sampled++;
        if (data[i] === 0) {
          clearPixels++;
        }
      }

      const percent = (clearPixels / sampled) * 100;
      setRevealProgress(Math.round(percent));
      const strokes = scratchCountRef.current;

      // Auto-clear threshold: user scratches just slightly (>= 10% or >= 4 stroke points)
      // and the entire box clears automatically with celebratory sparkle and haptic!
      if (percent >= 10 || strokes >= 4) {
        setIsRevealed(true);
        triggerRevealEffects();

        // Fade out canvas smoothly
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0, 0, 0, 1)';
        ctx.fillRect(0, 0, width / dpr, height / dpr);
      }
    } finally {
      isCheckingRef.current = false;
    }
  }, [isRevealed, triggerRevealEffects]);

  // Scratch action drawing helper with smooth line interpolation
  const scratchAt = useCallback(
    (clientX, clientY) => {
      const canvas = canvasRef.current;
      if (!canvas || isRevealed) return;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 26;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (lastPointRef.current) {
        ctx.beginPath();
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, 13, 0, Math.PI * 2);
        ctx.fill();
      }

      lastPointRef.current = { x, y };
      scratchCountRef.current += 1;
      checkScratchPercentage();
    },
    [checkScratchPercentage, isRevealed]
  );

  // Mouse Handlers
  const handleMouseDown = (e) => {
    if (isRevealed) return;
    setIsScratching(true);
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseMove = (e) => {
    if (!isScratching || isRevealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    setIsScratching(false);
    lastPointRef.current = null;
  };

  // Touch Handlers with touch-action: none and preventDefault to avoid scrolling
  const handleTouchStart = (e) => {
    if (isRevealed) return;
    e.preventDefault();
    setIsScratching(true);
    lastPointRef.current = null;
    if (e.touches[0]) {
      scratchAt(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e) => {
    if (!isScratching || isRevealed) return;
    e.preventDefault();
    if (e.touches[0]) {
      scratchAt(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchEnd = () => {
    setIsScratching(false);
    lastPointRef.current = null;
  };

  return (
    <div
      ref={containerRef}
      className="relative flex-1 min-w-[95px] max-w-[110px] aspect-square select-none"
    >
      {/* =======================================================
          UNDERNEATH: Cream Card with Embossed Border & Date Text
          ======================================================= */}
      <div
        className="w-full h-full rounded-2xl bg-gradient-to-b from-[#FFFDF9] via-[#F8EBDD] to-[#F1DEC9] p-2 flex flex-col items-center justify-between shadow-emboss border border-gold/40 relative overflow-hidden"
      >
        {/* Subtle Inner Arch Filigree */}
        <div className="absolute inset-1 rounded-xl border border-dashed border-gold/30 pointer-events-none" />

        {/* Card Header Label (e.g., "DAY", "MONTH", "YEAR") */}
        <span className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.2em] text-gold-deep font-semibold uppercase pt-1">
          {label}
        </span>

        {/* Date Value (e.g., "10", "January", "2027") */}
        <div className="my-auto text-center flex flex-col items-center justify-center">
          <span
            className={`font-cormorant font-bold text-brown-dark leading-none tracking-tight ${
              value.length > 5
                ? 'text-lg sm:text-xl'
                : 'text-2xl sm:text-3xl'
            }`}
            style={{
              textShadow: '0 1px 2px rgba(255,255,255,0.8), 0 2px 4px rgba(107,79,58,0.15)',
            }}
          >
            {value}
          </span>
          {sublabel && (
            <span className="font-cormorant text-[10px] text-brown-light/80 italic mt-0.5">
              {sublabel}
            </span>
          )}
        </div>

        {/* Tiny Decorative Diamond Accent */}
        <span className="text-[7px] text-gold-deep/60 pb-0.5">❦</span>

        {/* Reveal Badge Indicator */}
        {isRevealed && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute top-1 right-1 pointer-events-none text-gold-deep"
          >
            <Sparkles className="w-3 h-3 text-gold fill-gold/30 animate-pulse" />
          </motion.div>
        )}
      </div>

      {/* =======================================================
          TOP LAYER: Gold Foil Scratch Canvas
          ======================================================= */}
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        className={`absolute inset-0 w-full h-full rounded-2xl cursor-grab active:cursor-grabbing z-10 transition-opacity duration-500 ${
          isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        style={{
          touchAction: 'none',
          boxShadow: '0 4px 12px rgba(107, 79, 58, 0.22), inset 0 1px 1px rgba(255,255,255,0.6)',
        }}
      />
    </div>
  );
};

export default ScratchCard;

