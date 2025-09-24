import React from 'react';

const Logo = () => {
  return (
    <svg
      width="250"
      height="100"
      viewBox="0 0 1000 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-labelledby="logoTitle logoDesc"
    >
      <title id="logoTitle">SALOOK 360 Logo</title>
      <desc id="logoDesc">The text SALOOK 360 with the tagline Faith, Fitness, Focus — A 360° Journey.</desc>
      
      {/* Primary Text */}
      <g id="TextPrimary">
        <text x="500" y="160" textAnchor="middle" fontFamily="Montserrat, Poppins, sans-serif" fontSize="140" fontWeight="700">
          <tspan fill="#315E3D">SAL</tspan>
          <tspan fill="#426B66">OO</tspan>
          <tspan fill="#315E3D">K</tspan>
          <tspan fill="#B07913" dx="10">360</tspan>
        </text>
      </g>
      
      {/* Tagline */}
      <g id="TextTagline">
        <text x="500" y="240" textAnchor="middle" fontFamily="Montserrat, Poppins, sans-serif" fontSize="52" fontWeight="500" fill="#4B6652" letterSpacing="2">
          Faith, Fitness, Focus — A 360° Journey
        </text>
      </g>
    </svg>
  );
};

export default Logo;
