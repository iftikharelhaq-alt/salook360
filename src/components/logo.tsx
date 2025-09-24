import React from 'react';

const Logo = () => {
  return (
    <svg
      width="200"
      height="180"
      viewBox="0 0 220 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Gold Circle */}
      <circle cx="110" cy="80" r="50" stroke="#D4AF37" strokeWidth="8" fill="none" />

      {/* Person Silhouette (Green) */}
      <circle cx="110" cy="65" r="15" fill="#2E8B57" />
      <path d="M85 80 C 95 110, 125 110, 135 80 Q 110 95, 85 80 Z" fill="#2E8B57" />

      {/* Water (Blue) */}
      <path d="M70 105 C 90 120, 130 120, 150 105 C 130 115, 90 115, 70 105 Z" fill="#4682B4" />
      <path d="M75 115 C 95 130, 125 130, 145 115 C 125 125, 95 125, 75 115 Z" fill="#4169E1" />

      {/* Main Text */}
      <text x="50%" y="160" dominantBaseline="middle" textAnchor="middle" fontFamily="PT Sans, sans-serif" fontSize="30" fontWeight="bold">
        <tspan fill="#2E8B57">SALOOK</tspan>
        <tspan fill="#D4AF37" dx="5">360</tspan>
      </text>

      {/* Tagline Text */}
       <text x="50%" y="185" dominantBaseline="middle" textAnchor="middle" fontFamily="PT Sans, sans-serif" fontSize="12" fill="hsl(var(--muted-foreground))">
        Faith, Fitness, Focus – A 360° Journey
      </text>
    </svg>
  );
};

export default Logo;
