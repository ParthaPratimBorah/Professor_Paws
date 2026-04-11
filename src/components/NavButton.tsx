import React from 'react';
import { cn } from '../lib/utils';

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

export const NavButton = ({ active, onClick, icon, label, vertical = true }: NavButtonProps & { vertical?: boolean }) => {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all relative w-full",
        vertical ? "flex-col gap-0.5 px-3 py-1.5" : "flex-row",
        active ? "text-sage-dark bg-sage-light/20" : "text-app-text-light hover:bg-sage-light/10"
      )}
    >
      <span className={cn("transition-all", active ? "scale-110" : "grayscale-[0.3]")}>{icon}</span>
      <span className={cn("text-[10px] font-black uppercase tracking-tighter", vertical ? "text-[10px]" : "text-xs", active ? "font-extrabold" : "font-bold")}>{label}</span>
      {active && vertical && <div className="w-1.5 h-1.5 bg-sage-dark rounded-full mt-0.5" />}
      {active && !vertical && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-sage-dark rounded-r-full" />}
    </button>
  );
};
