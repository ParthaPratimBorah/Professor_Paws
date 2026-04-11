import React from 'react';
import { motion } from 'motion/react';
import { Target, Trophy, Clock, Flame, BookOpen, Settings, Plus, Minus, Check } from 'lucide-react';
import { SlothCharacter } from '../SlothCharacter';
import { UserState, SlothMood } from '../../types';
import { formatMinutes, cn } from '../../lib/utils';

interface HomeViewProps {
  state: UserState;
  mood: SlothMood;
  isActive: boolean;
  timerType: 'focus' | 'break';
  isEditingGoal: boolean;
  tempGoalHours: number;
  tempGoalMinutes: number;
  setTempGoalHours: (h: number) => void;
  setTempGoalMinutes: (m: number) => void;
  setIsEditingGoal: (b: boolean) => void;
  saveDailyGoal: () => void;
  updateDailyGoal: (n: number) => void;
  setShowFeedModal: (b: boolean) => void;
  setView: (v: any) => void;
}

export const HomeView = ({
  state,
  mood,
  isActive,
  timerType,
  isEditingGoal,
  tempGoalHours,
  tempGoalMinutes,
  setTempGoalHours,
  setTempGoalMinutes,
  setIsEditingGoal,
  saveDailyGoal,
  updateDailyGoal,
  setShowFeedModal,
  setView
}: HomeViewProps) => {
  const progress = (state.todayMinutes / state.dailyGoalMinutes) * 100;

  return (
    <motion.div 
      key="home"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-8 lg:items-start"
    >
      <div className="flex flex-col items-center lg:items-start space-y-6">
        <SlothCharacter 
          mood={mood} 
          equippedItems={state.equippedItemIds} 
          hunger={state.hunger}
          onFeed={() => setShowFeedModal(true)}
          slothName={state.slothName}
          color={state.avatarColor}
          isStudying={isActive && timerType === 'focus'}
          className="mb-4 max-w-[340px] w-full"
        />

        <button 
          onClick={() => setView('timer')}
          className="w-full py-5 bg-gradient-to-br from-sage-dark to-sage text-white rounded-[2rem] font-display text-xl shadow-xl shadow-sage-dark/20 flex items-center justify-center gap-3 group transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          Start Focus Session
        </button>
      </div>

      {/* Daily Goal Card */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-sage-light relative overflow-hidden group h-full">
        {/* Background decorative element */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-sage-light/10 rounded-full blur-3xl group-hover:bg-sage-light/20 transition-colors" />
        
        <div className="flex justify-between items-center mb-6 relative z-10">
          <div className="flex items-center gap-3">
            <div>
              <h3 className="text-lg font-display text-app-text leading-tight">Daily Goal</h3>
              <p className="text-[10px] font-black text-app-text-light uppercase tracking-widest">Keep the streak alive!</p>
            </div>
          </div>
          <button 
            onClick={() => setIsEditingGoal(!isEditingGoal)}
            className={cn(
              "p-2 rounded-xl transition-all active:scale-90",
              isEditingGoal ? "bg-sage-dark text-white shadow-md shadow-sage/20" : "hover:bg-sage-light text-sage-dark"
            )}
          >
            <Settings size={20} />
          </button>
        </div>

        {isEditingGoal ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-500 relative z-10">
            <div className="flex items-center justify-center gap-6 bg-app-bg/50 p-6 rounded-3xl border border-sage-light/30">
              <div className="flex flex-col items-center gap-2">
                <p className="text-[10px] font-black text-app-text-light uppercase">Hours</p>
                <div className="flex flex-col items-center gap-1">
                  <button 
                    onClick={() => setTempGoalHours(Math.min(12, tempGoalHours + 1))}
                    className="p-1.5 bg-white rounded-lg shadow-sm text-sage-dark hover:bg-sage-light transition-colors"
                  >
                    <Plus size={14}/>
                  </button>
                  <span className="w-12 text-2xl font-display text-center py-1">{tempGoalHours}</span>
                  <button 
                    onClick={() => setTempGoalHours(Math.max(0, tempGoalHours - 1))}
                    className="p-1.5 bg-white rounded-lg shadow-sm text-sage-dark hover:bg-sage-light transition-colors"
                  >
                    <Minus size={14}/>
                  </button>
                </div>
              </div>
              
              <div className="text-3xl font-display text-sage-light/60 mt-6">:</div>
              
              <div className="flex flex-col items-center gap-2">
                <p className="text-[10px] font-black text-app-text-light uppercase">Minutes</p>
                <div className="flex flex-col items-center gap-1">
                  <button 
                    onClick={() => setTempGoalMinutes(Math.min(45, tempGoalMinutes + 15))}
                    className="p-1.5 bg-white rounded-lg shadow-sm text-sage-dark hover:bg-sage-light transition-colors"
                  >
                    <Plus size={14}/>
                  </button>
                  <span className="w-12 text-2xl font-display text-center py-1">{tempGoalMinutes}</span>
                  <button 
                    onClick={() => setTempGoalMinutes(Math.max(0, tempGoalMinutes - 15))}
                    className="p-1.5 bg-white rounded-lg shadow-sm text-sage-dark hover:bg-sage-light transition-colors"
                  >
                    <Minus size={14}/>
                  </button>
                </div>
              </div>
            </div>
            <button 
              onClick={saveDailyGoal}
              className="w-full py-4 bg-sage text-white rounded-2xl font-bold text-sm shadow-lg shadow-sage/20 flex items-center justify-center gap-2 hover:brightness-105 transition-all"
            >
              <Check size={18} /> Update Goal
            </button>
          </div>
        ) : (
          <div className="relative z-10">
            <div className="flex items-end justify-between mb-2">
              <div>
                <p className="text-[10px] font-black text-app-text-light uppercase mb-1">Today's Focus</p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-display text-sage-dark">{formatMinutes(state.todayMinutes)}</span>
                  <span className="text-sm font-bold text-app-text-light">/ {formatMinutes(state.dailyGoalMinutes)}</span>
                </div>
              </div>
              <div className="text-right">
                <div className={cn(
                  "px-3 py-1 rounded-full text-xs font-black shadow-sm inline-block",
                  progress >= 100 ? "bg-sage text-white" : "bg-sage-light/30 text-sage-dark"
                )}>
                  {progress >= 100 ? 'Goal Met! ✨' : `${Math.round(progress)}%`}
                </div>
              </div>
            </div>

            <div className="relative h-5 bg-sage-light/20 rounded-full overflow-hidden mb-8 border border-sage-light/30 p-1">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, progress)}%` }}
                className={cn(
                  "h-full rounded-full relative transition-colors duration-500",
                  progress >= 100 ? "bg-sage" : "bg-gradient-to-r from-sage-dark to-sage"
                )}
              >
                {progress > 5 && (
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:20px_20px] animate-[shimmer_2s_linear_infinite]" />
                )}
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-white to-app-bg p-4 rounded-3xl border border-sage-light/40 shadow-sm flex items-center gap-3">
                <div className="w-10 h-10 bg-clay-light/20 rounded-xl flex items-center justify-center text-clay">
                  <Flame size={20} />
                </div>
                <div>
                  <p className="text-[9px] font-black text-app-text-light uppercase">Streak</p>
                  <p className="text-lg font-display text-app-text">{state.streak} Days</p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-white to-app-bg p-4 rounded-3xl border border-sage-light/40 shadow-sm flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-light/20 rounded-xl flex items-center justify-center text-amber">
                  <BookOpen size={20} />
                </div>
                <div>
                  <p className="text-[9px] font-black text-app-text-light uppercase">Sessions</p>
                  <p className="text-lg font-display text-app-text">{state.totalSessions}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};
