
export enum FitnessGoal {
  WEIGHT_LOSS = 'Weight Loss',
  MUSCLE_GAIN = 'Muscle Gain',
  MAINTAIN = 'Maintain Fitness'
}

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin'
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  age: number;
  height: number; // in cm
  weight: number; // in kg
  goal: FitnessGoal;
  role: UserRole;
  waterGoal: number; // in ml
  dailyCalorieGoal: number;
}

export interface Workout {
  id: string;
  date: string;
  exerciseName: string;
  sets: number;
  reps: number;
  duration: number; // in minutes
  caloriesBurned: number;
}

export interface Meal {
  id: string;
  date: string;
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  foodName: string;
  calories: number;
}

export interface WeightEntry {
  id: string;
  date: string;
  weight: number;
}

export interface AppState {
  currentUser: UserProfile | null;
  workouts: Workout[];
  meals: Meal[];
  weightHistory: WeightEntry[];
  waterIntake: { [date: string]: number };
}
