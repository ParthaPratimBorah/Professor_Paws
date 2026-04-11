import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Coins, Smile, Home, Utensils, Plus } from 'lucide-react';
import { UserState, ShopItem, SlothMood } from '../../types';
import { SHOP_ITEMS } from '../../constants';
import { cn } from '../../lib/utils';
import { SlothCharacter } from '../SlothCharacter';
import { ItemIcon } from '../ItemIcon';

interface ShopViewProps {
  state: UserState;
  mood: SlothMood;
  shopTab: 'sloth' | 'background' | 'food';
  setShopTab: (t: 'sloth' | 'background' | 'food') => void;
  buyItem: (item: ShopItem) => void;
  toggleEquip: (id: string) => void;
}

export const ShopView = ({
  state,
  mood,
  shopTab,
  setShopTab,
  buyItem,
  toggleEquip
}: ShopViewProps) => {
  return (
    <motion.div 
      key="shop"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl">Sloth Shop</h2>
        </div>
        <div className="bg-clay-light px-3 py-1.5 rounded-full text-clay font-black text-sm shadow-sm flex items-center gap-1.5">
          <Coins size={14} /> {state.coins}
        </div>
      </div>
      <p className="text-app-text-light text-sm font-bold mb-6">Customize your sloth & room!</p>

      <div className="flex bg-sage-light p-1.5 rounded-2xl w-full mb-4">
        <button 
          onClick={() => setShopTab('sloth')}
          className={cn("flex-1 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2", shopTab === 'sloth' ? "bg-white text-sage-dark shadow-sm" : "text-app-text-light")}
        >
          <Smile size={16} /> Sloth Items
        </button>
        <button 
          onClick={() => setShopTab('background')}
          className={cn("flex-1 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2", shopTab === 'background' ? "bg-white text-sage-dark shadow-sm" : "text-app-text-light")}
        >
          <Home size={16} /> Backgrounds
        </button>
        <button 
          onClick={() => setShopTab('food')}
          className={cn("flex-1 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2", shopTab === 'food' ? "bg-white text-sage-dark shadow-sm" : "text-app-text-light")}
        >
          <Utensils size={16} /> Food
        </button>
      </div>

      <div className="bg-gradient-to-br from-sage-light to-amber-light p-4 rounded-3xl flex items-center gap-4 shadow-sm">
        <div className="w-20 h-20 flex-shrink-0 flex items-center justify-center bg-white/40 rounded-2xl">
          <SlothCharacter 
            mood={mood} 
            equippedItems={state.equippedItemIds} 
            hunger={state.hunger}
            onFeed={() => {}}
            color={state.avatarColor}
            size={80}
            showBackground={false}
            showSpeechBubble={false}
          />
        </div>
        <div className="flex-1">
          <p className="font-bold text-sm mb-2">Currently wearing:</p>
          <div className="flex flex-wrap gap-1.5">
            {state.equippedItemIds.length === 0 ? (
              <p className="text-app-text-light text-xs italic">Nothing equipped yet!</p>
            ) : (
              state.equippedItemIds.map(id => {
                const item = SHOP_ITEMS.find(i => i.id === id);
                return item?.cat === 'sloth' ? (
                  <span key={id} className="bg-white px-2.5 py-1 rounded-lg text-[10px] font-black text-sage-dark shadow-sm">
                    {item.label}
                  </span>
                ) : null;
              })
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {SHOP_ITEMS.filter(i => i.cat === shopTab).map(item => {
          const owned = state.unlockedItemIds.includes(item.id);
          const equipped = state.equippedItemIds.includes(item.id);
          const canAfford = state.coins >= item.price;
          const inInventory = state.foodInventory?.[item.id] || 0;

          return (
            <div 
              key={item.id}
              className={cn(
                "bg-white p-4 rounded-3xl shadow-sm border-2 transition-all text-center relative",
                equipped ? "border-sage-dark" : (owned || (item.cat === 'food' && inInventory > 0)) ? "border-sage" : "border-transparent"
              )}
            >
              {(owned || (item.cat === 'food' && inInventory > 0)) && (
                <div className="absolute top-2 right-2 bg-sage text-white text-[10px] px-1.5 py-0.5 rounded-md font-black">
                  {item.cat === 'food' ? `x${inInventory}` : '✓'}
                </div>
              )}
              <div className="flex justify-center mb-3">
                <ItemIcon id={item.id} size={80} />
              </div>
              <p className="font-bold text-sm mb-1">{item.label}</p>
              <p className="text-clay font-black text-sm mb-3 flex items-center justify-center gap-1">
                <Coins size={12} /> {item.price}
              </p>
              
              {item.cat === 'food' ? (
                <button 
                  onClick={() => buyItem(item)}
                  disabled={!canAfford}
                  className={cn(
                    "w-full py-2 rounded-xl text-xs font-bold text-white transition-all flex items-center justify-center gap-1",
                    canAfford ? "bg-gradient-to-br from-sage-dark to-sage" : "bg-gray-200 cursor-not-allowed"
                  )}
                >
                  <Coins size={12} /> {inInventory > 0 ? 'Buy More' : 'Buy'}
                </button>
              ) : !owned ? (
                <button 
                  onClick={() => buyItem(item)}
                  disabled={!canAfford}
                  className={cn(
                    "w-full py-2 rounded-xl text-xs font-bold text-white transition-all flex items-center justify-center gap-1",
                    canAfford ? "bg-gradient-to-br from-sage-dark to-sage" : "bg-gray-200 cursor-not-allowed"
                  )}
                >
                  <Coins size={12} /> Buy
                </button>
              ) : (item.cat === 'sloth' || item.cat === 'background') ? (
                <button 
                  onClick={() => toggleEquip(item.id)}
                  className={cn(
                    "w-full py-2 rounded-xl text-xs font-bold text-white transition-all",
                    equipped ? "bg-gradient-to-br from-clay to-clay-light" : "bg-gradient-to-br from-sage to-sage-light"
                  )}
                >
                  {equipped ? 'Unequip' : 'Equip'}
                </button>
              ) : (
                <div className="w-full py-2 bg-sage/10 text-sage rounded-xl text-xs font-bold">Placed ✓</div>
              )}
              {item.cat === 'food' && (
                <div className="mt-2 flex items-center justify-center gap-1 text-sage font-black text-[10px] uppercase">
                  <Plus size={10} /> {item.hungerValue} Hunger
                </div>
              )}
              {item.cat === 'food' && state.foodInventory[item.id] > 0 && (
                <div className="absolute -top-2 -right-2 bg-sage-dark text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black shadow-md">
                  {state.foodInventory[item.id]}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};
