import React from 'react';
import { SlothMood } from '../types';

export const SlothSVG = ({ mood, equippedAccessories, color = '#d2b48c', size = 160, isStudying = false }: { mood: SlothMood, equippedAccessories: string[], color?: string, size?: number, isStudying?: boolean }) => {
  // Sloth colors based on the image
  const bodyColor = color; // Default to a tan/brown
  const facePatchColor = '#fff5e6'; // Light cream
  const eyePatchColor = '#c4a484'; // Slightly darker tan
  const strokeColor = '#4a3728'; // Dark brown for outlines
  
  const eyes: Record<string, string> = {
    happy: `<path d="M42,65 Q46,60 50,65" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>
           <path d="M74,65 Q78,60 82,65" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>`,
    sleepy: `<path d="M42,67 Q46,70 50,67" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M74,67 Q78,70 82,67" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>`,
    sad: `<path d="M42,68 L50,64" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>
         <path d="M74,64 L82,68" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>`,
    excited: `<circle cx="46" cy="65" r="5" fill="${strokeColor}"/>
              <circle cx="78" cy="65" r="5" fill="${strokeColor}"/>`,
    focused: `<path d="M42,66 L50,66" stroke="${strokeColor}" stroke-width="4" stroke-linecap="round" fill="none"/>
             <path d="M74,66 L82,66" stroke="${strokeColor}" stroke-width="4" stroke-linecap="round" fill="none"/>`,
    hungry: `<circle cx="46" cy="65" r="4" fill="${strokeColor}"/>
            <circle cx="78" cy="65" r="4" fill="${strokeColor}"/>
            <path d="M42,60 Q46,58 50,60" stroke="${strokeColor}" stroke-width="2" fill="none"/>
            <path d="M74,60 Q78,58 82,60" stroke="${strokeColor}" stroke-width="2" fill="none"/>`,
    crying: `<path d="M42,68 L50,64" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M74,64 L82,68" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M42,75 Q42,85 46,85 Q50,85 50,75" fill="#bae6fd" opacity="0.8"/>
            <path d="M74,75 Q74,85 78,85 Q82,85 82,75" fill="#bae6fd" opacity="0.8"/>`,
    dizzy: `<path d="M42,62 L50,70 M50,62 L42,70" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M74,62 L82,70 M82,62 L74,70" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>`,
    proud: `<path d="M42,65 Q46,60 50,65" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M74,65 Q78,60 82,65" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>`,
  };

  const mouths: Record<string, string> = {
    happy: `<path d="M55,82 Q60,86 65,82" stroke="${strokeColor}" stroke-width="2.5" stroke-linecap="round" fill="none"/>`,
    sleepy: `<path d="M57,83 Q60,83 63,83" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" fill="none"/>`,
    sad: `<path d="M55,85 Q60,81 65,85" stroke="${strokeColor}" stroke-width="2.5" stroke-linecap="round" fill="none"/>`,
    excited: `<path d="M54,82 Q60,90 66,82" fill="${strokeColor}" opacity="0.8"/>`,
    focused: `<path d="M57,83 L63,83" stroke="${strokeColor}" stroke-width="2.5" stroke-linecap="round" fill="none"/>`,
    hungry: `<path d="M55,85 Q60,85 65,85" stroke="${strokeColor}" stroke-width="2.5" stroke-linecap="round" fill="none"/>
             <path d="M58,85 L58,88 M62,85 L62,88" stroke="${strokeColor}" stroke-width="1.5" stroke-linecap="round"/>`,
    crying: `<path d="M54,86 Q60,80 66,86" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" fill="none"/>`,
    dizzy: `<path d="M55,84 Q60,88 65,84 Q60,80 55,84" stroke="${strokeColor}" stroke-width="2" fill="none"/>`,
    proud: `<path d="M54,82 Q60,88 66,82" stroke="${strokeColor}" stroke-width="2.5" stroke-linecap="round" fill="none"/>`,
  };

  const ae = equippedAccessories || [];
  
  // Accessories (adapted from KittySVG but adjusted for Sloth head shape)
  const hat = ae.includes('hat') ? `<g transform="translate(0,-12)">
    <rect x="32" y="25" width="56" height="10" rx="4" fill="#8a6bc7" />
    <path d="M40,25 L40,10 Q40,4 46,4 L74,4 Q80,4 80,10 L80,25" fill="#9b7dd4" />
    </g>` : '';
  
  const glasses = ae.includes('glasses') ? `<g opacity="0.9" transform="translate(0,2)">
    <circle cx="46" cy="65" r="12" stroke="${strokeColor}" stroke-width="2.5" fill="rgba(255,255,255,0.1)"/>
    <circle cx="78" cy="65" r="12" stroke="${strokeColor}" stroke-width="2.5" fill="rgba(255,255,255,0.1)"/>
    <line x1="58" y1="65" x2="66" y2="65" stroke="${strokeColor}" stroke-width="2.5"/>
    </g>` : '';

  const bow = ae.includes('bow') ? `<g transform="translate(60,25)">
    <path d="M0,0 Q-12,-10 -18,0 Q-12,10 0,0Z" fill="#f472b6"/>
    <path d="M0,0 Q12,-10 18,0 Q12,10 0,0Z" fill="#f472b6"/>
    <circle cx="0" cy="0" r="4.5" fill="#f9a8d4"/>
    </g>` : '';

  const hp = ae.includes('headphones') ? `<g transform="translate(0,5)">
    <path d="M24,60 Q24,20 60,20 Q96,20 96,60" stroke="#4b5563" stroke-width="6" fill="none" stroke-linecap="round"/>
    <rect x="18" y="55" width="14" height="20" rx="7" fill="#6b7280" stroke="#374151" stroke-width="1"/>
    <rect x="88" y="55" width="14" height="20" rx="7" fill="#6b7280" stroke="#374151" stroke-width="1"/>
    </g>` : '';

  const crown = ae.includes('crown') ? `<g transform="translate(0,-15)">
    <path d="M35,25 L30,10 L45,18 L60,5 L75,18 L90,10 L85,25 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>
    <circle cx="60" cy="5" r="3" fill="#ef4444"/>
    <circle cx="30" cy="10" r="2" fill="#3b82f6"/>
    <circle cx="90" cy="10" r="2" fill="#3b82f6"/>
    </g>` : '';

  const scarf = ae.includes('scarf') ? `<g transform="translate(0, -5)">
    <path d="M35,95 Q60,110 85,95 L85,105 Q60,120 35,105 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="1"/>
    <path d="M75,100 L90,125 L105,120 L90,95 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="1"/>
    </g>` : '';

  const ribbon = ae.includes('ribbon') ? `<g transform="translate(35,90) scale(0.8)">
    <path d="M0,0 Q-12,-10 -18,0 Q-12,10 0,0Z" fill="#3b82f6"/>
    <path d="M0,0 Q12,-10 18,0 Q12,10 0,0Z" fill="#3b82f6"/>
    <circle cx="0" cy="0" r="4.5" fill="#60a5fa"/>
    </g>` : '';

  const bell = ae.includes('bell') ? `<g transform="translate(60,100)">
    <circle cx="0" cy="0" r="6" fill="#fbbf24" stroke="#d97706" stroke-width="1"/>
    <circle cx="0" cy="2" r="1.5" fill="#d97706"/>
    <line x1="-6" y1="0" x2="6" y2="0" stroke="#d97706" stroke-width="1"/>
    </g>` : '';

  const sunglasses = ae.includes('sunglasses') ? `<g opacity="0.95" transform="translate(0,2)">
    <path d="M35,65 L85,65" stroke="#1f2937" stroke-width="3"/>
    <rect x="35" y="60" width="22" height="12" rx="4" fill="#111827" />
    <rect x="63" y="60" width="22" height="12" rx="4" fill="#111827" />
    <path d="M38,62 L45,62" stroke="white" stroke-width="1" opacity="0.3"/>
    <path d="M66,62 L73,62" stroke="white" stroke-width="1" opacity="0.3"/>
    </g>` : '';

  const partyHat = ae.includes('party_hat') ? `<g transform="translate(0,-15)">
    <path d="M60,5 L40,30 L80,30 Z" fill="#f472b6" />
    <circle cx="60" cy="5" r="4" fill="#fbbf24" />
    <circle cx="50" cy="18" r="2" fill="white" opacity="0.5"/>
    <circle cx="70" cy="22" r="2" fill="white" opacity="0.5"/>
    </g>` : '';

  const cape = ae.includes('cape') ? `<g transform="translate(0,5)">
    <path d="M30,100 Q10,100 5,130 Q30,140 60,140 Q90,140 115,130 Q110,100 90,100" fill="#dc2626" />
    <path d="M35,95 Q60,105 85,95" stroke="#991b1b" stroke-width="4" fill="none" />
    </g>` : '';

  const tie = ae.includes('tie') ? `<g transform="translate(60,95)">
    <path d="M-6,0 L6,0 L4,18 L0,22 L-4,18 Z" fill="#1e40af" />
    <path d="M-7,0 L7,0 L0,6 Z" fill="#1d4ed8" />
    </g>` : '';

  const studyElements = isStudying ? `
    <g transform="translate(0, 10)">
      {/* Table line */}
      <line x1="10" y1="110" x2="110" y2="110" stroke="${strokeColor}" stroke-width="4" stroke-linecap="round"/>
      {/* Paper */}
      <rect x="40" y="105" width="40" height="25" fill="white" stroke="${strokeColor}" stroke-width="2" transform="rotate(-5, 60, 115)"/>
      {/* Pencil */}
      <g transform="translate(25, 95) rotate(-20)">
        <rect x="0" y="0" width="6" height="25" fill="#4caf50" stroke="${strokeColor}" stroke-width="1.5"/>
        <path d="M0,25 L3,32 L6,25 Z" fill="#ffcc80" stroke="${strokeColor}" stroke-width="1.5"/>
        <path d="M2,30 L3,32 L4,30 Z" fill="${strokeColor}"/>
      </g>
      {/* Little bird/chick from the image */}
      <g transform="translate(15, 115)">
        <circle cx="0" cy="0" r="10" fill="#fff176" stroke="${strokeColor}" stroke-width="2"/>
        <circle cx="-2" cy="-2" r="1.5" fill="${strokeColor}"/>
        <path d="M8,0 L12,-2 L12,2 Z" fill="#ffb74d" stroke="${strokeColor}" stroke-width="1"/>
      </g>
    </g>
  ` : '';

  return (
    <svg 
      width={size} 
      height={size * (130/120)} 
      viewBox="0 0 120 130" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      style={{ filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.1))' }}
    >
      <defs>
        <filter id="slothShadow">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.1"/>
        </filter>
      </defs>

      {/* Body */}
      <ellipse cx="60" cy="105" rx="38" ry="28" fill={bodyColor} stroke={strokeColor} strokeWidth="3" />
      
      {/* Arms (if studying, one is holding pencil) */}
      {!isStudying && (
        <>
          <path d="M30,100 Q20,110 25,120" stroke={strokeColor} strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M90,100 Q100,110 95,120" stroke={strokeColor} strokeWidth="6" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* Head */}
      <g transform="translate(0, -5)">
        {/* Main Head Shape */}
        <circle cx="60" cy="60" r="42" fill={bodyColor} stroke={strokeColor} strokeWidth="3" />
        
        {/* Hair Tufts */}
        <path d="M55,20 Q60,10 65,20" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M50,22 Q55,15 60,22" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Face Patch (Heart-ish shape) */}
        <path 
          d="M60,95 Q30,95 25,60 Q25,30 60,30 Q95,30 95,60 Q90,95 60,95" 
          fill={facePatchColor} 
          stroke={strokeColor} 
          strokeWidth="2"
        />

        {/* Eye Patches */}
        <ellipse cx="42" cy="65" rx="12" ry="18" fill={eyePatchColor} transform="rotate(15, 42, 65)" opacity="0.8" />
        <ellipse cx="78" cy="65" rx="12" ry="18" fill={eyePatchColor} transform="rotate(-15, 78, 65)" opacity="0.8" />

        {/* Face Details */}
        <g dangerouslySetInnerHTML={{ __html: eyes[mood] || eyes.happy }} />
        <g dangerouslySetInnerHTML={{ __html: mouths[mood] || mouths.happy }} />
        
        {/* Nose */}
        <rect x="57" y="72" width="6" height="3" rx="1.5" fill={strokeColor} />
      </g>

      {/* Accessories */}
      <g dangerouslySetInnerHTML={{ __html: hat + glasses + bow + hp + crown + scarf + ribbon + bell + sunglasses + partyHat + cape + tie }} />

      {/* Study Elements */}
      <g dangerouslySetInnerHTML={{ __html: studyElements }} />
    </svg>
  );
};
