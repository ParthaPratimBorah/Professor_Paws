import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Play, Pause, Coffee, Target, Clock } from 'lucide-react';
import { SlothCharacter } from '../SlothCharacter';
import { UserState, SlothMood } from '../../types';
import { cn, formatTime } from '../../lib/utils';

interface TimerViewProps {
  state: UserState;
  mood: SlothMood;
  isActive: boolean;
  timeLeft: number;
  timerType: 'focus' | 'break';
  focusDuration: number;
  breakDuration: number;
  selectedSubjectId: string;
  setTimerType: (t: 'focus' | 'break') => void;
  setIsActive: (b: boolean) => void;
  setTimeLeft: (n: number) => void;
  setFocusDuration: (n: number) => void;
  setBreakDuration: (n: number) => void;
  setSelectedSubjectId: (s: string) => void;
  setIsManagingSubjects: (b: boolean) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  setShowFeedModal: (b: boolean) => void;
}

const FloatingParticles = React.memo(() => {
  const particles = React.useMemo(() => Array.from({ length: 40 }).map(() => ({
    x: Math.random() * 100,
    delay: Math.random() * 10,
    duration: Math.random() * 10 + 10,
    scale: Math.random() * 0.5 + 0.5,
    drift: (Math.random() - 0.5) * 15
  })), []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          initial={{ 
            left: `${p.x}%`, 
            top: "110%",
            opacity: 0,
            scale: p.scale
          }}
          animate={{ 
            top: "-10%",
            opacity: [0, 0.3, 0.3, 0],
            left: [`${p.x}%`, `${p.x + p.drift}%`]
          }}
          transition={{ 
            duration: p.duration, 
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
          className="absolute w-2 h-2 bg-sage rounded-full blur-[1px]"
        />
      ))}
    </div>
  );
});

