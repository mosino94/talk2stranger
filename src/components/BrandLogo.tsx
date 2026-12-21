import React from 'react';

interface BrandLogoProps {
  greenWave?: boolean;
  stacked?: boolean;
  className?: string;
}

/**
 * Exact 7-element symmetrical soundwave logo from pasted.png, pasted_2.png & pasted_3.png
 * (outer dots + stepped rounded vertical bars + crisp Talk2Stranger wordmark).
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  greenWave = false,
  stacked = false,
  className = '',
}) => {
  return (
    <span
      className={`brand-logo ${greenWave ? 'brand-logo--green' : ''} ${
        stacked ? 'brand-logo--stacked' : ''
      } ${className}`}
    >
      <svg
        className="brand-wave-svg"
        width={stacked ? 30 : 23}
        height={stacked ? 26 : 20}
        viewBox="0 0 28 24"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="2" cy="12" r="1.45" fill="currentColor" opacity="0.85" />
        <rect x="5.6" y="7.5" width="2.4" height="9" rx="1.2" fill="currentColor" />
        <rect x="10" y="4.5" width="2.5" height="15" rx="1.25" fill="currentColor" />
        <rect x="14.5" y="1.5" width="2.6" height="21" rx="1.3" fill="currentColor" />
        <rect x="19.1" y="5.5" width="2.5" height="13" rx="1.25" fill="currentColor" />
        <rect x="23.5" y="8.5" width="2.3" height="7" rx="1.15" fill="currentColor" />
      </svg>
      <span className="brand-wordmark">Talk2Stranger</span>
    </span>
  );
};
