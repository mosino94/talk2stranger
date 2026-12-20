import React from 'react';

interface BrandLogoProps {
  greenWave?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ greenWave = false, className = '' }) => {
  return (
    <span className={`brand-logo ${greenWave ? 'brand-logo--green' : ''} ${className}`}>
      <span className="brand-wave" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </span>
      <span>Talk2Stranger</span>
    </span>
  );
};