export const TimerView = ({
  state,
  mood,
  isActive,
  timeLeft,
  timerType,
  focusDuration,
  breakDuration,
  selectedSubjectId,
  setTimerType,
  setIsActive,
  setTimeLeft,
  setFocusDuration,
  setBreakDuration,
  setSelectedSubjectId,
  setIsManagingSubjects,
  startTimer,
  pauseTimer,
  resetTimer,
  setShowFeedModal
}: TimerViewProps) => {
  const [customHours, setCustomHours] = useState(Math.floor(focusDuration / 60));
  const [customMins, setCustomMins] = useState(focusDuration % 60);

  useEffect(() => {
    setCustomHours(Math.floor(focusDuration / 60));
    setCustomMins(focusDuration % 60);
  }, [focusDuration]);

  const totalDuration = timerType === 'focus' ? focusDuration * 60 : breakDuration * 60;
  const progress = ((totalDuration - timeLeft) / totalDuration) * 100;

  const handleCustomDurationChange = (h: number, m: number) => {
    const total = h * 60 + m;
    if (total > 0) {
      setFocusDuration(total);
      setTimeLeft(total * 60);
    }
  };

  return (
    <div className="relative w-full">
      <AnimatePresence>
        {isActive && timerType === 'focus' && <FloatingParticles />}
      </AnimatePresence>

      <motion.div 
        key="timer"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center w-full relative z-10"
      >
        <div className="flex flex-col items-center space-y-6">
          {/* Mode Switcher - Now at the top */}
          {!isActive && (
            <div className="flex bg-sage-light/30 p-1 rounded-2xl w-full max-w-[220px] border border-sage-light/50 backdrop-blur-sm">
              <button 
                onClick={() => { setTimerType('focus'); setIsActive(false); }}
                className={cn(
                  "flex-1 py-2 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2", 
                  timerType === 'focus' 
                    ? "bg-white text-sage-dark shadow-md shadow-sage/10" 
                    : "text-app-text-light hover:text-sage-dark"
                )}
              >
                Focus
              </button>
              <button 
                onClick={() => { setTimerType('break'); setIsActive(false); }}
                className={cn(
                  "flex-1 py-2 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2", 
                  timerType === 'break' 
                    ? "bg-white text-amber shadow-md shadow-amber/10" 
                    : "text-app-text-light hover:text-amber"
                )}
              >
                Break
              </button>
            </div>
          )}

          {/* Pomodoro Timer - No circle */}
          <div className="relative flex flex-col items-center justify-center py-4">
            <div className="text-center mb-2">
              <p className={cn(
                "text-[10px] font-black uppercase tracking-[0.2em] mb-1",
                timerType === 'focus' ? "text-sage-dark/60" : "text-amber/60"
              )}>
                {timerType === 'focus' ? 'Deep Work' : 'Rest Time'}
              </p>
            </div>
            
            <motion.div 
              key={timeLeft}
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              className={cn(
                "text-7xl md:text-8xl font-display tracking-tight tabular-nums drop-shadow-sm",
                timerType === 'focus' ? "text-sage-dark" : "text-amber"
              )}
            >
              {formatTime(timeLeft)}
            </motion.div>
            
            <div className="flex items-center gap-4 mt-6">
              <button 
                onClick={resetTimer}
                className="p-3 rounded-full bg-white border border-sage-light/50 text-sage-dark hover:bg-sage-light/20 transition-all active:scale-90 shadow-sm"
                title="Reset Timer"
              >
                <RotateCcw size={20} />
              </button>
              
              <button 
                onClick={isActive ? pauseTimer : startTimer}
                className={cn(
                  "w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-white shadow-xl transition-all active:scale-95 hover:brightness-110",
                  isActive 
                    ? (timerType === 'focus' ? "bg-clay shadow-clay/20" : "bg-clay shadow-clay/20") 
                    : (timerType === 'focus' ? "bg-sage-dark shadow-sage/20" : "bg-amber shadow-amber/20")
                )}
              >
                {isActive ? <Pause size={28} fill="currentColor" /> : <Play size={28} className="ml-1" fill="currentColor" />}
              </button>
            </div>
          </div>

          {/* Sloth Character */}
          <div className="relative w-full flex justify-center">
            <SlothCharacter 
              mood={mood} 
              equippedItems={state.equippedItemIds} 
              hunger={state.hunger}
              onFeed={() => setShowFeedModal(true)}
              slothName={state.slothName}
              color={state.avatarColor}
              isStudying={isActive && timerType === 'focus'}
              className="max-w-[200px] md:max-w-[240px]"
              showBackground={false}
              showFeedButton={false}
            />
            
            {/* Subtle status indicator */}
            {isActive && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -bottom-2 bg-white/80 backdrop-blur-sm px-4 py-1 rounded-full border border-sage-light/30 shadow-sm"
              >
                <p className="text-[10px] font-bold text-sage-dark flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-sage-dark"></span>
                  </span>
                  {timerType === 'focus' ? 'Studying with Sloth...' : 'Resting with Sloth...'}
                </p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Compact Settings */}
        {!isActive && (
          <div className="w-full space-y-4 pt-2 lg:pt-0">
            {timerType === 'focus' ? (
              <div className="bg-white/60 backdrop-blur-sm p-4 rounded-2xl border border-sage-light/50 shadow-sm">
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-[10px] font-black text-app-text-light uppercase tracking-wider">Custom Focus Time</p>
                    <div className="flex items-center gap-1 text-sage-dark">
                      <Clock size={12} />
                      <span className="text-[10px] font-bold">Adjust below</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center gap-4 bg-sage-light/20 p-4 rounded-2xl border border-sage-light/40 mb-4">
                    <div className="flex flex-col items-center gap-1">
                      <input 
                        type="number" 
                        min="0" 
                        max="23"
                        value={customHours}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 0;
                          setCustomHours(val);
                          handleCustomDurationChange(val, customMins);
                        }}
                        className="w-16 h-12 bg-white rounded-xl text-xl font-display text-sage-dark focus:outline-none focus:ring-2 focus:ring-sage shadow-sm text-center border border-sage-light/30"
                      />
                      <span className="text-[9px] font-black text-app-text-light uppercase">Hours</span>
                    </div>
                    <span className="text-2xl font-display text-sage-light/60 mb-4">:</span>
                    <div className="flex flex-col items-center gap-1">
                      <input 
                        type="number" 
                        min="0" 
                        max="59"
                        value={customMins}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 0;
                          setCustomMins(val);
                          handleCustomDurationChange(customHours, val);
                        }}
                        className="w-16 h-12 bg-white rounded-xl text-xl font-display text-sage-dark focus:outline-none focus:ring-2 focus:ring-sage shadow-sm text-center border border-sage-light/30"
                      />
                      <span className="text-[9px] font-black text-app-text-light uppercase">Minutes</span>
                    </div>
                  </div>

                  <p className="text-[10px] font-black text-app-text-light uppercase tracking-wider mb-2">Quick Presets</p>
                  <div className="flex flex-wrap gap-2">
                    {[30, 45, 60, 90, 120].map(d => (
                      <button 
                        key={d}
                        onClick={() => { 
                          setFocusDuration(d); 
                          setTimeLeft(d*60); 
                          setCustomHours(Math.floor(d/60));
                          setCustomMins(d%60);
                        }}
                        className={cn(
                          "flex-1 min-w-[50px] py-2 rounded-xl text-xs font-bold transition-all border", 
                          focusDuration === d 
                            ? "bg-sage-dark text-white border-sage-dark shadow-md shadow-sage/20" 
                            : "bg-white text-sage-dark border-sage-light/50 hover:border-sage"
                        )}
                      >
                        {d}m
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-[10px] font-black text-app-text-light uppercase tracking-wider">Subject</p>
                    <button 
                      onClick={() => setIsManagingSubjects(true)} 
                      className="text-[10px] font-bold text-sage-dark hover:underline"
                    >
                      Edit List
                    </button>
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                    {state.subjects.map(subject => (
                      <button 
                        key={subject.id}
                        onClick={() => setSelectedSubjectId(subject.id)}
                        className={cn(
                          "px-3 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-2 whitespace-nowrap",
                          selectedSubjectId === subject.id 
                            ? "border-sage-dark bg-sage-light/20 text-sage-dark shadow-sm" 
                            : "border-sage-light/30 bg-white/50 text-app-text-light hover:border-sage-light"
                        )}
                      >
                        <div className="w-2 h-2 rounded-full shadow-inner" style={{ backgroundColor: subject.color }} />
                        {subject.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/60 backdrop-blur-sm p-4 rounded-2xl border border-amber/20 shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-[10px] font-black text-app-text-light uppercase tracking-wider">Break Duration</p>
                  <span className="text-[10px] font-bold text-amber bg-amber/10 px-2 py-0.5 rounded-full">{breakDuration} min</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[5, 10, 15, 20, 30].map(d => (
                    <button 
                      key={d}
                      onClick={() => { setBreakDuration(d); setTimeLeft(d*60); }}
                      className={cn(
                        "flex-1 min-w-[50px] py-2 rounded-xl text-xs font-bold transition-all border", 
                        breakDuration === d 
                          ? "bg-amber text-white border-amber shadow-md shadow-amber/20" 
                          : "bg-white text-amber border-amber/20 hover:border-amber/50"
                      )}
                    >
                      {d}m
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
};
