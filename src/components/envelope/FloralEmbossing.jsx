import React from 'react';

/**
 * FloralEmbossing provides intricate botanical & Mughal-inspired floral relief
 * (roses, buds, vines, leaves) styled as tone-on-tone blind embossing.
 * The SVG uses dual drop-shadows (white highlight from top-left, warm brown shadow from bottom-right)
 * to give the illusion of thick, pressed handmade paper.
 */
export const FloralPattern = ({ className = '', opacity = 0.28 }) => {
  return (
    <svg
      viewBox="0 0 400 400"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{
        opacity,
        filter:
          'drop-shadow(1px 1px 0px rgba(255, 255, 255, 0.9)) drop-shadow(-1px -1px 0.5px rgba(59, 76, 93, 0.25))',
      }}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="#7D99B5"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="translate(200, 200)">
        {/* Repeating 4-corner ornate vine ornament */}
        {[0, 90, 180, 270].map((angle, i) => (
          <g key={i} transform={`rotate(${angle})`}>
            {/* Central stem curling outward */}
            <path d="M 0,-40 C 25,-70 50,-100 90,-120 C 130,-140 160,-130 170,-150" />
            <path d="M 90,-120 C 80,-90 60,-70 30,-60" />

            {/* Rose bud / bloom */}
            <g transform="translate(90, -120) scale(0.65)">
              <circle cx="0" cy="0" r="16" fill="rgba(189, 209, 226, 0.35)" />
              <path d="M -8,-6 C -4,-12 4,-12 8,-6 C 12,2 6,10 0,12 C -6,10 -12,2 -8,-6 Z" />
              <path d="M -4,-2 C 0,-6 4,-6 4,-2 C 4,3 1,5 -1,5" />
              <path d="M -12,-2 C -15,-8 -8,-15 0,-15 C 8,-15 15,-8 12,-2" />
            </g>

            {/* Embossed Leaves */}
            <path
              d="M 45,-85 C 60,-95 75,-90 80,-75 C 70,-70 55,-75 45,-85 Z"
              fill="rgba(251, 248, 243, 0.5)"
            />
            <path
              d="M 20,-50 C 35,-60 50,-55 52,-42 C 42,-38 30,-42 20,-50 Z"
              fill="rgba(251, 248, 243, 0.5)"
            />
            <path
              d="M 120,-130 C 135,-140 150,-135 152,-122 C 142,-118 130,-122 120,-130 Z"
              fill="rgba(251, 248, 243, 0.5)"
            />

            {/* Delicate scroll flourishes */}
            <path d="M 60,-105 Q 75,-120 70,-135 Q 65,-145 55,-140 Q 50,-135 55,-130" />
            <circle cx="55" cy="-130" r="1.5" fill="#96AFC8" />
            <circle cx="78" cy="-65" r="1.5" fill="#96AFC8" />
            <circle cx="160" cy="-145" r="2" fill="#96AFC8" />
          </g>
        ))}

        {/* Outer Circular Medallion Boundary */}
        <circle
          cx="0"
          cy="0"
          r="140"
          stroke="#D2B26D"
          strokeWidth="0.8"
          strokeDasharray="3 3"
          opacity="0.65"
        />
        <circle
          cx="0"
          cy="0"
          r="150"
          stroke="#D2B26D"
          strokeWidth="0.5"
          opacity="0.45"
        />
      </g>
    </svg>
  );
};

export default FloralPattern;

