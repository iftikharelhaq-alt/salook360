import React from 'react';

const Logo = () => {
  return (
    <svg
      width="150"
      height="150"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id="circleClip">
          <circle cx="100" cy="80" r="50" />
        </clipPath>
      </defs>
      
      {/* Outer Gold Circle */}
      <circle cx="100" cy="80" r="50" stroke="#D4AF37" strokeWidth="8" fill="none" />

      {/* Person Silhouette (Green) */}
      <circle cx="100" cy="65" r="15" fill="#2E8B57" clipPath="url(#circleClip)" />
      <path d="M75 80 C 85 110, 115 110, 125 80 Q 100 95, 75 80 Z" fill="#2E8B57" clipPath="url(#circleClip)" />

      {/* Water (Blue) */}
      <path d="M60 105 C 80 120, 120 120, 140 105 C 120 115, 80 115, 60 105 Z" fill="#4682B4" clipPath="url(#circleClip)" />
      <path d="M65 115 C 85 130, 115 130, 135 115 C 115 125, 85 125, 65 115 Z" fill="#4169E1" clipPath="url(#circleClip)" />


      {/* Text */}
      <text x="25" y="170" fontFamily="PT Sans, sans-serif" fontSize="30" fontWeight="bold">
        <tspan fill="#2E8B57">SALOOK</tspan>
        <tspan fill="#D4AF37" dx="5">360</tspan>
      </text>
    </svg>
  );
};

export default Logo;
