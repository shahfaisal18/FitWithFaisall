
import { AppState, UserProfile, UserRole, FitnessGoal } from '../types';

const STORAGE_KEY = 'fit_with_faisal_data';

const DEFAULT_USER: UserProfile = {
  id: 'user-1',
  email: 'faisal@example.com',
  name: 'Faisal Khan',
  age: 28,
  height: 180,
  weight: 85,
  goal: FitnessGoal.MUSCLE_GAIN,
  role: UserRole.USER,
  waterGoal: 2500,
  dailyCalorieGoal: 2800
};

const DEFAULT_STATE: AppState = {
  currentUser: null,
  workouts: [],
  meals: [],
  weightHistory: [],
  waterIntake: {}
};

export const loadState = (): AppState => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : DEFAULT_STATE;
};

export const saveState = (state: AppState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};
