import React, { useState } from 'react';
import { motion } from 'motion/react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { DB } from '../../services/authService';
import { UserState, AuthView } from '../../types';
import { SlothSVG } from '../SlothSVG';
import { INITIAL_STATE } from '../../constants';

interface LoginViewProps {
  onLogin: (user: UserState) => void;
  setAuthView: (view: AuthView) => void;
}

export const LoginView = ({ onLogin, setAuthView }: LoginViewProps) => {
  const [identifier, setIdentifier] = useState(''); // Can be email or username
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showRepair, setShowRepair] = useState(false);

  const handleLogin = async () => {
    if (!identifier || !password) {
      setError('Please fill in all fields.');
      return;
    }

    try {
      let loginEmail = identifier.trim();
      
      // If it doesn't look like an email, try to look up email by username
      if (!loginEmail.includes('@')) {
        const userRef = doc(db, 'usernames', loginEmail.toLowerCase());
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          loginEmail = userSnap.data().email;
        } else {
          setError('Username not found. Try your email or sign up!');
          return;
        }
      }

      const userCredential = await signInWithEmailAndPassword(auth, loginEmail, password);
      const user = await DB.getUser(userCredential.user.uid);
      if (user) {
        onLogin(user);
      } else {
        setError('User profile not found. This usually happens if Firestore rules were not published or the database was not created. Click "Repair Profile" to try creating a default one.');
        setShowRepair(true);
      }
    } catch (err: any) {
      console.error("Login error code:", err.code);
      console.error("Login error message:", err.message);
      
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setError('Invalid email or password.');
      } else if (err.code === 'auth/operation-not-allowed') {
        setError('Email/Password login is not enabled in your Firebase Console. Please enable it in Authentication > Sign-in method.');
      } else if (err.code === 'auth/unauthorized-domain') {
        setError('This domain is not authorized in your Firebase Console. Please add this URL to Authentication > Settings > Authorized domains.');
      } else {
        setError(err.message || 'Login failed.');
      }
    }
  };

  const handleRepair = async () => {
    if (!auth.currentUser) return;
    try {
      setError('Repairing profile...');
      const u = identifier.split('@')[0].toLowerCase().replace(/[^a-z0-9_]/g, '') || 'user_' + auth.currentUser.uid.slice(0, 5);
      
      const newUser: UserState = {
        ...INITIAL_STATE,
        uid: auth.currentUser.uid,
        email: auth.currentUser.email || '',
        username: u,
        displayName: u,
        slothName: 'Professor Paws',
        createdAt: Date.now(),
      };

      await DB.saveUser(newUser);
      onLogin(newUser);
    } catch (err: any) {
      setError('Repair failed: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] flex flex-col p-8 justify-center items-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
        <motion.div 
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block"
        >
          <SlothSVG mood="happy" equippedAccessories={[]} size={90} />
        </motion.div>
        <h1 className="font-display text-3xl text-sage-dark mt-2">Professor Paws</h1>
        <p className="text-app-text-light text-sm font-semibold mt-1">Your cozy study companion 🌸</p>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-[0_2px_12px_rgba(130,150,130,0.1)] mb-4">
        <h2 className="font-display text-2xl text-sage-dark mb-1">Welcome back!</h2>
        <p className="text-app-text-light text-sm font-semibold mb-5">Sign in to continue your streak</p>
        
        {error && (
          <div className="bg-clay-light/20 rounded-xl p-3 text-xs font-bold text-clay mb-4">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-app-text-light mb-1.5 ml-1">Username or Email</label>
            <input 
              type="text" 
              placeholder="your@email.com or username"
              value={identifier}
              onChange={(e) => { setIdentifier(e.target.value); setError(''); }}
              className="w-full p-3.5 rounded-2xl border-2 border-sage-light/30 bg-app-bg text-sm outline-none focus:border-sage-dark transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-app-text-light mb-1.5 ml-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              className="w-full p-3.5 rounded-2xl border-2 border-sage-light/30 bg-app-bg text-sm outline-none focus:border-sage-dark transition-colors"
            />
          </div>
          <button 
            onClick={handleLogin}
            className="w-full py-4 rounded-2xl bg-gradient-to-br from-sage-dark to-sage text-white font-display text-lg shadow-[0_5px_18px_rgba(130,150,130,0.3)] active:scale-95 transition-transform mt-2"
          >
            Sign In 🦥
          </button>
          {showRepair && (
            <button 
              onClick={handleRepair}
              className="w-full py-3 rounded-2xl border-2 border-clay text-clay font-bold text-sm active:scale-95 transition-transform mt-2"
            >
              Repair Profile 🛠️
            </button>
          )}
        </div>
      </div>

        <p className="text-center text-sm text-app-text-light font-semibold">
          New here? <span onClick={() => setAuthView('signup')} className="text-sage-dark font-extrabold cursor-pointer">Create an account</span>
        </p>
      </div>
    </div>
  );
};
