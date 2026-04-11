import React, { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { 
  Timer, 
  ShoppingBag, 
  BarChart3, 
  Home,
  ClipboardList,
  Flame,
  Coins,
  UserCircle
} from 'lucide-react';
import { UserState, FocusSession, SlothMood, ShopItem, View, Task, AuthView } from './types';
import { INITIAL_STATE, SHOP_ITEMS } from './constants';
import { getTodayKey, cn, formatTime, formatMinutes } from './lib/utils';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './lib/firebase';
import { DB } from './services/authService';

// Components
import { NavButton } from './components/NavButton';
import { SlothCharacter } from './components/SlothCharacter';
import { HomeView } from './components/views/HomeView';
import { TimerView } from './components/views/TimerView';
import { TasksView } from './components/views/TasksView';
import { ShopView } from './components/views/ShopView';
import { ProfileView } from './components/views/ProfileView';
import { LoginView } from './components/views/LoginView';
import { SignupView } from './components/views/SignupView';

// Modals
import { SubjectManagerModal } from './components/modals/SubjectManagerModal';
import { FeedModal } from './components/modals/FeedModal';
import { CompleteModal } from './components/modals/CompleteModal';

// --- Main App ---

export default function App() {
  const [authView, setAuthView] = useState<AuthView>('loading');
  const [view, setView] = useState<View>('home');
  const [state, setState] = useState<UserState>(INITIAL_STATE);

  // Timer State
  const [focusDuration, setFocusDuration] = useState(30);
  const [breakDuration, setBreakDuration] = useState(5);
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [isActive, setIsActive] = useState(false);
  const [timerType, setTimerType] = useState<'focus' | 'break'>('focus');
  const [mood, setMood] = useState<SlothMood>('happy');
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [showFeedModal, setShowFeedModal] = useState(false);
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(state.subjects[0]?.id || 'other');
  const [isManagingSubjects, setIsManagingSubjects] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectColor, setNewSubjectColor] = useState('#9b7dd4');

  // Daily Goal State
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [tempGoalHours, setTempGoalHours] = useState(Math.floor(state.dailyGoalMinutes / 60));
  const [tempGoalMinutes, setTempGoalMinutes] = useState(state.dailyGoalMinutes % 60);

  // Auth Initialization
  useEffect(() => {
    // Test connection on mount
    DB.testConnection();

    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // User is signed in
        try {
          const userData = await DB.getUser(user.uid);
          if (userData) {
            setState(userData);
            setAuthView('app');
            
            // Subscribe to real-time updates
            const unsubUser = DB.subscribeToUser(user.uid, (updatedUser) => {
              setState(prev => ({ ...prev, ...updatedUser }));
            });
            const unsubTasks = DB.subscribeToTasks(user.uid, (tasks) => {
              setState(prev => ({ ...prev, tasks }));
            });
            const unsubSessions = DB.subscribeToSessions(user.uid, (sessions) => {
              setState(prev => ({ ...prev, sessions }));
            });

            return () => {
              unsubUser();
              unsubTasks();
              unsubSessions();
            };
          } else {
            // Profile not found in Firestore, maybe first time signup or error
            console.warn("User authenticated but profile not found in Firestore.");
            setAuthView('login');
          }
        } catch (err: any) {
          console.error("Error fetching user profile:", err);
          // If it's a permission error, we should show it
          setAuthView('login');
        }
      } else {
        // User is signed out
        setAuthView('login');
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const onLogin = async (user: UserState) => {
    setState(user);
    setAuthView('app');
  };

  const onSignup = async (user: UserState) => {
    setState(user);
    setAuthView('app');
  };

  const onLogout = async () => {
    setIsActive(false);
    if (state.uid) await DB.saveUser(state);
    await signOut(auth);
    setAuthView('login');
    setView('home');
  };

  useEffect(() => {
    if (!isEditingGoal) {
      setTempGoalHours(Math.floor(state.dailyGoalMinutes / 60));
      setTempGoalMinutes(state.dailyGoalMinutes % 60);
    }
  }, [state.dailyGoalMinutes, isEditingGoal]);

  const saveDailyGoal = () => {
    const totalMinutes = (tempGoalHours * 60) + tempGoalMinutes;
    if (totalMinutes >= 15) {
      setState(prev => ({
        ...prev,
        dailyGoalMinutes: totalMinutes
      }));
      setIsEditingGoal(false);
    }
  };

  useEffect(() => {
    if (authView === 'app' && state.uid) {
      DB.saveUser(state);
    }
  }, [state.coins, state.hunger, state.streak, state.totalMinutes, state.todayMinutes, state.totalSessions, state.unlockedItemIds, state.equippedItemIds, state.slothName, state.avatarColor, authView]);

  useEffect(() => {
    if (!isActive) {
      setTimeLeft(timerType === 'focus' ? focusDuration * 60 : breakDuration * 60);
    }
  }, [focusDuration, breakDuration, timerType]);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      handleTimerComplete();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const updateDailyGoal = (increment: number) => {
    setState(prev => ({
      ...prev,
      dailyGoalMinutes: Math.max(15, prev.dailyGoalMinutes + increment)
    }));
  };

  // Periodic Hunger Reduction
  useEffect(() => {
    if (authView !== 'app') return;
    
    const interval = setInterval(() => {
      setState(prev => ({
        ...prev,
        hunger: Math.max(0, prev.hunger - 1)
      }));
    }, 60000); // Reduce hunger by 1 every minute
    
    return () => clearInterval(interval);
  }, [authView]);

  useEffect(() => {
    if (isActive) return;
    
    const isOverGoal = state.todayMinutes >= state.dailyGoalMinutes;
    const isWayOverGoal = state.todayMinutes >= state.dailyGoalMinutes * 1.5;

    if (state.hunger <= 0) {
      setMood('crying');
    } else if (state.hunger < 20) {
      setMood('hungry');
    } else if (state.hunger < 50) {
      setMood('sad');
    } else if (isWayOverGoal) {
      setMood('dizzy');
    } else if (isOverGoal) {
      setMood('sleepy');
    } else if (timerType === 'break') {
      setMood('sleepy');
    } else {
      setMood('happy');
    }
  }, [state.hunger, state.todayMinutes, state.dailyGoalMinutes, timerType, isActive]);

  const handleTimerComplete = async () => {
    setIsActive(false);
    const reward = timerType === 'focus' ? focusDuration : 5;
    const hungerLoss = timerType === 'focus' ? Math.floor(focusDuration / 10) + 5 : 2;
    
    if (timerType === 'focus' && state.uid) {
      const newSession: FocusSession = {
        id: Date.now().toString(),
        duration: focusDuration,
        timestamp: Date.now(),
        type: 'focus',
        subjectId: selectedSubjectId
      };
      
      setEarnedCoins(reward);
      setShowCompleteModal(true);
      setMood('excited');

      const newState = {
        ...state,
        coins: state.coins + reward,
        totalCoinsEarned: state.totalCoinsEarned + reward,
        totalMinutes: state.totalMinutes + focusDuration,
        todayMinutes: state.todayMinutes + focusDuration,
        totalSessions: state.totalSessions + 1,
        streak: state.lastStudyDate === getTodayKey() ? state.streak : state.streak + 1,
        lastStudyDate: getTodayKey(),
        hunger: Math.max(0, state.hunger - hungerLoss)
      };
      
      setState(newState);
      await DB.saveUser(newState);
      await DB.saveSession(state.uid, newSession);
    } else {
      setState(prev => ({
        ...prev,
        hunger: Math.max(0, prev.hunger - hungerLoss)
      }));
      setMood('happy');
    }

    const nextType = timerType === 'focus' ? 'break' : 'focus';
    setTimerType(nextType);
  };

  const startTimer = React.useCallback(() => {
    setIsActive(true);
    if (timerType === 'focus') setMood('focused');
  }, [timerType]);

  const pauseTimer = React.useCallback(() => {
    setIsActive(false);
    setMood('sleepy');
  }, []);

  const resetTimer = React.useCallback(() => {
    setIsActive(false);
    setTimeLeft(timerType === 'focus' ? focusDuration * 60 : breakDuration * 60);
    setMood('happy');
  }, [timerType, focusDuration, breakDuration]);

  // Task Handlers
  const addTask = async (text: string, subjectId: string) => {
    if (!text.trim() || !state.uid) return;
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      subjectId,
      done: false,
      createdAt: Date.now()
    };
    await DB.saveTask(state.uid, newTask);
  };

  const toggleTask = async (id: string) => {
    if (!state.uid) return;
    const task = state.tasks.find(t => t.id === id);
    if (task) {
      await DB.saveTask(state.uid, { ...task, done: !task.done });
    }
  };

  const deleteTask = async (id: string) => {
    if (!state.uid) return;
    await DB.deleteTask(state.uid, id);
  };

  const deleteSubject = (id: string) => {
    setState(prev => ({
      ...prev,
      subjects: prev.subjects.filter(s => s.id !== id)
    }));
    if (selectedSubjectId === id) {
      setSelectedSubjectId(state.subjects.find(s => s.id !== id)?.id || '');
    }
  };

  const addSubject = () => {
    if (!newSubjectName.trim()) return;
    const newSub = {
      id: Date.now().toString(),
      name: newSubjectName.trim(),
      color: newSubjectColor
    };
    setState(prev => ({
      ...prev,
      subjects: [...prev.subjects, newSub]
    }));
    setNewSubjectName('');
    setSelectedSubjectId(newSub.id);
  };

  // Shop Handlers
  const buyItem = (item: ShopItem) => {
    if (state.coins < item.price) return;

    if (item.cat === 'food') {
      setState(prev => ({
        ...prev,
        coins: prev.coins - item.price,
        foodInventory: {
          ...(prev.foodInventory || {}),
          [item.id]: ((prev.foodInventory?.[item.id]) || 0) + 1
        }
      }));
    } else if (!state.unlockedItemIds.includes(item.id)) {
      setState(prev => ({
        ...prev,
        coins: prev.coins - item.price,
        unlockedItemIds: [...prev.unlockedItemIds, item.id]
      }));
    }
  };

  const feedSloth = (itemId: string) => {
    const item = SHOP_ITEMS.find(i => i.id === itemId);
    if (!item || !state.foodInventory?.[itemId]) return;

    setState(prev => ({
      ...prev,
      hunger: Math.min(100, prev.hunger + (item.hungerValue || 0)),
      foodInventory: {
        ...prev.foodInventory,
        [itemId]: prev.foodInventory[itemId] - 1
      }
    }));
    setMood('excited');
    setTimeout(() => {
      if (!isActive) setMood('happy');
    }, 2000);
  };

  const toggleEquip = (id: string) => {
    setState(prev => {
      const item = SHOP_ITEMS.find(i => i.id === id);
      const isEquipped = prev.equippedItemIds.includes(id);
      
      if (item?.cat === 'background') {
        // Only one background at a time
        const otherItems = prev.equippedItemIds.filter(itemId => {
          const otherItem = SHOP_ITEMS.find(i => i.id === itemId);
          return otherItem?.cat !== 'background';
        });
        
        if (isEquipped) {
          return { ...prev, equippedItemIds: otherItems };
        }
        return { ...prev, equippedItemIds: [...otherItems, id] };
      }

      if (item?.cat === 'sloth') {
        // Only one sloth accessory at a time (optional, but let's allow multiple if they don't overlap)
        // For now, let's keep it simple and allow multiple.
      }

      if (isEquipped) {
        return { ...prev, equippedItemIds: prev.equippedItemIds.filter(i => i !== id) };
      } else {
        return { ...prev, equippedItemIds: [...prev.equippedItemIds, id] };
      }
    });
  };

  // Stats Data
  const weekData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const result = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const label = days[d.getDay()];
      const dateKey = d.toISOString().split('T')[0];
      
      const daySessions = state.sessions.filter(s => {
        if (!s.timestamp) return false;
        try {
          return new Date(s.timestamp).toISOString().split('T')[0] === dateKey;
        } catch (e) {
          return false;
        }
      });
      
      const dayData: any = { 
        name: label, 
        isToday: i === 0,
        total: daySessions.reduce((sum, s) => sum + s.duration, 0)
      };

      state.subjects.forEach(sub => {
        dayData[sub.id] = daySessions
          .filter(s => s.subjectId === sub.id)
          .reduce((sum, s) => sum + s.duration, 0);
      });
      
      result.push(dayData);
    }
    return result;
  }, [state.sessions, state.subjects]);

  const subjectStats = useMemo(() => {
    const stats: Record<string, number> = {};
    state.sessions.forEach(s => {
      if (s.type === 'focus' && s.subjectId) {
        stats[s.subjectId] = (stats[s.subjectId] || 0) + s.duration;
      }
    });
    return Object.entries(stats).map(([id, minutes]) => {
      const subject = state.subjects.find(sub => sub.id === id);
      return {
        id,
        name: subject?.name || 'Unknown',
        minutes,
        color: subject?.color || '#ccc'
      };
    }).sort((a, b) => b.minutes - a.minutes);
  }, [state.sessions, state.subjects]);

  const [shopTab, setShopTab] = useState<'sloth' | 'background' | 'food'>('sloth');

  if (authView === 'loading') {
    return (
      <div className="min-h-screen bg-[#faf7f2] flex flex-col items-center justify-center gap-4">
        <motion.div 
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <SlothCharacter mood="happy" equippedItems={state.equippedItemIds} hunger={state.hunger} onFeed={() => {}} slothName={state.slothName} color={state.avatarColor} size={80} showBackground={false} showSpeechBubble={false} />
        </motion.div>
        <p className="text-[#8b7da8] font-bold text-sm">Loading Professor Paws...</p>
      </div>
    );
  }

  if (authView === 'login') {
    return <LoginView onLogin={onLogin} setAuthView={setAuthView} />;
  }

  if (authView === 'signup') {
    return <SignupView onSignup={onSignup} setAuthView={setAuthView} />;
  }

  return (
    <div className="min-h-screen bg-app-bg text-app-text font-sans relative overflow-x-hidden flex flex-col md:flex-row">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex w-64 flex-col bg-white border-r border-sage-light p-6 sticky top-0 h-screen z-50">
        <div className="mb-10">
          <h1 className="text-2xl font-display leading-none text-sage-dark">Professor Paws</h1>
          <p className="text-[10px] font-black text-app-text-light uppercase tracking-widest mt-1">Study with me!</p>
        </div>

        <div className="flex flex-col gap-2 flex-1">
          <NavButton active={view === 'home'} onClick={() => setView('home')} icon={<Home size={22} />} label="Home" vertical={false} />
          <NavButton active={view === 'timer'} onClick={() => setView('timer')} icon={<Timer size={22} />} label="Focus" vertical={false} />
          <NavButton active={view === 'tasks'} onClick={() => setView('tasks')} icon={<ClipboardList size={22} />} label="Tasks" vertical={false} />
          <NavButton active={view === 'shop'} onClick={() => setView('shop')} icon={<ShoppingBag size={22} />} label="Shop" vertical={false} />
          <NavButton active={view === 'profile'} onClick={() => setView('profile')} icon={<UserCircle size={22} />} label="Profile" vertical={false} />
        </div>

        <div className="mt-auto pt-6 border-t border-sage-light/50 space-y-4">
          <div className="flex items-center justify-between bg-clay-light/30 px-4 py-3 rounded-2xl text-clay font-black text-sm border border-clay/10">
            <div className="flex items-center gap-2"><Flame size={18} /> Streak</div>
            <span>{state.streak}</span>
          </div>
          <div className="flex items-center justify-between bg-amber-light/30 px-4 py-3 rounded-2xl text-amber font-black text-sm border border-amber/10">
            <div className="flex items-center gap-2"><Coins size={18} /> Coins</div>
            <span>{state.coins}</span>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        {/* Header (Mobile Only) */}
        {view === 'home' && (
          <header className="p-6 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-sage-light/50 md:hidden">
            <div className="flex items-center gap-2.5">
              <div>
                <h1 className="text-xl font-display leading-none text-sage-dark">Professor Paws</h1>
                <p className="text-[10px] font-black text-app-text-light uppercase tracking-widest mt-0.5">Study with me!</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-clay-light px-3 py-1.5 rounded-full text-clay font-black text-xs shadow-sm border border-clay/10">
                <Flame size={14} /> {state.streak}
              </div>
              <div className="flex items-center gap-1.5 bg-amber-light px-3 py-1.5 rounded-full text-amber font-black text-xs shadow-sm border border-amber/10">
                <Coins size={14} /> {state.coins}
              </div>
            </div>
          </header>
        )}

        {/* Desktop Header (Hidden on Mobile) */}
        <header className="hidden md:flex p-8 justify-between items-center bg-transparent z-40">
          <div className="flex flex-col">
            <h2 className="text-3xl font-display text-sage-dark capitalize">{view}</h2>
            <p className="text-xs font-bold text-app-text-light">Welcome back, {state.slothName}!</p>
          </div>
          <div className="flex items-center gap-4">
            {/* Desktop specific header items if any */}
          </div>
        </header>

        <main className={cn("p-6 pb-24 md:pb-8 max-w-5xl mx-auto w-full", view === 'timer' && "p-4 md:p-8")}>
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <HomeView 
              state={state}
              mood={mood}
              isActive={isActive}
              timerType={timerType}
              isEditingGoal={isEditingGoal}
              setIsEditingGoal={setIsEditingGoal}
              tempGoalHours={tempGoalHours}
              setTempGoalHours={setTempGoalHours}
              tempGoalMinutes={tempGoalMinutes}
              setTempGoalMinutes={setTempGoalMinutes}
              saveDailyGoal={saveDailyGoal}
              updateDailyGoal={updateDailyGoal}
              setShowFeedModal={setShowFeedModal}
              setView={setView}
            />
          )}

          {view === 'timer' && (
            <TimerView 
              state={state}
              mood={mood}
              isActive={isActive}
              timerType={timerType}
              timeLeft={timeLeft}
              focusDuration={focusDuration}
              breakDuration={breakDuration}
              selectedSubjectId={selectedSubjectId}
              setTimerType={setTimerType}
              setIsActive={setIsActive}
              setFocusDuration={setFocusDuration}
              setBreakDuration={setBreakDuration}
              setTimeLeft={setTimeLeft}
              setSelectedSubjectId={setSelectedSubjectId}
              setIsManagingSubjects={setIsManagingSubjects}
              startTimer={startTimer}
              pauseTimer={pauseTimer}
              resetTimer={resetTimer}
              setShowFeedModal={setShowFeedModal}
            />
          )}

          {view === 'tasks' && (
            <TasksView 
              state={state}
              addTask={addTask}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
              setIsManagingSubjects={setIsManagingSubjects}
            />
          )}

          {view === 'shop' && (
            <ShopView 
              state={state}
              mood={mood}
              shopTab={shopTab}
              setShopTab={setShopTab}
              buyItem={buyItem}
              toggleEquip={toggleEquip}
            />
          )}

          {view === 'profile' && (
            <ProfileView 
              state={state}
              onLogout={onLogout}
              updateState={(update) => setState(prev => ({ ...prev, ...update }))}
              subjectStats={subjectStats}
              weekData={weekData}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Navigation (Mobile Only) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-sage-light px-4 py-2 flex justify-around items-center z-50 max-w-md mx-auto shadow-[0_-4px_20px_rgba(130,150,130,0.1)] md:hidden">
        <NavButton active={view === 'home'} onClick={() => setView('home')} icon={<Home size={20} />} label="Home" />
        <NavButton active={view === 'timer'} onClick={() => setView('timer')} icon={<Timer size={20} />} label="Focus" />
        <NavButton active={view === 'tasks'} onClick={() => setView('tasks')} icon={<ClipboardList size={20} />} label="Tasks" />
        <NavButton active={view === 'shop'} onClick={() => setView('shop')} icon={<ShoppingBag size={20} />} label="Shop" />
        <NavButton active={view === 'profile'} onClick={() => setView('profile')} icon={<UserCircle size={20} />} label="Profile" />
      </nav>

      {/* Modals */}
      <SubjectManagerModal 
        isOpen={isManagingSubjects}
        onClose={() => setIsManagingSubjects(false)}
        state={state}
        deleteSubject={deleteSubject}
        addSubject={addSubject}
        newSubjectName={newSubjectName}
        setNewSubjectName={setNewSubjectName}
        newSubjectColor={newSubjectColor}
        setNewSubjectColor={setNewSubjectColor}
      />

      <FeedModal 
        isOpen={showFeedModal}
        onClose={() => setShowFeedModal(false)}
        state={state}
        feedSloth={feedSloth}
        setView={setView}
        setShopTab={setShopTab}
      />

      <CompleteModal 
        isOpen={showCompleteModal}
        onClose={() => { setShowCompleteModal(false); setMood('happy'); }}
        state={state}
        earnedCoins={earnedCoins}
      />
      </div>
    </div>
  );
}
