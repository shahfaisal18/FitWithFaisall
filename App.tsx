
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import WorkoutTracker from './components/WorkoutTracker';
import DietTracker from './components/DietTracker';
import ProgressTracker from './components/ProgressTracker';
import Profile from './components/Profile';
import Admin from './components/Admin';
import Auth from './components/Auth';
import { AppState, UserProfile, Workout, Meal, WeightEntry } from './types';
import { loadState, saveState } from './store/localStorage';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const handleLogin = (user: UserProfile) => {
    setState(prev => ({ ...prev, currentUser: user }));
  };

  const handleLogout = () => {
    setState(prev => ({ ...prev, currentUser: null }));
  };

  const addWorkout = (workout: Omit<Workout, 'id'>) => {
    const newWorkout: Workout = { ...workout, id: Date.now().toString() };
    setState(prev => ({ ...prev, workouts: [...prev.workouts, newWorkout] }));
  };

  const deleteWorkout = (id: string) => {
    setState(prev => ({ ...prev, workouts: prev.workouts.filter(w => w.id !== id) }));
  };

  const addMeal = (meal: Omit<Meal, 'id'>) => {
    const newMeal: Meal = { ...meal, id: Date.now().toString() };
    setState(prev => ({ ...prev, meals: [...prev.meals, newMeal] }));
  };

  const deleteMeal = (id: string) => {
    setState(prev => ({ ...prev, meals: prev.meals.filter(m => m.id !== id) }));
  };

  const updateWater = (amount: number) => {
    const today = new Date().toISOString().split('T')[0];
    setState(prev => ({
      ...prev,
      waterIntake: {
        ...prev.waterIntake,
        [today]: (prev.waterIntake[today] || 0) + amount
      }
    }));
  };

  const addWeight = (weight: number) => {
    const today = new Date().toISOString().split('T')[0];
    const newEntry: WeightEntry = { id: Date.now().toString(), date: today, weight };
    setState(prev => ({
      ...prev,
      weightHistory: [...prev.weightHistory, newEntry],
      currentUser: prev.currentUser ? { ...prev.currentUser, weight } : null
    }));
  };

  const updateUser = (updated: Partial<UserProfile>) => {
    setState(prev => ({
      ...prev,
      currentUser: prev.currentUser ? { ...prev.currentUser, ...updated } : null
    }));
  };

  if (!state.currentUser) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <Router>
      <Layout userRole={state.currentUser.role} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Dashboard state={state} onUpdateWater={updateWater} />} />
          <Route path="/workouts" element={
            <WorkoutTracker 
              workouts={state.workouts} 
              onAddWorkout={addWorkout} 
              onDeleteWorkout={deleteWorkout} 
            />
          } />
          <Route path="/diet" element={
            <DietTracker 
              meals={state.meals} 
              goal={state.currentUser.goal} 
              weight={state.currentUser.weight}
              onAddMeal={addMeal} 
              onDeleteMeal={deleteMeal} 
            />
          } />
          <Route path="/progress" element={
            <ProgressTracker 
              history={state.weightHistory} 
              user={state.currentUser} 
              onAddWeight={addWeight} 
            />
          } />
          <Route path="/profile" element={
            <Profile user={state.currentUser} onUpdateUser={updateUser} />
          } />
          {state.currentUser.role === 'admin' && (
            <Route path="/admin" element={<Admin />} />
          )}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
