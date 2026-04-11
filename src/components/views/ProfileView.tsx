import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BarChart3, BookOpen, Flame, CheckCircle2, Coins, Settings, LogOut, User, PieChart } from 'lucide-react';
import { UserState } from '../../types';
import { cn } from '../../lib/utils';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { AV_COLORS } from '../../constants';

import { DB } from '../../services/authService';

interface ProfileViewProps {
  state: UserState;
  onLogout: () => void;
  updateState: (update: Partial<UserState>) => void;
  subjectStats: any[];
  weekData: any[];
}

export const ProfileView = ({ state, onLogout, updateState, subjectStats, weekData }: ProfileViewProps) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'settings'>('stats');
  const initials = (state.displayName || state.username || '').slice(0, 2).toUpperCase();

  const handleUpdate = async (update: Partial<UserState>) => {
    updateState(update);
    if (state.uid) {
      await DB.updateUserData(state.uid, update);
    }
  };

  return (
    <motion.div 
      key="profile"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-6 pb-24"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-display text-2xl text-sage-dark">My Profile</h2>
        <div className="flex bg-sage-light/30 p-1 rounded-2xl border border-sage-light/50">
          <button 
            onClick={() => setActiveTab('stats')}
            className={cn(
              "px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2",
              activeTab === 'stats' ? "bg-white text-sage-dark shadow-sm" : "text-app-text-light hover:text-sage-dark"
            )}
          >
            <PieChart size={14} /> Stats
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={cn(
              "px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2",
              activeTab === 'settings' ? "bg-white text-sage-dark shadow-sm" : "text-app-text-light hover:text-sage-dark"
            )}
          >
            <Settings size={14} /> Settings
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-[2.5rem] p-8 shadow-[0_2px_12px_rgba(130,150,130,0.1)] text-center border border-sage-light relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-sage-light/30 to-amber-light/30 -z-10" />
        <div 
          className="w-24 h-24 rounded-full flex items-center justify-center font-display text-3xl text-white mx-auto mb-4 shadow-xl border-4 border-white"
          style={{ backgroundColor: state.avatarColor || '#829682' }}
        >
          {initials}
        </div>
        <h3 className="font-display text-2xl text-sage-dark">{state.displayName || state.username}</h3>
        <p className="text-app-text-light text-sm font-semibold">@{state.username}</p>
        <p className="text-app-text-light text-[10px] mt-2 font-black uppercase tracking-widest opacity-60">
          Member since {new Date(state.createdAt || Date.now()).toLocaleDateString('en', { month: 'long', year: 'numeric' })}
        </p>
      </div>

      {activeTab === 'stats' ? (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: <BookOpen size={20} />, label: 'Total Focus', value: (state.totalMinutes/60).toFixed(1) + 'h', bg: 'bg-sage-light/40', color: 'text-sage-dark' },
              { icon: <Flame size={20} />, label: 'Day Streak', value: state.streak, bg: 'bg-clay-light/40', color: 'text-clay' },
              { icon: <CheckCircle2 size={20} />, label: 'Sessions', value: state.totalSessions, bg: 'bg-amber-light/40', color: 'text-amber' },
              { icon: <Coins size={20} />, label: 'Total Coins', value: state.totalCoinsEarned, bg: 'bg-sage-light/40', color: 'text-sage' }
            ].map((stat, i) => (
              <div key={i} className={cn("p-4 rounded-3xl border border-sage-light shadow-sm flex flex-col justify-between h-32", stat.bg)}>
                <div className={cn("w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-sm", stat.color)}>
                  {stat.icon}
                </div>
                <div>
                  <div className={cn("text-2xl font-display leading-none mb-1", stat.color)}>{stat.value}</div>
                  <div className="text-[10px] font-black text-app-text-light uppercase tracking-tighter">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-sage-light">
              <p className="font-black text-sm text-app-text mb-4">Weekly Activity</p>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weekData}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                    <YAxis hide />
                    <Tooltip />
                    {state.subjects.map(sub => (
                      <Bar key={sub.id} dataKey={sub.id} stackId="a" fill={sub.color} radius={[2, 2, 0, 0]} />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-sage-light">
              <p className="font-black text-sm text-app-text mb-4">Subject Breakdown</p>
              <div className="space-y-4">
                {subjectStats.map(stat => (
                  <div key={stat.id}>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span>{stat.name}</span>
                      <span>{stat.minutes}m</span>
                    </div>
                    <div className="w-full bg-app-bg h-2 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full" 
                        style={{ 
                          width: `${state.totalMinutes > 0 ? (stat.minutes / state.totalMinutes) * 100 : 0}%`,
                          backgroundColor: stat.color 
                        }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0">
          <div className="bg-white rounded-[2.5rem] p-6 shadow-[0_2px_12px_rgba(130,150,130,0.1)] border border-sage-light">
            <p className="font-bold text-sage-dark text-sm mb-4 ml-1">🦥 Sloth Name</p>
            <input 
              type="text" 
              value={state.slothName}
              onChange={(e) => handleUpdate({ slothName: e.target.value })}
              className="w-full p-3.5 rounded-2xl border-2 border-sage-light/30 bg-app-bg text-sm outline-none focus:border-sage-dark transition-colors font-bold"
              placeholder="Name your sloth..."
            />
          </div>

          <div className="bg-white rounded-[2.5rem] p-6 shadow-[0_2px_12px_rgba(130,150,130,0.1)] border border-sage-light">
            <p className="font-bold text-sage-dark text-sm mb-4 ml-1">📅 Daily Goal</p>
            <div className="flex flex-wrap gap-2">
              {[30, 45, 60, 90, 120].map(g => (
                <button 
                  key={g}
                  onClick={() => handleUpdate({ dailyGoalMinutes: g })}
                  className={cn(
                    "px-4 py-2 rounded-2xl font-bold text-sm transition-all",
                    state.dailyGoalMinutes === g 
                      ? "bg-sage-dark text-white shadow-md" 
                      : "bg-sage-light/20 text-sage-dark hover:bg-sage-light/40"
                  )}
                >
                  {g}m
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] p-6 shadow-[0_2px_12px_rgba(130,150,130,0.1)] border border-sage-light">
            <p className="font-bold text-sage-dark text-sm mb-4 ml-1">🌸 Your Sloth Color</p>
            <div className="flex flex-wrap gap-3 mt-2">
              {AV_COLORS.map(c => (
                <div 
                  key={c}
                  onClick={() => handleUpdate({ avatarColor: c })}
                  style={{ backgroundColor: c }}
                  className={cn(
                    "w-8 h-8 rounded-full cursor-pointer border-4 transition-all",
                    state.avatarColor === c ? "border-sage-dark scale-110" : "border-transparent"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] p-6 shadow-[0_2px_12px_rgba(130,150,130,0.1)] border-2 border-clay-light/20">
            <p className="font-bold text-sage-dark text-sm mb-3 ml-1">Account</p>
            <button 
              onClick={onLogout}
              className="w-full py-3.5 rounded-2xl border-2 border-clay-light bg-clay-light/10 text-clay font-display text-lg hover:bg-clay-light/20 transition-colors flex items-center justify-center gap-2"
            >
              <LogOut size={20} /> Sign Out 👋
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};
