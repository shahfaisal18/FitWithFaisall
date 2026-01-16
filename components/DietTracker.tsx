
import React, { useState, useEffect } from 'react';
import { Meal, FitnessGoal } from '../types';
import { Apple, Plus, ChefHat, Trash2, Calendar } from 'lucide-react';
import { getMealSuggestions } from '../services/geminiService';

interface DietTrackerProps {
  meals: Meal[];
  goal: FitnessGoal;
  weight: number;
  onAddMeal: (meal: Omit<Meal, 'id'>) => void;
  onDeleteMeal: (id: string) => void;
}

const DietTracker: React.FC<DietTrackerProps> = ({ meals, goal, weight, onAddMeal, onDeleteMeal }) => {
  const [showForm, setShowForm] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [formData, setFormData] = useState({
    foodName: '',
    calories: 300,
    type: 'Breakfast' as Meal['type'],
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    setLoadingSuggestions(true);
    getMealSuggestions(goal, weight).then(data => {
      setSuggestions(data);
      setLoadingSuggestions(false);
    });
  }, [goal, weight]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddMeal(formData);
    setFormData({ ...formData, foodName: '' });
    setShowForm(false);
  };

  const today = new Date().toISOString().split('T')[0];
  const todayCalories = meals.filter(m => m.date === today).reduce((acc, m) => acc + m.calories, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Diet Tracker</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-green-500 text-black p-2 rounded-full hover:bg-green-400 transition-colors"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Daily Calorie Summary */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center">
        <p className="text-zinc-500 text-xs font-bold uppercase mb-2">Today's Intake</p>
        <p className="text-4xl font-black text-green-500">{todayCalories} <span className="text-lg text-zinc-500 font-normal">kcal</span></p>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
          <div className="space-y-1">
            <label className="text-xs text-zinc-500 uppercase font-bold">Meal Type</label>
            <select 
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value as Meal['type']})}
              className="w-full bg-zinc-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-500 outline-none"
            >
              <option>Breakfast</option>
              <option>Lunch</option>
              <option>Dinner</option>
              <option>Snack</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-zinc-500 uppercase font-bold">Food Item</label>
            <input 
              required
              type="text"
              placeholder="e.g. Scrambled Eggs"
              value={formData.foodName}
              onChange={(e) => setFormData({...formData, foodName: e.target.value})}
              className="w-full bg-zinc-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-zinc-500 uppercase font-bold">Calories (kcal)</label>
              <input 
                type="number"
                value={formData.calories}
                onChange={(e) => setFormData({...formData, calories: Number(e.target.value)})}
                className="w-full bg-zinc-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-zinc-500 uppercase font-bold">Date</label>
              <input 
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                className="w-full bg-zinc-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-500 outline-none text-white"
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-green-500 text-black font-bold py-3 rounded-xl hover:bg-green-400 transition-all"
          >
            Log Meal
          </button>
        </form>
      )}

      {/* AI Suggestions */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <ChefHat className="text-green-500" size={20} />
          <h3 className="font-bold text-sm uppercase tracking-wider">AI Food Suggestions</h3>
        </div>
        {loadingSuggestions ? (
          <div className="flex gap-2 animate-pulse">
            <div className="h-6 w-20 bg-zinc-800 rounded-full"></div>
            <div className="h-6 w-24 bg-zinc-800 rounded-full"></div>
            <div className="h-6 w-16 bg-zinc-800 rounded-full"></div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s, idx) => (
              <span key={idx} className="bg-zinc-800 text-[10px] px-3 py-1.5 rounded-full border border-zinc-700 text-zinc-300">
                {s}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* History */}
      <div className="space-y-4">
        <h3 className="font-bold text-sm text-zinc-400 uppercase tracking-wider">Meal History</h3>
        {meals.length === 0 ? (
          <p className="text-center py-8 text-zinc-600 italic">No meals logged yet.</p>
        ) : (
          meals.sort((a,b) => b.date.localeCompare(a.date)).map((m) => (
            <div key={m.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex justify-between items-center group">
              <div className="flex items-center gap-4">
                <div className="bg-zinc-800 p-3 rounded-xl">
                  <Apple size={18} className="text-red-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded-md font-bold uppercase">{m.type}</span>
                    <span className="text-[10px] text-zinc-600 font-bold uppercase">{m.date}</span>
                  </div>
                  <h4 className="font-bold text-sm">{m.foodName}</h4>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-zinc-200 font-bold">{m.calories} kcal</span>
                <button 
                  onClick={() => onDeleteMeal(m.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-zinc-600 hover:text-red-500 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DietTracker;
