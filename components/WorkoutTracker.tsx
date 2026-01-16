
import React, { useState } from 'react';
import { Workout } from '../types';
import { Plus, History, Trash2, Calendar } from 'lucide-react';

interface WorkoutTrackerProps {
  workouts: Workout[];
  onAddWorkout: (workout: Omit<Workout, 'id'>) => void;
  onDeleteWorkout: (id: string) => void;
}

const WorkoutTracker: React.FC<WorkoutTrackerProps> = ({ workouts, onAddWorkout, onDeleteWorkout }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    exerciseName: '',
    sets: 3,
    reps: 10,
    duration: 30,
    caloriesBurned: 200,
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddWorkout(formData);
    setFormData({ ...formData, exerciseName: '' });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Workouts</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-green-500 text-black p-2 rounded-full hover:bg-green-400 transition-colors"
        >
          <Plus size={24} />
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4 animate-in fade-in slide-in-from-top-4">
          <div className="space-y-1">
            <label className="text-xs text-zinc-500 uppercase font-bold">Exercise Name</label>
            <input 
              required
              type="text"
              placeholder="e.g. Bench Press"
              value={formData.exerciseName}
              onChange={(e) => setFormData({...formData, exerciseName: e.target.value})}
              className="w-full bg-zinc-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-zinc-500 uppercase font-bold">Sets</label>
              <input 
                type="number"
                value={formData.sets}
                onChange={(e) => setFormData({...formData, sets: Number(e.target.value)})}
                className="w-full bg-zinc-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-zinc-500 uppercase font-bold">Reps</label>
              <input 
                type="number"
                value={formData.reps}
                onChange={(e) => setFormData({...formData, reps: Number(e.target.value)})}
                className="w-full bg-zinc-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-zinc-500 uppercase font-bold">Duration (min)</label>
              <input 
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({...formData, duration: Number(e.target.value)})}
                className="w-full bg-zinc-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-zinc-500 uppercase font-bold">Calories</label>
              <input 
                type="number"
                value={formData.caloriesBurned}
                onChange={(e) => setFormData({...formData, caloriesBurned: Number(e.target.value)})}
                className="w-full bg-zinc-800 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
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

          <button 
            type="submit" 
            className="w-full bg-green-500 text-black font-bold py-3 rounded-xl hover:bg-green-400 transition-all"
          >
            Save Workout
          </button>
        </form>
      )}

      <div className="space-y-4">
        <div className="flex items-center gap-2 text-zinc-400">
          <History size={18} />
          <h3 className="font-bold text-sm uppercase tracking-wider">History</h3>
        </div>

        {workouts.length === 0 ? (
          <div className="text-center py-12 text-zinc-600">
            <p>No workouts found. Time to hit the gym!</p>
          </div>
        ) : (
          workouts.sort((a,b) => b.date.localeCompare(a.date)).map((w) => (
            <div key={w.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex justify-between items-center group">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar size={12} className="text-green-500" />
                  <span className="text-[10px] text-zinc-500 font-bold uppercase">{w.date}</span>
                </div>
                <h4 className="font-bold">{w.exerciseName}</h4>
                <p className="text-xs text-zinc-500">
                  {w.sets} sets • {w.reps} reps • {w.duration} min
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="text-green-500 font-black tracking-tighter">-{w.caloriesBurned} kcal</span>
                <button 
                  onClick={() => onDeleteWorkout(w.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-zinc-600 hover:text-red-500 transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default WorkoutTracker;
