import React from 'react';

export type SlothMood = 'happy' | 'sleepy' | 'sad' | 'focused' | 'proud' | 'excited' | 'hungry' | 'crying' | 'dizzy';

export interface Task {
  id: string;
  text: string;
  subjectId: string;
  done: boolean;
  createdAt: number;
}

export interface Subject {
  id: string;
  name: string;
  color: string;
}

export interface FocusSession {
  id: string;
  duration: number; // in minutes
  timestamp: number;
  type: 'focus' | 'break';
  subjectId?: string;
}

export interface ShopItem {
  id: string;
  label: string;
  price: number;
  cat: 'sloth' | 'background' | 'food';
  icon: string;
  type?: string;
  hungerValue?: number;
}

export interface Achievement {
  id: string;
  icon: string;
  label: string;
  desc: string;
  unlocked: boolean;
}

export interface UserState {
  uid?: string;
  email?: string;
  username?: string;
  passwordHash?: string;
  displayName?: string;
  avatarColor?: string;
  createdAt?: number;
  coins: number;
  totalCoinsEarned: number;
  streak: number;
  lastStudyDate: string | null;
  totalMinutes: number;
  todayMinutes: number;
  dailyGoalMinutes: number;
  totalSessions: number;
  unlockedItemIds: string[];
  equippedItemIds: string[];
  tasks: Task[];
  sessions: FocusSession[];
  subjects: Subject[];
  slothName: string;
  achievements: Achievement[];
  hunger: number; // 0 to 100
  foodInventory: { [itemId: string]: number };
}

export type View = 'home' | 'timer' | 'shop' | 'tasks' | 'profile';
export type AuthView = 'loading' | 'login' | 'signup' | 'app';
