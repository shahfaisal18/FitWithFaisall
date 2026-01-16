
import React, { useState } from 'react';
import { UserProfile, FitnessGoal, UserRole } from '../types';

interface AuthProps {
  onLogin: (user: UserProfile) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth
    const user: UserProfile = {
      id: Math.random().toString(36).substr(2, 9),
      email: email || 'faisal@example.com',
      name: name || (email.split('@')[0]) || 'New User',
      age: 25,
      height: 175,
      weight: 70,
      goal: FitnessGoal.MAINTAIN,
      role: email.includes('admin') ? UserRole.ADMIN : UserRole.USER,
      waterGoal: 2000,
      dailyCalorieGoal: 2500
    };
    onLogin(user);
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-black text-white p-8 border-x border-zinc-800">
      <div className="flex-1 flex flex-col justify-center">
        <div className="mb-12">
          <h1 className="text-4xl font-black italic tracking-tighter mb-2">
            FITWITH<span className="text-green-500">FAISAL</span>
          </h1>
          <p className="text-zinc-500 text-lg">Your fitness journey starts here.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs text-zinc-500 uppercase font-bold px-1">Full Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs text-zinc-500 uppercase font-bold px-1">Email Address</label>
            <input 
              required
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. faisal@fit.com"
              className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-zinc-500 uppercase font-bold px-1">Password</label>
            <input 
              required
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-green-500 text-black font-black py-4 rounded-2xl hover:bg-green-400 transition-all text-lg shadow-xl shadow-green-500/20"
          >
            {isLogin ? 'LOG IN' : 'SIGN UP'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-zinc-400 text-sm hover:text-green-500 transition-colors"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Log In"}
          </button>
          <div className="mt-4">
            <button className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest">
              Forgot Password?
            </button>
          </div>
        </div>
      </div>
      
      <div className="py-4 text-center text-zinc-700 text-[10px]">
        &copy; 2024 FitWithFaisal App. Built for peak performance.
      </div>
    </div>
  );
};

export default Auth;
