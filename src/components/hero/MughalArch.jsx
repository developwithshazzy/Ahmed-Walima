import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * MughalArch Component
 * Renders a large ornate Mughal/Islamic pointed arch in cream and gold.
 * Contains the dreamy illustration of the couple walking toward a grand mosque at sunset,
 * with soft warm gradient overlay, golden water reflection, and slow parallax on scroll.
 */
export const MughalArch = () => {
  const [imgSrc, setImgSrc] = useState('/hero.jpeg');
  const { scrollY } = useScroll();
  // Parallax transform for the couple image inside the frame
  const yParallax = useTransform(scrollY, [0, 400], [0, 30]);

  return (
    <div className="relative w-full max-w-[340px] sm:max-w-[360px] mx-auto my-2 aspect-[4/5] flex items-center justify-center">
      {/* Outer Glow Halo behind the Arch */}
      <div
        className="absolute inset-4 rounded-[40px] pointer-events-none opacity-60"
        style={{
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(245, 230, 184, 0.5) 0%, rgba(201, 162, 77, 0.2) 50%, rgba(122, 31, 43, 0.15) 80%, transparent 100%)',
          filter: 'blur(20px)',
        }}
      />

      {/* SVG Arch Frame and Mask Container */}
      <div className="relative w-full h-full">
        <svg
          viewBox="0 0 340 440"
          className="w-full h-full overflow-visible drop-shadow-[0_12px_28px_rgba(107,79,58,0.22)]"
        >
          <defs>
            {/* Mughal Pointed Arch Clip Path */}
            <clipPath id="mughalArchClip">
              <path
                d="M 24,140 
                   C 24,95 55,60 105,42 
                   C 135,32 152,18 170,4 
                   C 188,18 205,32 235,42 
                   C 285,60 316,95 316,140 
                   L 316,424 
                   C 316,428 312,432 308,432 
                   L 32,432 
                   C 28,432 24,428 24,424 Z"
              />
            </clipPath>

            {/* Gold Metallic Gradient for Arch Molding */}
            <linearGradient id="archGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#E6C877" />
              <stop offset="35%" stop-color="#C9A24D" />
              <stop offset="65%" stop-color="#FFF4D0" />
              <stop offset="85%" stop-color="#C9A24D" />
              <stop offset="100%" stop-color="#8C6A23" />
            </linearGradient>

            {/* Inner Arch Shadow */}
            <linearGradient id="innerShadowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#32141D" stop-opacity="0.35" />
              <stop offset="30%" stop-color="#FFFDF5" stop-opacity="0" />
              <stop offset="70%" stop-color="#7A1F2B" stop-opacity="0.25" />
              <stop offset="100%" stop-color="#240D14" stop-opacity="0.6" />
            </linearGradient>
          </defs>

          {/* ========================================================
              INSIDE THE ARCH: Dreamy Illustration + Warm Overlay
              ======================================================== */}
          <g clipPath="url(#mughalArchClip)">
            {/* Background base tone */}
            <rect x="0" y="0" width="340" height="440" fill="#240D14" />

            {/* Parallax Image Wrapper */}
            <foreignObject x="0" y="-20" width="340" height="480">
              <motion.div
                style={{ y: yParallax }}
                className="w-full h-full relative"
              >
                <img
                  src={imgSrc}
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgSrc('/couple.svg')}
                  alt="Daanish and Adeena"
                  className="w-full h-full object-cover object-[center_28%] filter saturate-[1.05] contrast-[1.02] will-change-transform"
                />

                {/* Soft warm sunset gradient overlay with subtle deep maroon tint */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(245, 230, 184, 0.22) 0%, rgba(230, 168, 107, 0.15) 35%, rgba(122, 31, 43, 0.25) 75%, rgba(42, 16, 23, 0.55) 100%)',
                    mixBlendMode: 'multiply',
                  }}
                />

                {/* Golden Hour Soft Haze Top Layer */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 60%, rgba(255, 245, 214, 0.3) 0%, transparent 60%)',
                  }}
                />
              </motion.div>
            </foreignObject>

            {/* Soft Vignette / Inner Depth Shadow */}
            <rect
              x="0"
              y="0"
              width="340"
              height="440"
              fill="url(#innerShadowGrad)"
              pointerEvents="none"
            />
          </g>

          {/* ========================================================
              ARCH FRAME (Cream & Gold Embossed Multi-Layered Borders)
              ======================================================== */}
          {/* Outer Arch Relief (Cream/Ivory) */}
          <path
            d="M 18,142 
               C 18,92 50,54 102,36 
               C 133,26 150,12 170,0 
               C 190,12 207,26 238,36 
               C 290,54 322,92 322,142 
               L 322,430 
               L 18,430 Z"
            fill="none"
            stroke="#FBF3EA"
            strokeWidth="8"
            strokeLinejoin="round"
            className="filter drop-shadow-[0_2px_4px_rgba(107,79,58,0.15)]"
          />

          {/* Primary Gilded Gold Arch Trim */}
          <path
            d="M 24,140 
               C 24,95 55,60 105,42 
               C 135,32 152,18 170,4 
               C 188,18 205,32 235,42 
               C 285,60 316,95 316,140 
               L 316,424 
               L 24,424 Z"
            fill="none"
            stroke="url(#archGold)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Inner Delicate Gold Hairline with Scallop Details */}
          <path
            d="M 30,142 
               C 30,100 58,68 108,50 
               C 135,40 152,28 170,14 
               C 188,28 205,40 232,50 
               C 282,68 310,100 310,142 
               L 310,418 
               L 30,418 Z"
            fill="none"
            stroke="#C9A24D"
            strokeWidth="1"
            strokeDasharray="4 2"
            opacity="0.8"
          />

          {/* Apex Mughal Finial / Crest Ornament */}
          <g transform="translate(170, 4)">
            {/* Crown Peak */}
            <path
              d="M 0,-14 L 4,-6 L 8,-4 L 4,-2 L 0,0 L -4,-2 L -8,-4 L -4,-6 Z"
              fill="url(#archGold)"
              stroke="#8C6A23"
              strokeWidth="0.6"
            />
            {/* Deep Maroon Jewel Accent at Apex */}
            <circle cx="0" cy="-6" r="2.2" fill="#7A1F2B" stroke="#E6C877" strokeWidth="0.6" />
          </g>

          {/* Bottom Plinth / Threshold Line */}
          <line
            x1="18"
            y1="426"
            x2="322"
            y2="426"
            stroke="url(#archGold)"
            strokeWidth="2"
          />
          <line
            x1="24"
            y1="432"
            x2="316"
            y2="432"
            stroke="#7A1F2B"
            strokeWidth="1"
            opacity="0.7"
          />
        </svg>
      </div>
    </div>
  );
};

export default MughalArch;

