import React from 'react';

const Logo = () => {
  return (
    <svg
      width="200"
      height="180"
      viewBox="0 0 1000 850"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-labelledby="logoTitle logoDesc"
    >
      <title id="logoTitle">SALOOK 360 Logo</title>
      <desc id="logoDesc">A meditating figure inside a broken golden circle, above a wave, with the text SALOOK 360 and the tagline Faith, Fitness, Focus — A 360° Journey.</desc>
      
      {/* Ring */}
      <g id="Ring">
        <path 
          d="M 800 400 A 300 300 0 1 1 200 400" 
          stroke="#B07913" 
          strokeWidth="60" 
          strokeLinecap="round"
          fill="none" 
        />
      </g>

      {/* Figure */}
      <g id="Figure">
        {/* Head */}
        <circle cx="500" cy="280" r="60" fill="#315E3D" />
        {/* Body and Legs */}
        <path d="M500 340 C 450 420, 420 500, 350 520 C 420 500, 480 500, 500 550 C 520 500, 580 500, 650 520 C 580 500, 550 420, 500 340 Z" fill="#315E3D" />
      </g>
      
      {/* Wave */}
      <g id="Wave">
        <path 
          d="M325 530 Q 500 580, 675 530 C 600 550, 400 550, 325 530 Z" 
          fill="#426B66" 
        />
      </g>

      {/* Primary Text */}
      <g id="TextPrimary">
        <text x="500" y="700" textAnchor="middle" fontFamily="Montserrat, Poppins, sans-serif" fontSize="120" fontWeight="600">
          <tspan fill="#315E3D">SALOOK</tspan>
          <tspan fill="#B07913" dx="10">360</tspan>
        </text>
      </g>
      
      {/* Tagline */}
      <g id="TextTagline">
        <text x="500" y="780" textAnchor="middle" fontFamily="Montserrat, Poppins, sans-serif" fontSize="48" fontWeight="400" fill="#4B6652" letterSpacing="2">
          Faith, Fitness, Focus — A 360° Journey
        </text>
      </g>
    </svg>
  );
};

export default Logo;
