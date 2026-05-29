import React from 'react';

const DeveloperIcon = ({ size = 28, className = '', ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      className={className}
      {...props}
    >
      {/* Head with brown skin tone */}
      <rect x="23" y="15" width="18" height="18" rx="5" fill="#a06030" />
      
      {/* Hair (Dark brown/black) */}
      <path d="M21 16c2-4 20-4 22 0v4c0-3-2-6-11-6s-11 3-11 6v-4z" fill="#1b120c" />
      <rect x="26" y="12" width="12" height="3" rx="1.5" fill="#1b120c" />
      
      {/* Holographic Glowing Cyber Glasses (Cyan) */}
      <rect x="21" y="21" width="8" height="4" rx="1.5" stroke="#00f0ff" strokeWidth="1.5" fill="rgba(0, 240, 255, 0.15)" />
      <rect x="35" y="21" width="8" height="4" rx="1.5" stroke="#00f0ff" strokeWidth="1.5" fill="rgba(0, 240, 255, 0.15)" />
      <line x1="29" y1="23" x2="35" y2="23" stroke="#00f0ff" strokeWidth="1.5" />
      
      {/* Mouth (Subtle smile) */}
      <path d="M29 29q3 2 6 0" stroke="#603010" strokeWidth="1.5" strokeLinecap="round" />
      
      {/* Body / Shoulders */}
      <path d="M12 48c0-6 7-10 14-11h16c7 1 14 5 14 11v6H12v-6z" fill="#0d0d1b" stroke="rgba(0, 240, 255, 0.2)" strokeWidth="1.5" />
      <path d="M26 37v3q6 4 12 0v-3" fill="#a06030" />
      
      {/* Laptop Base (Neon Purple border + Cyan glowing stripe) */}
      <path d="M16 43h32l3 7H13l3-7z" fill="#16162a" stroke="#b500ff" strokeWidth="1.5" />
      <rect x="22" y="46" width="20" height="2" rx="1" fill="#00f0ff" />
      
      {/* Laptop Screen Projection Glow (translucent Cyan) */}
      <polygon points="18,43 46,43 51,26 13,26" fill="rgba(0, 240, 255, 0.08)" />
    </svg>
  );
};

export default DeveloperIcon;
