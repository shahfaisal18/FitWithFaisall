
import React, { useState } from 'react';
import { WeightEntry, UserProfile } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Scale, Activity, Share2, Plus } from 'lucide-react';

interface ProgressTrackerProps {
  history: WeightEntry[];
  user: UserProfile | null;
  onAddWeight: (weight: number) => void;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ history, user, onAddWeight }) => {
  const [newWeight, setNewWeight] = useState(user?.weight || 0);

  const calculateBMI = () => {
    if (!user) return 0;
    const heightInMeters = user.height / 100;
    return (user.weight / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { label: 'Underweight', color: 'text-blue-400' };
    if (bmi < 25) return { label: 'Healthy Weight', color: 'text-green-500' };
    if (bmi < 30) return { label: 'Overweight', color: 'text-orange-500' };
    return { label: 'Obese', color: 'text-red-500' };
  };

  const bmi = parseFloat(calculateBMI() as string);
  const category = getBMICategory(bmi);

  const handleShare = () => {
    const text = `I'm tracking my progress on FitWithFaisal! Current BMI: ${bmi} (${category.label}). Check out your fitness at FitWithFaisal!`;
    if (navigator.share) {
      navigator.share({ title: 'FitWithFaisal Progress', text }).catch(console.error);
    } else {
      alert('Copied to clipboard: ' + text);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Progress</h2>
        <button onClick={handleShare} className="text-green-500 hover:text-green-400">
          <Share2 size={24} />
        </button>
      </div>

      {/* BMI Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col items-center text-center space-y-4">
        <div className="w-24 h-24 rounded-full border-4 border-zinc-800 flex items-center justify-center relative">
          <span className="text-3xl font-black">{bmi}</span>
          <div className="absolute -bottom-1 bg-green-500 text-black text-[10px] font-black px-2 py-0.5 rounded uppercase">BMI</div>
        </div>
        <div>
          <h3 className={`text-xl font-bold ${category.color}`}>{category.label}</h3>
          <p className="text-zinc-500 text-xs">Based on your height of {user?.height}cm</p>
        </div>
      </div>

      {/* Weight Input */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Scale className="text-green-500" size={20} />
          <h3 className="font-bold text-sm uppercase tracking-wider">Log Current Weight</h3>
        </div>
        <div className="flex gap-4">
          <input 
            type="number"
            step="0.1"
            value={newWeight}
            onChange={(e) => setNewWeight(Number(e.target.value))}
            className="flex-1 bg-zinc-800 border-none rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-green-500"
          />
          <button 
            onClick={() => onAddWeight(newWeight)}
            className="bg-green-500 text-black px-6 rounded-xl font-bold"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      {/* Weight History Chart */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Activity className="text-green-500" size={20} />
          <h3 className="font-bold text-sm uppercase tracking-wider">Weight Trends</h3>
        </div>
        <div className="h-48 w-full mt-4">
          {history.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history.sort((a,b) => a.date.localeCompare(b.date))}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                <XAxis dataKey="date" hide />
                <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px' }}
                  itemStyle={{ color: '#22c55e', fontWeight: 'bold' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="#22c55e" 
                  strokeWidth={4} 
                  dot={{ r: 4, fill: '#22c55e', strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-zinc-600 italic">
              Need at least 2 entries for trends.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
