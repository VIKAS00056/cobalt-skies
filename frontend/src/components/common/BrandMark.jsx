import React from 'react';

/**
 * Custom Swiss geometric monogram for Cobalt Skies.
 * Three stepped architectural bars inside a sharp cobalt square representing stage, sky, and horizon.
 */
export const BrandMark = ({ size = 36, inverted = false, className = '' }) => {
  const bg = inverted ? '#F4F1EA' : '#0B3EFF';
  const barPrimary = inverted ? '#0B0B0E' : '#F4F1EA';
  const barBase = inverted ? '#0B3EFF' : '#0B0B0E';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect width="36" height="36" fill={bg} />
      <rect x="6" y="7" width="24" height="5" fill={barPrimary} />
      <rect x="6" y="15" width="14" height="5" fill={barPrimary} />
      <rect x="23" y="15" width="7" height="5" fill={barBase} />
      <rect x="6" y="23" width="24" height="6" fill={barBase} />
    </svg>
  );
};

export default BrandMark;
