import React from 'react';
import { useStore } from '../../context/StoreContext';

export const BrandLogo: React.FC<{ inverted?: boolean; className?: string }> = ({
  inverted = false,
  className = '',
}) => {
  const { branding } = useStore();
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill={inverted ? '#F7F8F2' : branding.primaryColor}
        />
        <path
          d="M18 26.5V16"
          stroke={inverted ? branding.primaryColor : '#F7F8F2'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M18 19.2C13.2 19.2 10 15.2 10 10.6C14.6 10.6 18 13.9 18 19.2Z"
          fill={branding.secondaryColor}
        />
        <path
          d="M18 16.5C22.8 16.5 26 12.6 26 8.2C21.4 8.2 18 11.4 18 16.5Z"
          fill={branding.goldColor}
        />
        <path
          d="M12.5 26.5H23.5"
          stroke={branding.goldColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`text-lg font-bold tracking-tight ${
          inverted ? 'text-[#F7F8F2]' : 'text-[#17251D]'
        }`}
      >
        {branding.brandName}
      </span>
    </span>
  );
};
