// Fitness and Health Tracking Models

export interface WorkoutLog {
  id: string;
  date: string; // YYYY-MM-DD
  type: 'Cardio' | 'Strength' | 'Yoga' | 'HIIT' | 'Other';
  duration: number; // minutes
  calories: number;
  notes: string;
  status: 'Completed' | 'Missed';
}

export interface HealthMetrics {
  id: string;
  date: string; // YYYY-MM-DD
  weight: number; // kg
  height: number; // cm
  bmi: number; // auto-calculated
  restingHeartRate: number; // bpm
  sleepHours: number; // hours
}

export interface Goal {
  id: string;
  name: string;
  type: 'Weight Loss' | 'Muscle Gain' | 'Endurance' | 'Other';
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline: string; // YYYY-MM-DD
  status: 'In Progress' | 'Achieved' | 'Cancelled';
  createdDate: string;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core' | 'Full Body';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  caloriesPerHour: number;
  instructions: string; // detailed instructions
}

export interface DashboardMetrics {
  totalWorkouts: number; // in current month
  totalCalories: number;
  streak: number; // consecutive days with workouts
  goalCompletion: number; // percentage
}

// BMI Classification
export interface BMIClassification {
  classification: string;
  color: string;
  min: number;
  max?: number;
}

export const BMI_CLASSIFICATIONS: BMIClassification[] = [
  { classification: 'Thiếu cân', color: '#1890ff', min: 0, max: 18.5 },
  { classification: 'Bình thường', color: '#52c41a', min: 18.5, max: 24.9 },
  { classification: 'Thừa cân', color: '#faad14', min: 25, max: 29.9 },
  { classification: 'Béo phì', color: '#f5222d', min: 30 },
];

export const getBMIClassification = (bmi: number): BMIClassification | undefined => {
  return BMI_CLASSIFICATIONS.find(
    (classification) =>
      bmi >= classification.min && (classification.max === undefined || bmi <= classification.max)
  );
};

export const calculateBMI = (weight: number, height: number): number => {
  const heightInMeters = height / 100;
  return Math.round((weight / (heightInMeters * heightInMeters)) * 10) / 10;
};

export const calculateGoalProgress = (current: number, target: number): number => {
  if (target === 0) return 0;
  return Math.min(Math.round((Math.abs(current) / Math.abs(target)) * 100), 100);
};
