
import React from 'react';
import { UserProfile, FitnessGoal } from '../types';
import { Settings, User, Scale, Ruler, Target } from 'lucide-react';

interface ProfileProps {
  user: UserProfile | null;
  onUpdateUser: (updated: Partial<UserProfile>) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdateUser }) => {
  if (!user) return null;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Profile</h2>
        <Settings className="text-zinc-500" />
      </div>

      <div className="flex flex-col items-center py-6">
        <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-300 rounded-full flex items-center justify-center text-black mb-4">
          <User size={48} />
        </div>
        <h3 className="text-xl font-bold">{user.name}</h3>
        <p className="text-zinc-500 text-sm">{user.email}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col items-center justify-center space-y-1">
          <Scale size={20} className="text-green-500" />
          <span className="text-lg font-bold">{user.weight} kg</span>
          <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Weight</span>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col items-center justify-center space-y-1">
          <Ruler size={20} className="text-green-500" />
          <span className="text-lg font-bold">{user.height} cm</span>
          <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Height</span>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Target className="text-green-500" size={20} />
          <h3 className="font-bold text-sm uppercase tracking-wider">Your Goal</h3>
        </div>
        <div className="flex flex-col gap-2">
          {Object.values(FitnessGoal).map((g) => (
            <button 
              key={g}
              onClick={() => onUpdateUser({ goal: g })}
              className={`p-3 rounded-xl text-left text-sm transition-all border ${
                user.goal === g 
                  ? 'bg-green-500 text-black font-bold border-green-500' 
                  : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:border-zinc-500'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
         <div className="space-y-1">
            <label className="text-xs text-zinc-500 uppercase font-bold px-2">Daily Calorie Goal</label>
            <input 
              type="number"
              value={user.dailyCalorieGoal}
              onChange={(e) => onUpdateUser({ dailyCalorieGoal: Number(e.target.value) })}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />
         </div>
         <div className="space-y-1">
            <label className="text-xs text-zinc-500 uppercase font-bold px-2">Water Goal (ml)</label>
            <input 
              type="number"
              value={user.waterGoal}
              onChange={(e) => onUpdateUser({ waterGoal: Number(e.target.value) })}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />
         </div>
      </div>
    </div>
  );
};

export default Profile;
