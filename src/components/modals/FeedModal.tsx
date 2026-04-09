import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Utensils, Zap } from 'lucide-react';
import { UserState } from '../../types';
import { SHOP_ITEMS } from '../../constants';
import { cn } from '../../lib/utils';
import { ItemIcon } from '../ItemIcon';

interface FeedModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: UserState;
  feedSloth: (id: string) => void;
  setView: (v: any) => void;
  setShopTab: (t: any) => void;
}

export const FeedModal = ({
  isOpen,
  onClose,
  state,
  feedSloth,
  setView,
  setShopTab
}: FeedModalProps) => {
  const inventoryItems = useMemo(() => {
    return SHOP_ITEMS.filter(item => 
      item.cat === 'food' && (state.foodInventory?.[item.id] || 0) > 0
    );
  }, [state.foodInventory]);

  const otherFoodItems = useMemo(() => {
    return SHOP_ITEMS.filter(item => 
      item.cat === 'food' && !(state.foodInventory?.[item.id] || 0)
    );
  }, [state.foodInventory]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md" 
          />
          <motion.div 
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative bg-white w-full max-w-md rounded-t-[2.5rem] sm:rounded-[3rem] shadow-2xl overflow-hidden border-t sm:border border-sage-light isolate"
          >
            {/* Header */}
            <div className="p-6 border-b border-sage-light/50 flex items-center justify-between bg-gradient-to-r from-white to-sage-light/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-sage-light/30 rounded-2xl flex items-center justify-center text-sage-dark">
                  <Utensils size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-display text-app-text leading-none">Feed {state.slothName}</h3>
                  <p className="text-[10px] font-black text-app-text-light uppercase tracking-widest mt-1">Keep your buddy happy!</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 bg-app-bg rounded-full flex items-center justify-center text-app-text-light hover:bg-sage-light transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              {/* Hunger Status */}
              <div className="bg-app-bg/50 p-4 rounded-3xl border border-sage-light/30 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black text-app-text-light uppercase">Current Hunger</span>
                  <span className={cn(
                    "text-xs font-black px-2 py-0.5 rounded-full",
                    state.hunger > 50 ? "bg-sage-light text-sage-dark" : state.hunger > 20 ? "bg-amber-light text-amber" : "bg-clay-light text-clay"
                  )}>
                    {state.hunger}%
                  </span>
                </div>
                <div className="h-3 bg-white rounded-full overflow-hidden border border-sage-light/20 p-0.5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${state.hunger}%` }}
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      state.hunger > 50 ? "bg-sage" : state.hunger > 20 ? "bg-amber" : "bg-clay"
                    )}
                  />
                </div>
              </div>

              {/* Inventory Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-black text-app-text uppercase tracking-wider">Your Inventory</h4>
                  <span className="text-[10px] font-bold text-app-text-light bg-sage-light/30 px-2 py-0.5 rounded-md">
                    {inventoryItems.length} Items
                  </span>
                </div>

                {inventoryItems.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
                    {inventoryItems.map(item => {
                      const count = state.foodInventory?.[item.id] || 0;
                      return (
                        <motion.button
                          key={item.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            feedSloth(item.id);
                            // Keep open if they have more? Or close? User usually wants to feed once.
                            // Let's keep it open but show animation
                          }}
                          className="bg-white p-4 rounded-3xl border-2 border-sage-light/40 hover:border-sage transition-all flex flex-col items-center text-center group relative overflow-hidden"
                        >
                          <div className="absolute top-2 right-2 bg-sage-dark text-white text-[10px] px-1.5 py-0.5 rounded-lg font-black shadow-sm">
                            x{count}
                          </div>
                          <div className="mb-2 group-hover:scale-110 transition-transform">
                            <ItemIcon id={item.id} size={50} />
                          </div>
                          <p className="font-bold text-xs text-app-text mb-1">{item.label}</p>
                          <div className="flex items-center gap-1 text-sage font-black text-[9px] uppercase">
                            <Zap size={10} /> +{item.hungerValue}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-app-bg/30 border-2 border-dashed border-sage-light/50 rounded-[2rem] p-8 text-center">
                    <div className="text-4xl mb-3 opacity-30">🥣</div>
                    <p className="text-sm font-bold text-app-text-light mb-4">Your bowl is empty!</p>
                    <button 
                      onClick={() => {
                        onClose();
                        setView('shop');
                        setShopTab('food');
                      }}
                      className="inline-flex items-center gap-2 px-6 py-2.5 bg-sage-dark text-white rounded-xl font-bold text-xs shadow-lg shadow-sage/20 hover:scale-105 transition-all"
                    >
                      <ShoppingBag size={14} /> Go to Shop
                    </button>
                  </div>
                )}
              </div>

              {/* Quick Shop Suggestion (if inventory is low) */}
              <div className="mt-6 pt-6 border-t border-sage-light/30 flex flex-col gap-3">
                {inventoryItems.length > 0 && (
                  <button 
                    onClick={onClose}
                    className="w-full py-4 bg-sage-dark text-white rounded-2xl font-bold text-sm shadow-lg shadow-sage/20 hover:scale-[1.02] transition-all"
                  >
                    Done Feeding
                  </button>
                )}
                
                <button 
                  onClick={() => {
                    onClose();
                    setView('shop');
                    setShopTab('food');
                  }}
                  className={cn(
                    "w-full py-4 rounded-2xl font-bold text-xs transition-all flex items-center justify-center gap-2 border border-sage-light/50",
                    inventoryItems.length === 0 ? "hidden" : "bg-sage-light/30 text-sage-dark hover:bg-sage-light"
                  )}
                >
                  <ShoppingBag size={16} /> Visit the Food Shop
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
