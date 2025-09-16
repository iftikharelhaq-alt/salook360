import React from 'react';

const Logo = () => {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-sidebar-primary"
    >
      <circle cx="100" cy="100" r="90" fill="currentColor" />
      <path
        d="M100 20C144.183 20 180 55.8172 180 100C180 144.183 144.183 180 100 180C55.8172 180 20 144.183 20 100"
        stroke="#F0F4F2"
        strokeWidth="15"
        strokeLinecap="round"
      />
      <circle cx="100" cy="100" r="15" fill="#F0F4F2" />
    </svg>
  );
};

export default Logo;
