import React from 'react';

interface BackgroundSVGProps {
  id: string;
  size?: number;
}

export const BackgroundSVG = ({ id, size = 300 }: BackgroundSVGProps) => {
  const strokeColor = '#4a3728';
  
  const renderBackground = () => {
    switch (id) {
      case 'bedroom':
        return (
          <g>
            <rect x="0" y="0" width="100" height="100" fill="#f3e8ff" />
            {/* Floor */}
            <rect x="0" y="70" width="100" height="30" fill="#f5f0ff" stroke={strokeColor} strokeWidth="2" />
            {/* Window */}
            <rect x="30" y="15" width="40" height="35" rx="4" fill="#e0f2ff" stroke={strokeColor} strokeWidth="2" />
            <line x1="50" y1="15" x2="50" y2="50" stroke={strokeColor} strokeWidth="2" />
            <line x1="30" y1="32" x2="70" y2="32" stroke={strokeColor} strokeWidth="2" />
            {/* Bed headboard */}
            <path d="M10,70 L10,55 Q10,50 15,50 L85,50 Q90,50 90,55 L90,70" fill="#9b7dd4" stroke={strokeColor} strokeWidth="2" />
          </g>
        );
      case 'forest':
        return (
          <g>
            <rect x="0" y="0" width="100" height="100" fill="#dcfce7" />
            {/* Hills */}
            <path d="M-10,100 Q20,60 50,80 Q80,60 110,100" fill="#bbf7d0" stroke={strokeColor} strokeWidth="2" />
            <path d="M-20,100 Q30,40 70,70 Q100,50 130,100" fill="#86efac" stroke={strokeColor} strokeWidth="2" opacity="0.5" />
          </g>
        );
      case 'space':
        return (
          <g>
            <rect x="0" y="0" width="100" height="100" fill="#0f172a" />
            {/* Stars */}
            <circle cx="20" cy="20" r="1" fill="white" />
            <circle cx="80" cy="30" r="1.5" fill="white" />
            <circle cx="40" cy="70" r="1" fill="white" />
            <circle cx="10" cy="80" r="1.2" fill="white" />
            <circle cx="90" cy="10" r="1" fill="white" />
            <circle cx="60" cy="85" r="1.5" fill="white" />
            {/* Floor/Platform */}
            <rect x="0" y="75" width="100" height="25" fill="#1e293b" stroke={strokeColor} strokeWidth="2" />
          </g>
        );
      case 'beach':
        return (
          <g>
            <rect x="0" y="0" width="100" height="100" fill="#bae6fd" />
            {/* Sea */}
            <path d="M0,60 Q25,50 50,60 Q75,70 100,60 L100,100 L0,100 Z" fill="#0ea5e9" stroke={strokeColor} strokeWidth="2" />
            {/* Sand */}
            <path d="M0,75 Q30,65 60,75 Q90,85 120,75 L120,100 L0,100 Z" fill="#fef3c7" stroke={strokeColor} strokeWidth="2" />
          </g>
        );
      case 'cafe':
        return (
          <g>
            <rect x="0" y="0" width="100" height="100" fill="#fffbeb" />
            {/* Floor */}
            <rect x="0" y="70" width="100" height="30" fill="#fef3c7" stroke={strokeColor} strokeWidth="2" />
            {/* Table */}
            <rect x="10" y="65" width="80" height="10" rx="4" fill="#d97706" stroke={strokeColor} strokeWidth="2" />
            <rect x="25" y="75" width="6" height="20" fill="#b45309" stroke={strokeColor} strokeWidth="2" />
            <rect x="69" y="75" width="6" height="20" fill="#b45309" stroke={strokeColor} strokeWidth="2" />
            {/* Window */}
            <rect x="20" y="10" width="60" height="40" rx="2" fill="white" stroke={strokeColor} strokeWidth="2" opacity="0.5" />
          </g>
        );
      case 'library':
        return (
          <g>
            <rect x="0" y="0" width="100" height="100" fill="#fdf2f8" />
            {/* Floor */}
            <rect x="0" y="75" width="100" height="25" fill="#fce7f3" stroke={strokeColor} strokeWidth="2" />
            {/* Bookshelf */}
            <rect x="5" y="10" width="90" height="65" rx="4" fill="#fbcfe8" stroke={strokeColor} strokeWidth="2" opacity="0.3" />
            <line x1="5" y1="35" x2="95" y2="35" stroke={strokeColor} strokeWidth="2" />
            <line x1="5" y1="60" x2="95" y2="60" stroke={strokeColor} strokeWidth="2" />
          </g>
        );
      case 'garden':
        return (
          <g>
            <rect x="0" y="0" width="100" height="100" fill="#f0fdf4" />
            {/* Path */}
            <path d="M30,100 L45,70 L55,70 L70,100 Z" fill="#fdfbf7" stroke={strokeColor} strokeWidth="2" />
            {/* Grass */}
            <path d="M0,100 Q20,80 40,90 Q60,70 80,90 Q100,80 120,100" fill="#dcfce7" stroke={strokeColor} strokeWidth="2" />
          </g>
        );
      case 'ocean':
        return (
          <g>
            <rect x="0" y="0" width="100" height="100" fill="#0ea5e9" />
            {/* Deep Water */}
            <rect x="0" y="70" width="100" height="30" fill="#0c4a6e" stroke={strokeColor} strokeWidth="2" />
            {/* Sand/Bottom */}
            <path d="M0,90 Q50,80 100,90 L100,100 L0,100 Z" fill="#fef3c7" stroke={strokeColor} strokeWidth="2" />
            {/* Bubbles */}
            <circle cx="20" cy="40" r="3" stroke="white" strokeWidth="1" fill="none" opacity="0.5" />
            <circle cx="25" cy="30" r="2" stroke="white" strokeWidth="1" fill="none" opacity="0.5" />
            <circle cx="80" cy="50" r="4" stroke="white" strokeWidth="1" fill="none" opacity="0.5" />
          </g>
        );
      default:
        return (
          <g>
            <rect x="0" y="0" width="100" height="100" fill="#f3e8ff" />
            <rect x="0" y="70" width="100" height="30" fill="#faf5ff" stroke={strokeColor} strokeWidth="2" />
          </g>
        );
    }
  };

  return (
    <svg 
      width="100%" 
      height="100%" 
      viewBox="0 0 100 100" 
      preserveAspectRatio="xMidYMid slice"
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0"
    >
      {renderBackground()}
    </svg>
  );
};
