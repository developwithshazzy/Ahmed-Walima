import React from 'react';

/**
 * PaperOverlay renders a subtle noise texture overlay across the viewport
 * to give the entire wedding invitation a tactile, embossed luxury paper feel.
 */
export const PaperOverlay = () => {
  return (
    <div
      className="paper-noise-overlay fixed inset-0 z-50 pointer-events-none"
      aria-hidden="true"
    />
  );
};

export default PaperOverlay;

