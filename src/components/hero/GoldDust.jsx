import React from 'react';
import { motion } from 'framer-motion';

/**
 * Floating Gold Dust Particles
 * Drifts slowly upwards across the Hero screen with varying opacity and twinkle.
 */
export const GoldDust = ({ count = 22 }) => {
  const particles = Array.from({ length: count }).map((_, i) => {
    const left = (i * 100) / count + (i % 5) * 2;
    const size = 1.5 + (i % 3) * 1.5;
    const duration = 7 + (i % 5) * 2.5;
    const delay = (i % 7) * 0.7;

    return { id: i, left: `${Math.min(96, Math.max(4, left))}%`, size, duration, delay };
  });

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '105vh', opacity: 0 }}
          animate={{
            y: '-5vh',
            opacity: [0, 0.75, 0.9, 0.4, 0],
            x: [0, (p.id % 2 === 0 ? 12 : -12), 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
          className="absolute rounded-full"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: '#EDE0B8',
            boxShadow: '0 0 6px 1px rgba(210, 178, 109, 0.7)',
          }}
        />
      ))}
    </div>
  );
};

export default GoldDust;

