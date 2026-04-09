import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Coins } from 'lucide-react';
import { UserState } from '../../types';
import { SlothSVG } from '../SlothSVG';

interface CompleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: UserState;
  earnedCoins: number;
}

export const CompleteModal = ({
  isOpen,
  onClose,
  state,
  earnedCoins
}: CompleteModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-app-text/45 backdrop-blur-sm z-[200] flex items-center justify-center p-6"
        >
          <motion.div 
            initial={{ scale: 0.8, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 20 }}
            className="bg-white rounded-[28px] p-8 text-center max-w-[300px] w-full shadow-2xl"
          >
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-sage-light/30 rounded-full flex items-center justify-center text-sage-dark">
                <Sparkles size={48} />
              </div>
            </div>
            <h2 className="text-2xl mb-2">Session Complete!</h2>
            <p className="text-app-text-light text-sm font-bold mb-6">Amazing work! {state.slothName} is so proud! 🦥</p>
            
            <div className="mb-6">
              <SlothSVG mood="excited" equippedAccessories={state.equippedItemIds} size={100} />
            </div>

            <div className="bg-amber-light/30 rounded-2xl p-3 flex items-center justify-center gap-2 mb-6">
              <Coins className="text-amber" size={24} />
              <span className="text-xl font-display text-amber">+{earnedCoins} coins earned!</span>
            </div>

            <button 
              onClick={onClose}
              className="w-full py-4 bg-gradient-to-br from-sage-dark to-sage text-white rounded-2xl font-display text-lg shadow-lg"
            >
              Awesome! 🦥
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
