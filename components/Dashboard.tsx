
import React, { useEffect, useState } from 'react';
import { getMotivationalQuote } from '../services/geminiService';
import { AppState, Workout, Meal } from '../types';
import { Droplets, Flame, Utensils, Award } from 'lucide-react';

interface DashboardProps {
  state: AppState;
  onUpdateWater: (amount: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ state, onUpdateWater }) => {
  const [quote, setQuote] = useState('Loading daily motivation...');
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    getMotivationalQuote().then(setQuote);
  }, []);

  const todayWorkouts = state.workouts.filter(w => w.date === today);
  const todayMeals = state.meals.filter(m => m.date === today);
  const caloriesBurned = todayWorkouts.reduce((acc, w) => acc + w.caloriesBurned, 0);
  const caloriesConsumed = todayMeals.reduce((acc, m) => acc + m.calories, 0);
  const currentWater = state.waterIntake[today] || 0;
  const waterProgress = Math.min(100, (currentWater / (state.currentUser?.waterGoal || 2000)) * 100);

  return (
    <div className="space-y-6">
      {/* Welcome & Goal */}
      <section>
        <h2 className="text-2xl font-bold">Hello, {state.currentUser?.name}!</h2>
        <p className="text-zinc-400 text-sm">Target: <span className="text-green-500 font-semibold">{state.currentUser?.goal}</span></p>
      </section>

      {/* Motivational Quote */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-3 opacity-10">
          <Award size={64} className="text-green-500" />
        </div>
        <p className="text-lg italic font-medium relative z-10">"{quote}"</p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col items-center justify-center space-y-2">
          <Flame className="text-orange-500" size={24} />
          <span className="text-2xl font-bold">{caloriesBurned}</span>
          <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Burned (kcal)</span>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col items-center justify-center space-y-2">
          <Utensils className="text-green-500" size={24} />
          <span className="text-2xl font-bold">{caloriesConsumed}</span>
          <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Intake (kcal)</span>
        </div>
      </div>

      {/* Water Intake */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Droplets className="text-blue-400" size={20} />
            <h3 className="font-bold">Water Intake</h3>
          </div>
          <span className="text-xs text-zinc-500">{currentWater} / {state.currentUser?.waterGoal} ml</span>
        </div>
        <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-500 transition-all duration-500" 
            style={{ width: `${waterProgress}%` }}
          />
        </div>
        <div className="flex justify-between">
          <button 
            onClick={() => onUpdateWater(250)}
            className="bg-zinc-800 hover:bg-zinc-700 text-xs px-4 py-2 rounded-lg transition-colors"
          >
            +250ml
          </button>
          <button 
            onClick={() => onUpdateWater(500)}
            className="bg-zinc-800 hover:bg-zinc-700 text-xs px-4 py-2 rounded-lg transition-colors"
          >
            +500ml
          </button>
        </div>
      </div>

      {/* Today's Activity */}
      <div className="space-y-3">
        <h3 className="font-bold text-sm text-zinc-400 uppercase tracking-wider">Today's Activity</h3>
        {todayWorkouts.length === 0 ? (
          <div className="bg-zinc-900/50 border border-dashed border-zinc-800 rounded-xl p-8 text-center">
            <p className="text-zinc-500 text-sm">No workouts logged today yet.</p>
          </div>
        ) : (
          todayWorkouts.map((w) => (
            <div key={w.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">{w.exerciseName}</p>
                <p className="text-xs text-zinc-500">{w.sets} sets x {w.reps} reps • {w.duration} min</p>
              </div>
              <span className="text-green-500 font-bold">+{w.caloriesBurned}</span>
            </div>
          ))
        )}
      </div>

      {/* Premium CTA */}
      <div className="bg-gradient-to-r from-green-600 to-green-400 rounded-2xl p-6 text-black shadow-lg shadow-green-900/20">
        <h4 className="font-bold text-lg">Go Pro!</h4>
        <p className="text-sm opacity-90 mb-4">Unlock personalized coaching, advanced analytics & no ads.</p>
        <button className="bg-black text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
          Explore Plans
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
