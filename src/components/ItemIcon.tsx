import React from 'react';

interface ItemIconProps {
  id: string;
  size?: number;
  className?: string;
}

export const ItemIcon = ({ id, size = 48, className }: ItemIconProps) => {
  const strokeColor = '#4a3728';
  
  const renderIcon = () => {
    switch (id) {
      // --- Accessories ---
      case 'hat':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="10" y="40" width="80" height="15" rx="6" fill="#8a6bc7" stroke={strokeColor} strokeWidth="3" />
            <path d="M25,40 L25,15 Q25,5 35,5 L65,5 Q75,5 75,15 L75,40" fill="#9b7dd4" stroke={strokeColor} strokeWidth="3" />
          </g>
        );
      case 'glasses':
        return (
          <g transform="translate(10, 25) scale(0.8)">
            <circle cx="25" cy="25" r="20" stroke={strokeColor} strokeWidth="4" fill="rgba(255,255,255,0.2)"/>
            <circle cx="75" cy="25" r="20" stroke={strokeColor} strokeWidth="4" fill="rgba(255,255,255,0.2)"/>
            <line x1="45" y1="25" x2="55" y2="25" stroke={strokeColor} strokeWidth="4" strokeLinecap="round"/>
          </g>
        );
      case 'bow':
        return (
          <g transform="translate(10, 20) scale(0.8)">
            <path d="M50,30 Q20,10 10,30 Q20,50 50,30Z" fill="#f472b6" stroke={strokeColor} strokeWidth="3" />
            <path d="M50,30 Q80,10 90,30 Q80,50 50,30Z" fill="#f472b6" stroke={strokeColor} strokeWidth="3" />
            <circle cx="50" cy="30" r="10" fill="#f9a8d4" stroke={strokeColor} strokeWidth="3" />
          </g>
        );
      case 'headphones':
        return (
          <g transform="translate(10, 15) scale(0.8)">
            <path d="M15,60 Q15,10 50,10 Q85,10 85,60" stroke="#4b5563" strokeWidth="8" fill="none" strokeLinecap="round"/>
            <rect x="5" y="50" width="20" height="30" rx="10" fill="#6b7280" stroke={strokeColor} strokeWidth="3"/>
            <rect x="75" y="50" width="20" height="30" rx="10" fill="#6b7280" stroke={strokeColor} strokeWidth="3"/>
          </g>
        );
      case 'crown':
        return (
          <g transform="translate(10, 15) scale(0.8)">
            <path d="M10,50 L5,20 L30,35 L50,10 L70,35 L95,20 L90,50 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="3"/>
            <circle cx="50" cy="10" r="5" fill="#ef4444" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'scarf':
        return (
          <g transform="translate(10, 20) scale(0.8)">
            <path d="M10,30 Q50,60 90,30 L90,50 Q50,80 10,50 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="3"/>
            <path d="M70,40 L85,80 L105,75 L90,35 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="3"/>
          </g>
        );
      case 'ribbon':
        return (
          <g transform="translate(20, 20) scale(0.6)">
            <path d="M50,50 Q20,30 10,50 Q20,70 50,50Z" fill="#3b82f6" stroke={strokeColor} strokeWidth="4" />
            <path d="M50,50 Q80,30 90,50 Q80,70 50,50Z" fill="#3b82f6" stroke={strokeColor} strokeWidth="4" />
            <circle cx="50" cy="50" r="12" fill="#60a5fa" stroke={strokeColor} strokeWidth="4" />
          </g>
        );
      case 'bell':
        return (
          <g transform="translate(25, 20) scale(0.7)">
            <circle cx="35" cy="35" r="30" fill="#fbbf24" stroke="#d97706" strokeWidth="4"/>
            <circle cx="35" cy="45" r="6" fill="#d97706"/>
            <line x1="5" y1="35" x2="65" y2="35" stroke="#d97706" strokeWidth="4"/>
          </g>
        );
      case 'sunglasses':
        return (
          <g transform="translate(10, 30) scale(0.8)">
            <path d="M5,20 L95,20" stroke="#1f2937" strokeWidth="6" strokeLinecap="round"/>
            <rect x="10" y="15" width="35" height="25" rx="8" fill="#111827" stroke={strokeColor} strokeWidth="2"/>
            <rect x="55" y="15" width="35" height="25" rx="8" fill="#111827" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'party_hat':
        return (
          <g transform="translate(20, 10) scale(0.8)">
            <path d="M40,5 L5,70 L75,70 Z" fill="#f472b6" stroke={strokeColor} strokeWidth="3"/>
            <circle cx="40" cy="5" r="8" fill="#fbbf24" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'cape':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <path d="M10,30 Q5,30 5,80 Q50,100 95,80 Q95,30 90,30" fill="#dc2626" stroke="#991b1b" strokeWidth="3"/>
            <path d="M15,25 Q50,45 85,25" stroke="#991b1b" strokeWidth="6" fill="none" strokeLinecap="round"/>
          </g>
        );
      case 'tie':
        return (
          <g transform="translate(30, 10) scale(0.8)">
            <path d="M0,10 L20,10 L16,60 L10,75 L4,60 Z" fill="#1e40af" stroke={strokeColor} strokeWidth="3"/>
            <path d="M-5,10 L25,10 L10,25 Z" fill="#1d4ed8" stroke={strokeColor} strokeWidth="3"/>
          </g>
        );

      // --- Backgrounds ---
      case 'bedroom':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="5" y="5" width="90" height="90" rx="15" fill="#e9d5ff" stroke={strokeColor} strokeWidth="3"/>
            <rect x="20" y="20" width="30" height="40" rx="4" fill="white" stroke={strokeColor} strokeWidth="2"/>
            <line x1="20" y1="40" x2="50" y2="40" stroke={strokeColor} strokeWidth="2"/>
            <line x1="35" y1="20" x2="35" y2="60" stroke={strokeColor} strokeWidth="2"/>
            <rect x="15" y="70" width="70" height="15" rx="4" fill="#9b7dd4" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'forest':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="5" y="5" width="90" height="90" rx="15" fill="#dcfce7" stroke={strokeColor} strokeWidth="3"/>
            <path d="M30,80 L30,60 M70,80 L70,60" stroke="#78350f" strokeWidth="8" strokeLinecap="round"/>
            <circle cx="30" cy="50" r="25" fill="#22c55e" stroke={strokeColor} strokeWidth="2"/>
            <circle cx="70" cy="50" r="25" fill="#16a34a" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'space':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="5" y="5" width="90" height="90" rx="15" fill="#1e1b4b" stroke={strokeColor} strokeWidth="3"/>
            <circle cx="50" cy="50" r="25" fill="#6366f1" stroke={strokeColor} strokeWidth="2"/>
            <ellipse cx="50" cy="50" rx="40" ry="10" fill="none" stroke="#818cf8" strokeWidth="3" transform="rotate(-20, 50, 50)"/>
            <circle cx="20" cy="20" r="2" fill="white"/>
            <circle cx="80" cy="30" r="2" fill="white"/>
            <circle cx="30" cy="80" r="2" fill="white"/>
          </g>
        );
      case 'beach':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="5" y="5" width="90" height="90" rx="15" fill="#bae6fd" stroke={strokeColor} strokeWidth="3"/>
            <rect x="5" y="60" width="90" height="35" rx="0" fill="#fde047" />
            <circle cx="75" cy="25" r="15" fill="#fbbf24" stroke={strokeColor} strokeWidth="2"/>
            <path d="M5,60 Q25,50 45,60 Q65,70 85,60 L95,60" stroke="#0ea5e9" strokeWidth="4" fill="none"/>
          </g>
        );
      case 'cafe':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="5" y="5" width="90" height="90" rx="15" fill="#fef3c7" stroke={strokeColor} strokeWidth="3"/>
            <path d="M30,40 L70,40 L65,70 L35,70 Z" fill="#d97706" stroke={strokeColor} strokeWidth="3"/>
            <path d="M70,45 Q85,45 85,55 Q85,65 70,65" stroke={strokeColor} strokeWidth="3" fill="none"/>
            <path d="M40,20 Q45,10 50,20 M50,20 Q55,10 60,20" stroke={strokeColor} strokeWidth="2" fill="none"/>
          </g>
        );
      case 'library':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="5" y="5" width="90" height="90" rx="15" fill="#ffedd5" stroke={strokeColor} strokeWidth="3"/>
            <rect x="20" y="30" width="15" height="50" fill="#9b7dd4" stroke={strokeColor} strokeWidth="2"/>
            <rect x="35" y="20" width="15" height="60" fill="#f472b6" stroke={strokeColor} strokeWidth="2"/>
            <rect x="50" y="40" width="15" height="40" fill="#fbbf24" stroke={strokeColor} strokeWidth="2"/>
            <rect x="65" y="25" width="15" height="55" fill="#3b82f6" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'garden':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="5" y="5" width="90" height="90" rx="15" fill="#f0fdf4" stroke={strokeColor} strokeWidth="3"/>
            <rect x="20" y="20" width="8" height="70" rx="4" fill="#4ade80" stroke={strokeColor} strokeWidth="2"/>
            <rect x="45" y="10" width="8" height="80" rx="4" fill="#22c55e" stroke={strokeColor} strokeWidth="2"/>
            <rect x="70" y="30" width="8" height="60" rx="4" fill="#16a34a" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'ocean':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="5" y="5" width="90" height="90" rx="15" fill="#0c4a6e" stroke={strokeColor} strokeWidth="3"/>
            <circle cx="30" cy="40" r="15" fill="#0ea5e9" stroke={strokeColor} strokeWidth="2"/>
            <path d="M45,40 L60,30 L60,50 Z" fill="#0ea5e9" stroke={strokeColor} strokeWidth="2"/>
            <circle cx="70" cy="20" r="4" fill="white" opacity="0.4"/>
            <circle cx="80" cy="40" r="6" fill="white" opacity="0.4"/>
          </g>
        );

      // --- Food ---
      case 'leaves':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <path d="M50,80 Q20,50 50,20 Q80,50 50,80" fill="#4ade80" stroke={strokeColor} strokeWidth="3"/>
            <line x1="50" y1="20" x2="50" y2="80" stroke={strokeColor} strokeWidth="2"/>
            <path d="M30,10 Q10,40 30,70 Q50,40 30,10" fill="#22c55e" stroke={strokeColor} strokeWidth="3" transform="rotate(-30, 30, 40)"/>
          </g>
        );
      case 'hibiscus':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <circle cx="50" cy="50" r="15" fill="#fbbf24" stroke={strokeColor} strokeWidth="2"/>
            {[0, 72, 144, 216, 288].map(angle => (
              <ellipse key={angle} cx="50" cy="25" rx="15" ry="20" fill="#f472b6" stroke={strokeColor} strokeWidth="3" transform={`rotate(${angle}, 50, 50)`}/>
            ))}
          </g>
        );
      case 'treat':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <circle cx="50" cy="50" r="40" fill="#d97706" stroke={strokeColor} strokeWidth="3"/>
            <circle cx="35" cy="35" r="5" fill={strokeColor}/>
            <circle cx="65" cy="40" r="5" fill={strokeColor}/>
            <circle cx="45" cy="65" r="5" fill={strokeColor}/>
            <circle cx="55" cy="25" r="5" fill={strokeColor}/>
          </g>
        );
      case 'premium_can':
        return (
          <g transform="translate(20, 10) scale(0.8)">
            <rect x="10" y="20" width="40" height="60" rx="4" fill="#94a3b8" stroke={strokeColor} strokeWidth="3"/>
            <ellipse cx="30" cy="20" rx="20" ry="8" fill="#cbd5e1" stroke={strokeColor} strokeWidth="3"/>
            <rect x="10" y="40" width="40" height="20" fill="#ef4444" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'sushi':
        return (
          <g transform="translate(10, 20) scale(0.8)">
            <rect x="10" y="40" width="80" height="30" rx="10" fill="white" stroke={strokeColor} strokeWidth="3"/>
            <rect x="10" y="25" width="80" height="20" rx="8" fill="#fb923c" stroke={strokeColor} strokeWidth="3"/>
            <line x1="25" y1="25" x2="40" y2="45" stroke="white" strokeWidth="2" opacity="0.5"/>
            <line x1="55" y1="25" x2="70" y2="45" stroke="white" strokeWidth="2" opacity="0.5"/>
          </g>
        );
      case 'cake':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <path d="M10,80 L90,80 L90,40 L50,20 L10,40 Z" fill="#fbcfe8" stroke={strokeColor} strokeWidth="3"/>
            <rect x="10" y="55" width="80" height="10" fill="#f472b6" />
            <circle cx="50" cy="15" r="8" fill="#ef4444" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'pizza':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <path d="M50,10 L10,80 Q50,95 90,80 Z" fill="#fde047" stroke={strokeColor} strokeWidth="3"/>
            <path d="M10,80 Q50,95 90,80" stroke="#d97706" strokeWidth="8" fill="none" strokeLinecap="round"/>
            <circle cx="40" cy="40" r="5" fill="#ef4444"/>
            <circle cx="60" cy="60" r="5" fill="#ef4444"/>
            <circle cx="45" cy="70" r="5" fill="#ef4444"/>
          </g>
        );
      case 'burger':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <path d="M10,40 Q50,10 90,40 Z" fill="#fbbf24" stroke={strokeColor} strokeWidth="3"/>
            <rect x="10" y="40" width="80" height="10" fill="#4ade80" stroke={strokeColor} strokeWidth="2"/>
            <rect x="10" y="50" width="80" height="15" fill="#78350f" stroke={strokeColor} strokeWidth="2"/>
            <path d="M10,65 Q50,85 90,65 Z" fill="#fbbf24" stroke={strokeColor} strokeWidth="3"/>
          </g>
        );
      case 'ice_cream':
        return (
          <g transform="translate(20, 10) scale(0.8)">
            <path d="M30,90 L10,50 L50,50 Z" fill="#d97706" stroke={strokeColor} strokeWidth="3"/>
            <circle cx="30" cy="40" r="25" fill="#fbcfe8" stroke={strokeColor} strokeWidth="3"/>
            <circle cx="30" cy="15" r="8" fill="#ef4444" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'ramen':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <path d="M10,50 Q10,90 50,90 Q90,90 90,50 Z" fill="#ef4444" stroke={strokeColor} strokeWidth="3"/>
            <rect x="20" y="40" width="60" height="15" rx="4" fill="#fde047" stroke={strokeColor} strokeWidth="2"/>
            <circle cx="40" cy="45" r="10" fill="white" stroke={strokeColor} strokeWidth="2"/>
            <circle cx="40" cy="45" r="5" fill="#fbbf24"/>
          </g>
        );
      case 'pancake':
        return (
          <g transform="translate(10, 20) scale(0.8)">
            <ellipse cx="50" cy="60" rx="40" ry="15" fill="#fbbf24" stroke={strokeColor} strokeWidth="3"/>
            <ellipse cx="50" cy="45" rx="40" ry="15" fill="#fbbf24" stroke={strokeColor} strokeWidth="3"/>
            <ellipse cx="50" cy="30" rx="40" ry="15" fill="#fbbf24" stroke={strokeColor} strokeWidth="3"/>
            <rect x="40" y="20" width="20" height="10" fill="#f59e0b" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'donut':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <circle cx="50" cy="50" r="40" fill="#d97706" stroke={strokeColor} strokeWidth="3"/>
            <circle cx="50" cy="50" r="35" fill="#f472b6" stroke="none"/>
            <circle cx="50" cy="50" r="15" fill="white" stroke={strokeColor} strokeWidth="3"/>
            <rect x="30" y="30" width="5" height="10" fill="white" transform="rotate(45, 30, 30)"/>
            <rect x="70" y="40" width="5" height="10" fill="white" transform="rotate(-30, 70, 40)"/>
          </g>
        );

      // --- Moods & UI ---
      case 'target':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <circle cx="50" cy="50" r="45" fill="#ef4444" stroke={strokeColor} strokeWidth="3"/>
            <circle cx="50" cy="50" r="30" fill="white" stroke={strokeColor} strokeWidth="3"/>
            <circle cx="50" cy="50" r="15" fill="#ef4444" stroke={strokeColor} strokeWidth="3"/>
          </g>
        );
      case 'zzz':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <path d="M20,30 L60,30 L20,70 L60,70" stroke={strokeColor} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M50,10 L80,10 L50,40 L80,40" stroke={strokeColor} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(10, -10) scale(0.7)"/>
          </g>
        );
      case 'fire':
      case 'flame':
        return (
          <g transform="translate(10, 5) scale(0.8)">
            <path d="M50,95 Q10,70 10,40 Q10,10 50,30 Q90,10 90,40 Q90,70 50,95" fill="#f97316" stroke={strokeColor} strokeWidth="3"/>
            <path d="M50,85 Q25,65 25,45 Q25,25 50,40 Q75,25 75,45 Q75,65 50,85" fill="#fbbf24" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'moon':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <path d="M75,15 Q50,15 35,35 Q20,55 25,80 Q50,85 70,70 Q55,70 45,55 Q35,40 45,25 Q55,15 75,15" fill="#fef3c7" stroke={strokeColor} strokeWidth="3"/>
          </g>
        );
      case 'gem':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <path d="M20,30 L50,10 L80,30 L70,80 L30,80 Z" fill="#60a5fa" stroke={strokeColor} strokeWidth="3"/>
            <path d="M20,30 L80,30 M50,10 L50,80" stroke="white" strokeWidth="2" opacity="0.5"/>
          </g>
        );
      case 'calendar':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="10" y="20" width="80" height="70" rx="8" fill="white" stroke={strokeColor} strokeWidth="3"/>
            <rect x="10" y="20" width="80" height="20" rx="0" fill="#ef4444" stroke={strokeColor} strokeWidth="3"/>
            <line x1="30" y1="10" x2="30" y2="30" stroke={strokeColor} strokeWidth="4" strokeLinecap="round"/>
            <line x1="70" y1="10" x2="70" y2="30" stroke={strokeColor} strokeWidth="4" strokeLinecap="round"/>
          </g>
        );
      case 'award':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <circle cx="50" cy="40" r="30" fill="#fbbf24" stroke="#d97706" strokeWidth="3"/>
            <path d="M35,65 L25,95 L50,80 L75,95 L65,65" fill="#ef4444" stroke="#b91c1c" strokeWidth="3"/>
            <circle cx="50" cy="40" r="15" fill="#fde047" stroke="#d97706" strokeWidth="2"/>
          </g>
        );
      case 'pleading':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <circle cx="50" cy="50" r="45" fill="#fbbf24" stroke={strokeColor} strokeWidth="3"/>
            <circle cx="30" cy="40" r="12" fill="white" stroke={strokeColor} strokeWidth="2"/>
            <circle cx="70" cy="40" r="12" fill="white" stroke={strokeColor} strokeWidth="2"/>
            <circle cx="30" cy="40" r="6" fill={strokeColor}/>
            <circle cx="70" cy="40" r="6" fill={strokeColor}/>
            <path d="M40,75 Q50,65 60,75" stroke={strokeColor} strokeWidth="3" fill="none" strokeLinecap="round"/>
          </g>
        );
      case 'crying':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <circle cx="50" cy="50" r="45" fill="#fbbf24" stroke={strokeColor} strokeWidth="3"/>
            <path d="M30,40 L40,35 M70,40 L60,35" stroke={strokeColor} strokeWidth="3" strokeLinecap="round"/>
            <path d="M30,55 Q30,65 35,65 Q40,65 40,55" fill="#bae6fd" stroke={strokeColor} strokeWidth="1"/>
            <path d="M70,55 Q70,65 75,65 Q80,65 80,55" fill="#bae6fd" stroke={strokeColor} strokeWidth="1"/>
            <path d="M40,75 Q50,65 60,75" stroke={strokeColor} strokeWidth="3" fill="none" strokeLinecap="round"/>
          </g>
        );
      case 'dizzy':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <circle cx="50" cy="50" r="45" fill="#fbbf24" stroke={strokeColor} strokeWidth="3"/>
            <path d="M30,35 L40,45 M40,35 L30,45" stroke={strokeColor} strokeWidth="3" strokeLinecap="round"/>
            <path d="M60,35 L70,45 M70,35 L60,45" stroke={strokeColor} strokeWidth="3" strokeLinecap="round"/>
            <circle cx="50" cy="70" r="8" stroke={strokeColor} strokeWidth="3" fill="none"/>
          </g>
        );
      case 'bento':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="5" y="10" width="90" height="80" rx="10" fill="#ef4444" stroke={strokeColor} strokeWidth="3"/>
            <line x1="5" y1="50" x2="95" y2="50" stroke={strokeColor} strokeWidth="3"/>
            <line x1="50" y1="50" x2="50" y2="90" stroke={strokeColor} strokeWidth="3"/>
            <circle cx="25" cy="30" r="10" fill="white" stroke={strokeColor} strokeWidth="2"/>
            <circle cx="25" cy="30" r="4" fill="#ef4444"/>
            <rect x="60" y="20" width="25" height="20" rx="4" fill="#fbbf24" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'star':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <path d="M50,5 L63,35 L95,35 L70,55 L80,85 L50,65 L20,85 L30,55 L5,35 L37,35 Z" fill="#fbbf24" stroke={strokeColor} strokeWidth="3" strokeLinejoin="round"/>
          </g>
        );
      
      // --- Background Decor ---
      case 'tree_round':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="45" y="60" width="10" height="30" fill="#78350f" stroke={strokeColor} strokeWidth="2"/>
            <circle cx="50" cy="40" r="35" fill="#22c55e" stroke={strokeColor} strokeWidth="3"/>
          </g>
        );
      case 'tree_pine':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="45" y="70" width="10" height="20" fill="#78350f" stroke={strokeColor} strokeWidth="2"/>
            <path d="M50,5 L20,40 L80,40 Z" fill="#16a34a" stroke={strokeColor} strokeWidth="3"/>
            <path d="M50,25 L15,60 L85,60 Z" fill="#16a34a" stroke={strokeColor} strokeWidth="3"/>
            <path d="M50,45 L10,80 L90,80 Z" fill="#16a34a" stroke={strokeColor} strokeWidth="3"/>
          </g>
        );
      case 'planet':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <circle cx="50" cy="50" r="30" fill="#6366f1" stroke={strokeColor} strokeWidth="3"/>
            <ellipse cx="50" cy="50" rx="45" ry="12" fill="none" stroke="#818cf8" strokeWidth="4" transform="rotate(-20, 50, 50)"/>
          </g>
        );
      case 'rocket':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <path d="M50,10 Q30,40 30,80 L70,80 Q70,40 50,10" fill="#cbd5e1" stroke={strokeColor} strokeWidth="3"/>
            <path d="M30,60 L10,85 L30,80 Z" fill="#ef4444" stroke={strokeColor} strokeWidth="2"/>
            <path d="M70,60 L90,85 L70,80 Z" fill="#ef4444" stroke={strokeColor} strokeWidth="2"/>
            <circle cx="50" cy="40" r="8" fill="#bae6fd" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'sun':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <circle cx="50" cy="50" r="30" fill="#fbbf24" stroke={strokeColor} strokeWidth="3"/>
            {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
              <line key={angle} x1="50" y1="10" x2="50" y2="0" stroke="#fbbf24" strokeWidth="6" strokeLinecap="round" transform={`rotate(${angle}, 50, 50)`}/>
            ))}
          </g>
        );
      case 'beach_ball':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <circle cx="50" cy="50" r="40" fill="white" stroke={strokeColor} strokeWidth="3"/>
            <path d="M50,10 Q30,50 50,90" stroke={strokeColor} strokeWidth="3" fill="#ef4444"/>
            <path d="M50,10 Q70,50 50,90" stroke={strokeColor} strokeWidth="3" fill="#3b82f6"/>
          </g>
        );
      case 'coffee':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <path d="M20,30 L80,30 L75,80 Q75,90 65,90 L35,90 Q25,90 25,80 Z" fill="#d97706" stroke={strokeColor} strokeWidth="3"/>
            <path d="M80,40 Q95,40 95,55 Q95,70 80,70" stroke={strokeColor} strokeWidth="3" fill="none"/>
          </g>
        );
      case 'croissant':
        return (
          <g transform="translate(10, 20) scale(0.8)">
            <path d="M10,50 Q30,20 50,20 Q70,20 90,50 Q70,80 50,80 Q30,80 10,50" fill="#f59e0b" stroke={strokeColor} strokeWidth="3"/>
            <path d="M30,25 Q35,50 30,75" stroke={strokeColor} strokeWidth="2" fill="none"/>
            <path d="M50,20 Q55,50 50,80" stroke={strokeColor} strokeWidth="2" fill="none"/>
            <path d="M70,25 Q75,50 70,75" stroke={strokeColor} strokeWidth="2" fill="none"/>
          </g>
        );
      case 'book_closed':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="20" y="10" width="60" height="80" rx="4" fill="#9b7dd4" stroke={strokeColor} strokeWidth="3"/>
            <rect x="20" y="10" width="15" height="80" fill="#8a6bc7" stroke={strokeColor} strokeWidth="2"/>
            <line x1="45" y1="30" x2="65" y2="30" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.5"/>
            <line x1="45" y1="50" x2="65" y2="50" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.5"/>
          </g>
        );
      case 'book_open':
        return (
          <g transform="translate(5, 20) scale(0.9)">
            <path d="M50,80 Q30,80 10,70 L10,20 Q30,30 50,30 Q70,30 90,20 L90,70 Q70,80 50,80" fill="white" stroke={strokeColor} strokeWidth="3"/>
            <line x1="50" y1="30" x2="50" y2="80" stroke={strokeColor} strokeWidth="3"/>
          </g>
        );
      case 'bamboo':
        return (
          <g transform="translate(30, 10) scale(0.8)">
            <rect x="0" y="0" width="15" height="90" rx="4" fill="#22c55e" stroke={strokeColor} strokeWidth="3"/>
            <line x1="0" y1="30" x2="15" y2="30" stroke={strokeColor} strokeWidth="3"/>
            <line x1="0" y1="60" x2="15" y2="60" stroke={strokeColor} strokeWidth="3"/>
            <path d="M15,20 Q30,10 40,20" fill="#4ade80" stroke={strokeColor} strokeWidth="2"/>
            <path d="M0,40 Q-15,30 -25,40" fill="#4ade80" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'flower_pink':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <circle cx="50" cy="50" r="12" fill="#fbbf24" stroke={strokeColor} strokeWidth="2"/>
            {[0, 72, 144, 216, 288].map(angle => (
              <ellipse key={angle} cx="50" cy="28" rx="12" ry="18" fill="#f472b6" stroke={strokeColor} strokeWidth="2" transform={`rotate(${angle}, 50, 50)`}/>
            ))}
          </g>
        );
      case 'torii':
        return (
          <g transform="translate(10, 10) scale(0.8)">
            <rect x="20" y="20" width="10" height="70" fill="#ef4444" stroke={strokeColor} strokeWidth="2"/>
            <rect x="70" y="20" width="10" height="70" fill="#ef4444" stroke={strokeColor} strokeWidth="2"/>
            <rect x="10" y="10" width="80" height="10" rx="2" fill="#ef4444" stroke={strokeColor} strokeWidth="3"/>
            <rect x="15" y="25" width="70" height="8" fill="#ef4444" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      case 'dolphin':
        return (
          <g transform="translate(10, 20) scale(0.8)">
            <path d="M10,60 Q30,10 80,30 Q95,40 90,60 Q70,50 50,60 Q30,70 10,60" fill="#0ea5e9" stroke={strokeColor} strokeWidth="3"/>
            <path d="M80,30 L95,15 L95,45 Z" fill="#0ea5e9" stroke={strokeColor} strokeWidth="2"/>
            <circle cx="75" cy="35" r="3" fill="white"/>
          </g>
        );
      case 'shell':
        return (
          <g transform="translate(20, 20) scale(0.7)">
            <path d="M50,80 Q10,70 10,40 Q10,10 50,10 Q90,10 90,40 Q90,70 50,80" fill="#ffedd5" stroke={strokeColor} strokeWidth="3"/>
            <line x1="50" y1="10" x2="50" y2="80" stroke={strokeColor} strokeWidth="2"/>
            <line x1="50" y1="10" x2="20" y2="70" stroke={strokeColor} strokeWidth="2"/>
            <line x1="50" y1="10" x2="80" y2="70" stroke={strokeColor} strokeWidth="2"/>
          </g>
        );
      
      // --- Particles ---
      case 'sparkle':
      case 'sparkles':
        return (
          <g transform="translate(20, 20) scale(0.6)">
            <path d="M50,0 L60,40 L100,50 L60,60 L50,100 L40,60 L0,50 L40,40 Z" fill="white" stroke={strokeColor} strokeWidth="4"/>
          </g>
        );
      case 'flower_small':
        return (
          <g transform="translate(20, 20) scale(0.6)">
            <circle cx="50" cy="50" r="15" fill="#fbbf24" stroke={strokeColor} strokeWidth="4"/>
            {[0, 72, 144, 216, 288].map(angle => (
              <circle key={angle} cx="50" cy="20" r="15" fill="#f472b6" stroke={strokeColor} strokeWidth="4" transform={`rotate(${angle}, 50, 50)`}/>
            ))}
          </g>
        );
      case 'cloud':
        return (
          <g transform="translate(10, 20) scale(0.8)">
            <circle cx="30" cy="50" r="20" fill="white" stroke={strokeColor} strokeWidth="3"/>
            <circle cx="50" cy="40" r="25" fill="white" stroke={strokeColor} strokeWidth="3"/>
            <circle cx="70" cy="50" r="20" fill="white" stroke={strokeColor} strokeWidth="3"/>
            <rect x="30" y="50" width="40" height="20" fill="white" />
            <line x1="30" y1="70" x2="70" y2="70" stroke={strokeColor} strokeWidth="3"/>
          </g>
        );
      case 'star_small':
        return (
          <g transform="translate(20, 20) scale(0.6)">
            <path d="M50,5 L63,35 L95,35 L70,55 L80,85 L50,65 L20,85 L30,55 L5,35 L37,35 Z" fill="#fbbf24" stroke={strokeColor} strokeWidth="4"/>
          </g>
        );
      
      default:
        return <text x="50" y="60" fontSize="40" textAnchor="middle">❓</text>;
    }
  };

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {renderIcon()}
    </svg>
  );
};
