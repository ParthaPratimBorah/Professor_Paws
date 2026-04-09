import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { SlothMood } from '../types';
import { SHOP_ITEMS } from '../constants';
import { cn } from '../lib/utils';
import { SlothSVG } from './SlothSVG';
import { ItemIcon } from './ItemIcon';
import { BackgroundSVG } from './BackgroundSVG';

interface SlothCharacterProps {
  mood: SlothMood;
  equippedItems: string[];
  hunger: number;
  onFeed: () => void;
  slothName?: string;
  color?: string;
  isStudying?: boolean;
  className?: string;
  showBackground?: boolean;
  showFeedButton?: boolean;
  showSpeechBubble?: boolean;
  size?: number;
}

export const SlothCharacter = ({ 
  mood, 
  equippedItems, 
  hunger, 
  onFeed, 
  slothName,
  color,
  isStudying, 
  className,
  showBackground = true,
  showFeedButton = true,
  showSpeechBubble = true,
  size = 180
}: SlothCharacterProps) => {
  const equippedBackground = useMemo(() => 
    SHOP_ITEMS.find(item => item.cat === 'background' && equippedItems.includes(item.id))
  , [equippedItems]);

  const accessories = useMemo(() => {
    const acc = [...equippedItems];
    if (isStudying) acc.push('book');
    return acc;
  }, [equippedItems, isStudying]);

  return (
    <div className={cn("relative w-full mx-auto isolate", className)}>
      <motion.div 
        initial={{ rotateY: -5, rotateX: 5 }}
        animate={{ rotateY: 5, rotateX: -5 }}
        transition={{ repeat: Infinity, repeatType: "mirror", duration: 6, ease: "easeInOut" }}
        className={cn(
          "relative w-full flex flex-col items-center justify-center isolate transition-all duration-500",
          showBackground ? "aspect-square rounded-[40px] shadow-2xl border-8 border-white" : "rounded-none shadow-none overflow-visible border-0"
        )}
      >
        {showBackground && (
          <div className="absolute inset-0 transition-all duration-700 z-0 overflow-hidden rounded-[32px]">
            <BackgroundSVG id={equippedBackground?.id || 'default'} />
            
            {/* Additional Decor on top of BackgroundSVG */}
            {equippedBackground?.id === 'forest' && (
              <>
                <div className="absolute bottom-12 left-10 opacity-40"><ItemIcon id="tree_round" size={60} /></div>
                <div className="absolute bottom-16 right-12 opacity-40"><ItemIcon id="tree_pine" size={60} /></div>
                <div className="absolute top-10 right-20 text-4xl opacity-20">☁️</div>
              </>
            )}
            {equippedBackground?.id === 'space' && (
              <>
                <div className="absolute top-10 left-10 animate-pulse"><ItemIcon id="planet" size={40} /></div>
                <div className="absolute bottom-20 right-10 opacity-20"><ItemIcon id="rocket" size={60} /></div>
              </>
            )}
            {equippedBackground?.id === 'beach' && (
              <>
                <div className="absolute top-8 right-8 animate-pulse"><ItemIcon id="sun" size={60} /></div>
                <div className="absolute bottom-10 left-10"><ItemIcon id="beach_ball" size={50} /></div>
              </>
            )}
            {equippedBackground?.id === 'cafe' && (
              <>
                <div className="absolute top-12 left-10"><ItemIcon id="coffee" size={40} /></div>
                <div className="absolute top-12 right-10"><ItemIcon id="croissant" size={40} /></div>
              </>
            )}
            {equippedBackground?.id === 'library' && (
              <>
                <div className="absolute top-10 left-10"><ItemIcon id="book_closed" size={50} /></div>
                <div className="absolute top-10 right-10"><ItemIcon id="book_open" size={50} /></div>
              </>
            )}
            {equippedBackground?.id === 'garden' && (
              <>
                <div className="absolute top-10 left-10"><ItemIcon id="bamboo" size={50} /></div>
                <div className="absolute bottom-12 right-10"><ItemIcon id="flower_pink" size={60} /></div>
                <div className="absolute top-12 right-12 opacity-30"><ItemIcon id="torii" size={40} /></div>
              </>
            )}
            {equippedBackground?.id === 'ocean' && (
              <>
                <div className="absolute top-10 right-10 animate-bounce"><ItemIcon id="dolphin" size={50} /></div>
                <div className="absolute bottom-12 left-10"><ItemIcon id="shell" size={50} /></div>
              </>
            )}
          </div>
        )}

        {/* Debug Label (Hidden) */}
        {showBackground && (
          <div className="absolute bottom-4 left-4 z-50 text-[10px] text-white/20 font-mono pointer-events-none opacity-0">
            BG: {equippedBackground?.label || 'Default'}
          </div>
        )}

        {/* Hunger Bar Overlay */}
        {showBackground && (
          <div className="absolute top-4 left-6 right-6 z-40 flex items-center gap-2">
          <div className="flex-1 h-2 bg-black/5 rounded-full overflow-hidden border border-white/20">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${hunger}%` }}
              className={cn(
                "h-full transition-colors duration-500",
                hunger > 50 ? "bg-sage" : hunger > 20 ? "bg-amber" : "bg-clay"
              )}
            />
          </div>
          <span className="text-[10px] font-black text-app-text-light uppercase">Hunger</span>
        </div>
        )}

        {/* Floating Particles */}
        {showBackground && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * 300, 
                y: Math.random() * 300, 
                scale: Math.random() * 0.5 + 0.5,
                opacity: 0 
              }}
              animate={{ 
                y: [null, Math.random() * -50 - 20],
                opacity: [0, 0.4, 0],
                rotate: [0, 180]
              }}
              transition={{ 
                duration: Math.random() * 3 + 2, 
                repeat: Infinity, 
                delay: Math.random() * 5 
              }}
              className="absolute"
            >
              <ItemIcon id={['sparkle', 'flower_small', 'cloud', 'star_small'][i % 4]} size={24} />
            </motion.div>
          ))}
        </div>
        )}

        {/* Room Decor with Z-index depth */}
        <div className="absolute inset-0 pointer-events-none" />

        {/* Name Tag */}
        {slothName && showBackground && (
          <div className="absolute bottom-4 px-3 py-1 bg-white/80 backdrop-blur-sm rounded-full border border-sage-light/50 z-50 shadow-sm">
            <p className="text-[10px] font-black text-sage-dark uppercase tracking-widest">{slothName}</p>
          </div>
        )}

        {/* The Kitty */}
        <motion.div 
          animate={
            mood === 'excited' ? { 
              y: [0, -25, 0, -18, 0],
              rotate: [0, -8, 8, -8, 0],
              scale: [1, 1.05, 1]
            } : 
            mood === 'sleepy' ? { 
              scale: [1, 1.04, 1],
              y: [0, -4, 0],
              rotate: [0, 1, -1, 0]
            } :
            mood === 'focused' ? {
              y: [0, -3, 0],
              scale: [1, 0.98, 1]
            } :
            { 
              y: [0, -10, 0],
              rotate: [0, 2, -2, 0]
            }
          }
          transition={{ 
            repeat: Infinity, 
            duration: mood === 'sleepy' ? 5 : mood === 'excited' ? 0.7 : 2.5, 
            ease: "easeInOut" 
          }}
          className="relative z-50 drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)]"
        >
          {/* Speech Bubble - Repositioned to the side */}
          {showSpeechBubble && (
            <motion.div 
              initial={{ opacity: 0, x: 20, scale: 0.5 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              key={mood}
              className={cn(
                "absolute bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-xl border border-sage-light/50 z-50 flex items-center gap-2 min-w-[140px] justify-center",
                "left-[70%] -top-12"
              )}
            >
            <span className="text-base">
              {mood === 'focused' ? <ItemIcon id="target" size={24} /> : 
               mood === 'sleepy' ? <ItemIcon id="zzz" size={24} /> : 
               mood === 'excited' ? <ItemIcon id="fire" size={24} /> : 
               mood === 'sad' ? <ItemIcon id="pleading" size={24} /> : 
               mood === 'hungry' ? <ItemIcon id="bento" size={24} /> : 
               mood === 'crying' ? <ItemIcon id="crying" size={24} /> :
               mood === 'dizzy' ? <ItemIcon id="dizzy" size={24} /> :
               <ItemIcon id="star" size={24} />}
            </span>
              <p className="text-app-text font-black text-[10px] leading-tight text-center max-w-[120px]">
                {mood === 'focused' ? "Slow and steady..." : 
                 mood === 'sleepy' ? "Zzz... taking it slow..." : 
                 mood === 'excited' ? "WOW! GREAT JOB!" :
                 mood === 'sad' ? "Study with me?" :
                 mood === 'hungry' ? "Hungry... snack time?" :
                 mood === 'crying' ? "So hungry... please feed me!" :
                 mood === 'dizzy' ? "Too much focus... dizzy..." :
                 "Let's focus... slowly!"}
              </p>
              {/* Speech Bubble Tail - Pointing to sloth */}
              <div className="absolute -bottom-1.5 left-4 w-4 h-4 bg-white rotate-45 border-r border-b border-sage-light/50" />
            </motion.div>
          )}

          <SlothSVG mood={mood} equippedAccessories={accessories} color={color || '#d2b48c'} size={size} isStudying={isStudying} />
          
          {/* Shadow below kitty */}
          {showBackground && (
            <motion.div 
              animate={{ 
                scale: mood === 'excited' ? [0.8, 0.5, 0.8] : [0.9, 1, 0.9],
                opacity: mood === 'excited' ? [0.2, 0.1, 0.2] : [0.2, 0.3, 0.2]
              }}
              transition={{ repeat: Infinity, duration: mood === 'excited' ? 0.7 : 2.5 }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-black/20 blur-xl rounded-full -z-10" 
            />
          )}
        </motion.div>

        {/* Feed Button Overlay */}
        {showBackground && showFeedButton && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onFeed}
            className="absolute bottom-6 right-6 w-12 h-12 bg-white rounded-2xl shadow-lg border border-sage-light flex items-center justify-center text-2xl z-40"
          >
            <ItemIcon id="bento" size={32} />
          </motion.button>
        )}
      </motion.div>
    </div>
  );
};
