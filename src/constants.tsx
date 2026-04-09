import React from 'react';
import { 
  Sparkles, 
  Flame, 
  Star, 
  Moon, 
  Sun, 
  Gem, 
  Calendar, 
  Award 
} from 'lucide-react';
import { ShopItem, UserState, Achievement } from './types';

export const SHOP_ITEMS: ShopItem[] = [
  { id: 'hat', cat: 'sloth', label: 'Wizard Hat', price: 80, icon: '🎩' },
  { id: 'glasses', cat: 'sloth', label: 'Round Glasses', price: 60, icon: '👓' },
  { id: 'bow', cat: 'sloth', label: 'Pink Bow', price: 40, icon: '🎀' },
  { id: 'headphones', cat: 'sloth', label: 'Headphones', price: 100, icon: '🎧' },
  { id: 'crown', cat: 'sloth', label: 'Royal Crown', price: 150, icon: '👑' },
  { id: 'scarf', cat: 'sloth', label: 'Red Scarf', price: 50, icon: '🧣' },
  { id: 'ribbon', cat: 'sloth', label: 'Blue Ribbon', price: 45, icon: '🎗️' },
  { id: 'bell', cat: 'sloth', label: 'Golden Bell', price: 70, icon: '🔔' },
  { id: 'bedroom', cat: 'background', label: 'Cozy Bedroom', price: 0, icon: '🏠' },
  { id: 'forest', cat: 'background', label: 'Magic Forest', price: 150, icon: '🌲' },
  { id: 'space', cat: 'background', label: 'Space Station', price: 250, icon: '🚀' },
  { id: 'beach', cat: 'background', label: 'Sunny Beach', price: 120, icon: '🏖️' },
  { id: 'cafe', cat: 'background', label: 'Sloth Cafe', price: 180, icon: '☕' },
  { id: 'library', cat: 'background', label: 'Quiet Library', price: 200, icon: '📚' },
  { id: 'garden', cat: 'background', label: 'Zen Garden', price: 160, icon: '🎋' },
  { id: 'ocean', cat: 'background', label: 'Deep Ocean', price: 220, icon: '🌊' },
  { id: 'leaves', cat: 'food', label: 'Fresh Leaves', price: 20, icon: '🍃', hungerValue: 25 },
  { id: 'hibiscus', cat: 'food', label: 'Hibiscus Flower', price: 15, icon: '🌺', hungerValue: 15 },
  { id: 'treat', cat: 'food', label: 'Sloth Treat', price: 10, icon: '🍪', hungerValue: 10 },
  { id: 'premium_can', cat: 'food', label: 'Premium Can', price: 50, icon: '🥫', hungerValue: 60 },
  { id: 'sushi', cat: 'food', label: 'Salmon Sushi', price: 35, icon: '🍣', hungerValue: 40 },
  { id: 'cake', cat: 'food', label: 'Strawberry Cake', price: 45, icon: '🍰', hungerValue: 50 },
  { id: 'pizza', cat: 'food', label: 'Mini Pizza', price: 30, icon: '🍕', hungerValue: 35 },
  { id: 'burger', cat: 'food', label: 'Sloth Burger', price: 40, icon: '🍔', hungerValue: 45 },
  { id: 'sunglasses', cat: 'sloth', label: 'Cool Shades', price: 90, icon: '😎' },
  { id: 'party_hat', cat: 'sloth', label: 'Party Hat', price: 55, icon: '🥳' },
  { id: 'cape', cat: 'sloth', label: 'Hero Cape', price: 130, icon: '🦸' },
  { id: 'tie', cat: 'sloth', label: 'Business Tie', price: 65, icon: '👔' },
  { id: 'ice_cream', cat: 'food', label: 'Ice Cream', price: 25, icon: '🍦', hungerValue: 20 },
  { id: 'ramen', cat: 'food', label: 'Sloth Ramen', price: 40, icon: '🍜', hungerValue: 45 },
  { id: 'pancake', cat: 'food', label: 'Fluffy Pancake', price: 30, icon: '🥞', hungerValue: 30 },
  { id: 'donut', cat: 'food', label: 'Sweet Donut', price: 20, icon: '🍩', hungerValue: 15 },
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: '1', icon: 'sparkles', label: 'First Steps', desc: 'Complete your first session', unlocked: false },
  { id: '2', icon: 'flame', label: 'On Fire!', desc: '3-day streak achieved', unlocked: false },
  { id: '3', icon: 'star', label: 'Star Student', desc: '10 focus sessions done', unlocked: false },
  { id: '4', icon: 'moon', label: 'Night Owl', desc: 'Study after 10 PM', unlocked: false },
  { id: '5', icon: 'sun', label: 'Early Bird', desc: 'Study before 8 AM', unlocked: false },
  { id: '6', icon: 'gem', label: 'Diamond Focus', desc: '30 total hours of focus', unlocked: false },
  { id: '7', icon: 'calendar', label: 'Week Warrior', desc: '7-day streak', unlocked: false },
  { id: '8', icon: 'award', label: 'Study Champion', desc: '50 sessions complete', unlocked: false },
];

export const DEFAULT_SUBJECTS = [
  { id: 'math', name: 'Math', color: '#9b7dd4' }, // Lavender
  { id: 'science', name: 'Science', color: '#4caf80' }, // Mint
  { id: 'english', name: 'English', color: '#f9a8c9' }, // Pink
  { id: 'history', name: 'History', color: '#ffaa5a' }, // Orange
  { id: 'other', name: 'Other', color: '#b8a0d4' }, // Light Lavender
];

export const AV_COLORS = [
  '#d2b48c', // Tan
  '#8b4513', // Saddle Brown
  '#a0522d', // Sienna
  '#bc8f8f', // Rosy Brown
  '#deb887', // Burly Wood
  '#f5f5dc', // Beige
  '#c0c0c0'  // Silver/Grey
];

export const INITIAL_STATE: UserState = {
  coins: 0,
  totalCoinsEarned: 0,
  streak: 0,
  lastStudyDate: null,
  totalMinutes: 0,
  todayMinutes: 0,
  dailyGoalMinutes: 60,
  totalSessions: 0,
  unlockedItemIds: ['bedroom'],
  equippedItemIds: ['bedroom'],
  tasks: [],
  sessions: [],
  subjects: DEFAULT_SUBJECTS,
  slothName: 'Professor Paws',
  avatarColor: '#d2b48c',
  achievements: INITIAL_ACHIEVEMENTS,
  hunger: 100,
  foodInventory: {},
};
