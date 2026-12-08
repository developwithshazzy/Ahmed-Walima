import React from 'react';
import { motion } from 'framer-motion';

/**
 * SparkleParticles & Golden Light Bloom
 * Renders glowing sunbeam rays and drifting golden stars/particles
 * that burst outward when the wax seal cracks and the flaps open.
 */
export const SparkleParticles = ({ isOpening }) => {
  if (!isOpening) return null;

  // Generate 24 golden particles with varied angles, distances and delays
  const particles = Array.from({ length: 24 }).map((_, i) => {
    const angle = (i / 24) * 360 + (i % 3) * 12;
    const rad = (angle * Math.PI) / 180;
    const distance = 80 + (i % 5) * 35;
    const x = Math.cos(rad) * distance;
    const y = Math.sin(rad) * distance;
    const size = 3 + (i % 4) * 2;
    const delay = 0.2 + (i % 6) * 0.08;

    return { id: i, x, y, size, delay };
  });

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 overflow-hidden">
      {/* Expanding Warm Golden Light Core */}
      <motion.div
        initial={{ scale: 0.1, opacity: 0 }}
        animate={{
          scale: [0.1, 1.8, 3.5, 6],
          opacity: [0, 0.95, 0.9, 1],
        }}
        transition={{ duration: 2.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute w-64 h-64 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(251,248,243,1) 0%, rgba(237,224,184,0.9) 35%, rgba(210,178,109,0.65) 65%, rgba(150,175,200,0) 80%)',
          filter: 'blur(12px)',
        }}
      />

      {/* Rotating Sunbeam Rays */}
      <motion.div
        initial={{ rotate: 0, scale: 0.2, opacity: 0 }}
        animate={{
          rotate: 90,
          scale: [0.2, 1.4, 2.8],
          opacity: [0, 0.75, 0],
        }}
        transition={{ duration: 2.6, ease: 'easeOut' }}
        className="absolute w-[500px] h-[500px]"
        style={{
          background:
            'conic-gradient(from 0deg, rgba(245,230,184,0.4) 0deg, transparent 20deg, rgba(201,162,77,0.3) 40deg, transparent 60deg, rgba(245,230,184,0.4) 80deg, transparent 100deg, rgba(201,162,77,0.3) 120deg, transparent 140deg, rgba(245,230,184,0.4) 160deg, transparent 180deg, rgba(201,162,77,0.3) 200deg, transparent 220deg, rgba(245,230,184,0.4) 240deg, transparent 260deg, rgba(201,162,77,0.3) 280deg, transparent 300deg, rgba(245,230,184,0.4) 320deg, transparent 340deg, rgba(201,162,77,0.4) 360deg)',
          filter: 'blur(6px)',
        }}
      />

      {/* Floating Sparkle Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
          animate={{
            x: p.x * 1.5,
            y: p.y * 1.5,
            scale: [0, 1.4, 0.8, 0],
            opacity: [0, 1, 0.9, 0],
          }}
          transition={{
            duration: 1.8,
            delay: p.delay,
            ease: 'easeOut',
          }}
          className="absolute rounded-full"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: '#FFF8E7',
            boxShadow: '0 0 10px 2px rgba(230, 200, 119, 0.9), 0 0 4px #FFFFFF',
          }}
        />
      ))}
    </div>
  );
};

export default SparkleParticles;

