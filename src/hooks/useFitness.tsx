import { useState, useEffect } from 'react';
import {
  WorkoutLog,
  HealthMetrics,
  Goal,
  Exercise,
  calculateBMI,
  DashboardMetrics,
} from '@/models/fitness';
import {
  initialWorkoutLogs,
  initialHealthMetrics,
  initialGoals,
  initialExercises,
} from '@/data/fitness';
import { loadData, saveData } from '@/utils/storage';

export function useFitnessWorkouts() {
  const [workouts, setWorkouts] = useState<WorkoutLog[]>([]);

  useEffect(() => {
    const data = loadData<WorkoutLog[]>('fitness_workouts');
    setWorkouts(data && data.length > 0 ? data : initialWorkoutLogs);
  }, []);

  useEffect(() => {
    saveData('fitness_workouts', workouts);
  }, [workouts]);

  const addWorkout = (workout: WorkoutLog) => {
    if (workouts.some((w) => w.id === workout.id)) {
      throw new Error('Buổi tập đã tồn tại');
    }
    setWorkouts((prev) => [...prev, workout]);
  };

  const updateWorkout = (workout: WorkoutLog) => {
    setWorkouts((prev) => prev.map((w) => (w.id === workout.id ? workout : w)));
  };

  const deleteWorkout = (workoutId: string) => {
    setWorkouts((prev) => prev.filter((w) => w.id !== workoutId));
  };

  return { workouts, addWorkout, updateWorkout, deleteWorkout };
}

export function useFitnessMetrics() {
  const [metrics, setMetrics] = useState<HealthMetrics[]>([]);

  useEffect(() => {
    const data = loadData<HealthMetrics[]>('fitness_metrics');
    setMetrics(data && data.length > 0 ? data : initialHealthMetrics);
  }, []);

  useEffect(() => {
    saveData('fitness_metrics', metrics);
  }, [metrics]);

  const addMetric = (metric: HealthMetrics) => {
    if (metrics.some((m) => m.id === metric.id)) {
      throw new Error('Chỉ số đã tồn tại');
    }
    setMetrics((prev) => [...prev, metric]);
  };

  const updateMetric = (metric: HealthMetrics) => {
    setMetrics((prev) => prev.map((m) => (m.id === metric.id ? metric : m)));
  };

  const deleteMetric = (metricId: string) => {
    setMetrics((prev) => prev.filter((m) => m.id !== metricId));
  };

  return { metrics, addMetric, updateMetric, deleteMetric };
}

export function useFitnessGoals() {
  const [goals, setGoals] = useState<Goal[]>([]);

  useEffect(() => {
    const data = loadData<Goal[]>('fitness_goals');
    setGoals(data && data.length > 0 ? data : initialGoals);
  }, []);

  useEffect(() => {
    saveData('fitness_goals', goals);
  }, [goals]);

  const addGoal = (goal: Goal) => {
    if (goals.some((g) => g.id === goal.id)) {
      throw new Error('Mục tiêu đã tồn tại');
    }
    setGoals((prev) => [...prev, goal]);
  };

  const updateGoal = (goal: Goal) => {
    setGoals((prev) => prev.map((g) => (g.id === goal.id ? goal : g)));
  };

  const deleteGoal = (goalId: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== goalId));
  };

  return { goals, addGoal, updateGoal, deleteGoal };
}

export function useFitnessExercises() {
  const [exercises, setExercises] = useState<Exercise[]>([]);

  useEffect(() => {
    const data = loadData<Exercise[]>('fitness_exercises');
    setExercises(data && data.length > 0 ? data : initialExercises);
  }, []);

  useEffect(() => {
    saveData('fitness_exercises', exercises);
  }, [exercises]);

  const addExercise = (exercise: Exercise) => {
    if (exercises.some((e) => e.id === exercise.id)) {
      throw new Error('Bài tập đã tồn tại');
    }
    setExercises((prev) => [...prev, exercise]);
  };

  const updateExercise = (exercise: Exercise) => {
    setExercises((prev) => prev.map((e) => (e.id === exercise.id ? exercise : e)));
  };

  const deleteExercise = (exerciseId: string) => {
    setExercises((prev) => prev.filter((e) => e.id !== exerciseId));
  };

  return { exercises, addExercise, updateExercise, deleteExercise };
}

export function useFitnessDashboard(
  workouts: WorkoutLog[],
  metrics: HealthMetrics[],
  goals: Goal[]
): DashboardMetrics {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  // Total workouts in current month
  const totalWorkouts = workouts.filter((w) => {
    const workoutDate = new Date(w.date);
    return (
      workoutDate.getMonth() === currentMonth &&
      workoutDate.getFullYear() === currentYear &&
      w.status === 'Completed'
    );
  }).length;

  // Total calories in current month
  const totalCalories = workouts
    .filter((w) => {
      const workoutDate = new Date(w.date);
      return (
        workoutDate.getMonth() === currentMonth &&
        workoutDate.getFullYear() === currentYear &&
        w.status === 'Completed'
      );
    })
    .reduce((sum, w) => sum + w.calories, 0);

  // Calculate streak (consecutive days with completed workouts)
  const getStreak = (): number => {
    let streak = 0;
    const today = new Date();

    for (let i = 0; i < 365; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      const hasWorkout = workouts.some((w) => w.date === dateStr && w.status === 'Completed');
      if (hasWorkout) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  // Calculate goal completion percentage
  const getGoalCompletion = (): number => {
    if (goals.length === 0) return 0;
    const achievedGoals = goals.filter((g) => g.status === 'Achieved').length;
    return Math.round((achievedGoals / goals.length) * 100);
  };

  return {
    totalWorkouts,
    totalCalories,
    streak: getStreak(),
    goalCompletion: getGoalCompletion(),
  };
}

export function getWeeklyWorkoutStats(workouts: WorkoutLog[]): number[] {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  // Get all Mondays in the current month
  const weeks: number[] = [0, 0, 0, 0, 0];

  const monthWorkouts = workouts.filter((w) => {
    const workoutDate = new Date(w.date);
    return (
      workoutDate.getMonth() === currentMonth &&
      workoutDate.getFullYear() === currentYear &&
      w.status === 'Completed'
    );
  });

  monthWorkouts.forEach((w) => {
    const date = new Date(w.date);
    const weekOfMonth = Math.floor((date.getDate() - 1) / 7);
    if (weekOfMonth < 5) {
      weeks[weekOfMonth]++;
    }
  });

  return weeks;
}

export function getWeightHistory(metrics: HealthMetrics[]): Array<{ date: string; weight: number }> {
  return metrics
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((m) => ({
      date: m.date,
      weight: m.weight,
    }))
    .slice(-12); // Last 12 data points
}

export function getRecentWorkouts(workouts: WorkoutLog[]): WorkoutLog[] {
  return workouts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);
}
