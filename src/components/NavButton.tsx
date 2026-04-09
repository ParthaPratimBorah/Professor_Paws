import React from 'react';
import { cn } from '../lib/utils';

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

export const NavButton = ({ active, onClick, icon, label }: NavButtonProps) => {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all relative",
        active ? "text-sage-dark" : "text-app-text-light"
      )}
    >
      <span className={cn("transition-all", active ? "scale-110" : "grayscale-[0.3]")}>{icon}</span>
      <span className={cn("text-[10px] font-black uppercase tracking-tighter", active ? "font-extrabold" : "font-bold")}>{label}</span>
      {active && <div className="w-1.5 h-1.5 bg-sage-dark rounded-full mt-0.5" />}
    </button>
  );
};
