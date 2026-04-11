import React, { useState } from 'react';
import { motion } from 'motion/react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { DB } from '../../services/authService';
import { UserState, AuthView } from '../../types';
import { SlothSVG } from '../SlothSVG';
import { INITIAL_STATE, AV_COLORS } from '../../constants';

interface SignupViewProps {
  onSignup: (user: UserState) => void;
  setAuthView: (view: AuthView) => void;
}

export const SignupView = ({ onSignup, setAuthView }: SignupViewProps) => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [slothName, setSlothName] = useState('Professor Paws');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [avatarColor, setAvatarColor] = useState(AV_COLORS[0]);
  const [error, setError] = useState('');

  const handleSignup = async () => {
    const e = email.trim();
    const u = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
    const d = displayName.trim() || u;
    const s = slothName.trim() || 'Professor Paws';
    
    if (!e) {
      setError('Email is required.');
      return;
    }
    if (!u) {
      setError('Username is required.');
      return;
    }
    if (u.length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords don't match!");
      return;
    }

    try {
      // Check if username exists
      const exists = await DB.checkUsernameExists(u);
      if (exists) {
        setError('Username already taken. Choose another!');
        return;
      }

      const userCredential = await createUserWithEmailAndPassword(auth, e, password);
      
      try {
        const newUser: UserState = {
          ...INITIAL_STATE,
          uid: userCredential.user.uid,
          email: e,
          username: u,
          displayName: d,
          slothName: s,
          avatarColor: avatarColor,
          createdAt: Date.now(),
        };

        await DB.saveUser(newUser);
        onSignup(newUser);
      } catch (dbErr: any) {
        console.error("Firestore save failed after Auth success:", dbErr);
        // Clean up Auth user so they can try again
        try {
          await userCredential.user.delete();
        } catch (deleteErr) {
          console.error("Failed to clean up Auth user:", deleteErr);
        }
        throw dbErr;
      }
    } catch (err: any) {
      console.error("Signup error code:", err.code);
      console.error("Signup error message:", err.message);

      if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered. Try logging in!');
      } else if (err.code === 'auth/operation-not-allowed') {
        setError('Email/Password login is not enabled in your Firebase Console. Please enable it in Authentication > Sign-in method.');
      } else if (err.code === 'auth/unauthorized-domain') {
        setError('This domain is not authorized in your Firebase Console. Please add this URL to Authentication > Settings > Authorized domains.');
      } else if (err.code === 'permission-denied' || err.message.includes('permission')) {
        setError('Firestore permission denied. Did you publish the Security Rules in your Firebase console?');
      } else {
        setError(err.message || 'Signup failed.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] flex flex-col p-8 overflow-y-auto justify-center items-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
        <motion.div 
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block"
        >
          <SlothSVG mood="excited" equippedAccessories={[]} color={avatarColor} size={80} />
        </motion.div>
        <h1 className="font-display text-3xl text-sage-dark mt-2">Professor Paws</h1>
        <p className="text-app-text-light text-sm font-semibold mt-1">Create your study account 📚</p>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-[0_2px_12px_rgba(130,150,130,0.1)] mb-4">
        <h2 className="font-display text-2xl text-sage-dark mb-1">Join the study!</h2>
        <p className="text-app-text-light text-sm font-semibold mb-5">Set up your profile to get started</p>
        
        {error && (
          <div className="bg-clay-light/20 rounded-xl p-3 text-xs font-bold text-clay mb-4">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-app-text-light mb-1.5 ml-1">Email</label>
            <input 
              type="email" 
              placeholder="your@email.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              className="w-full p-3.5 rounded-2xl border-2 border-sage-light/30 bg-app-bg text-sm outline-none focus:border-sage-dark transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-app-text-light mb-1.5 ml-1">Username</label>
            <input 
              type="text" 
              placeholder="lowercase, no spaces"
              value={username}
              onChange={(e) => { setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '')); setError(''); }}
              className="w-full p-3.5 rounded-2xl border-2 border-sage-light/30 bg-app-bg text-sm outline-none focus:border-sage-dark transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-app-text-light mb-1.5 ml-1">Display Name</label>
            <input 
              type="text" 
              placeholder="How should we call you?"
              value={displayName}
              onChange={(e) => { setDisplayName(e.target.value); setError(''); }}
              className="w-full p-3.5 rounded-2xl border-2 border-sage-light/30 bg-app-bg text-sm outline-none focus:border-sage-dark transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-app-text-light mb-1.5 ml-1">Sloth Name</label>
            <input 
              type="text" 
              placeholder="Name your sloth companion"
              value={slothName}
              onChange={(e) => { setSlothName(e.target.value); setError(''); }}
              className="w-full p-3.5 rounded-2xl border-2 border-sage-light/30 bg-app-bg text-sm outline-none focus:border-sage-dark transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-app-text-light mb-1.5 ml-1">Pick your sloth color</label>
            <div className="flex gap-2 mt-1">
              {AV_COLORS.map(c => (
                <div 
                  key={c}
                  onClick={() => setAvatarColor(c)}
                  style={{ backgroundColor: c }}
                  className={`w-8 h-8 rounded-full cursor-pointer border-4 transition-all ${avatarColor === c ? 'border-sage-dark' : 'border-transparent'}`}
                />
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-app-text-light mb-1.5 ml-1">Password</label>
            <input 
              type="password" 
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              className="w-full p-3.5 rounded-2xl border-2 border-sage-light/30 bg-app-bg text-sm outline-none focus:border-sage-dark transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-app-text-light mb-1.5 ml-1">Confirm Password</label>
            <input 
              type="password" 
              placeholder="Repeat password"
              value={confirmPassword}
              onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }}
              onKeyDown={(e) => e.key === 'Enter' && handleSignup()}
              className="w-full p-3.5 rounded-2xl border-2 border-sage-light/30 bg-app-bg text-sm outline-none focus:border-sage-dark transition-colors"
            />
          </div>
          <button 
            onClick={handleSignup}
            className="w-full py-4 rounded-2xl bg-gradient-to-br from-sage-dark to-sage text-white font-display text-lg shadow-[0_5px_18px_rgba(130,150,130,0.3)] active:scale-95 transition-transform mt-2"
          >
            Create Account 🌸
          </button>
        </div>
      </div>

        <p className="text-center text-sm text-app-text-light font-semibold">
          Already have an account? <span onClick={() => setAuthView('login')} className="text-sage-dark font-extrabold cursor-pointer">Sign in</span>
        </p>
      </div>
    </div>
  );
};
