import React from 'react';

/**
 * Custom Gold Line-Art SVG Icons for Wedding Timeline
 */
export const TimelineIcon = ({ name, className = 'w-6 h-6' }) => {
  switch (name) {
    case 'gate':
    case 'arch':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          {/* Arch Gate */}
          <path d="M 4,21 L 4,11 C 4,6 8,3 12,2 C 16,3 20,6 20,11 L 20,21" />
          <path d="M 8,21 L 8,13 C 8,10 10,8 12,8 C 14,8 16,10 16,13 L 16,21" />
          <path d="M 2,21 L 22,21" />
          <circle cx="12" cy="5" r="1" fill="currentColor" />
        </svg>
      );

    case 'car':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          {/* Classic Wedding Entrance Car */}
          <path d="M 3,14 L 5,14 L 7,8 L 17,8 L 19,14 L 21,14 C 21.5,14 22,14.5 22,15 L 22,18 C 22,18.5 21.5,19 21,19 L 20,19" />
          <path d="M 4,19 L 2,19 C 1.5,19 1,18.5 1,18 L 1,15 C 1,14.5 1.5,14 2,14 L 3,14" />
          <circle cx="7" cy="18" r="2.5" />
          <circle cx="17" cy="18" r="2.5" />
          <line x1="12" y1="8" x2="12" y2="14" />
          {/* Ribbon on hood */}
          <path d="M 7,8 Q 12,4 17,8" strokeDasharray="1.5 1.5" />
        </svg>
      );

    case 'ring':
    case 'nikkah':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          {/* Two Interlocking Wedding Rings with Diamond Sparkle */}
          <circle cx="9" cy="13" r="5.5" />
          <circle cx="15" cy="13" r="5.5" />
          <path d="M 15,7.5 L 14,5 L 16,5 Z" fill="currentColor" />
          <path d="M 15,3.5 L 15,2" />
          <path d="M 13.5,3 L 12.5,2" />
          <path d="M 16.5,3 L 17.5,2" />
        </svg>
      );

    case 'dinner':
    case 'banquet':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          {/* Royal Banquet Cloche & Platter */}
          <path d="M 2,19 L 22,19" />
          <path d="M 4,18 C 4,11 7,6 12,6 C 17,6 20,11 20,18 Z" />
          <circle cx="12" cy="4" r="1.5" fill="currentColor" />
          {/* Warm Aroma Steam */}
          <path d="M 9,13 Q 10,11 11,13" />
          <path d="M 13,13 Q 14,11 15,13" />
        </svg>
      );

    case 'moon':
    case 'rukhsati':
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          {/* Crescent Moon & Star Blessings */}
          <path d="M 12,3 C 7.03,3 3,7.03 3,12 C 3,16.97 7.03,21 12,21 C 14.5,21 16.7,20 18.3,18.3 C 12,18 9,12 11,7 C 11.3,6.2 11.7,5.5 12,5 Z" />
          <polygon
            points="18,5 19,7 21,7.5 19.5,9 20,11 18,10 16,11 16.5,9 15,7.5 17,7"
            fill="currentColor"
          />
        </svg>
      );
  }
};

export default TimelineIcon;

