import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { UserProfile, BiometricData, MentalWellnessLog, WorkoutSession, MealLog, AIRecommendation, HealthGoal } from '../types';

interface HealthContextType {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  biometricData: BiometricData[];
  addBiometricData: (data: Omit<BiometricData, 'id' | 'recordedAt'>) => void;
  mentalWellnessLogs: MentalWellnessLog[];
  addMentalWellnessLog: (log: Omit<MentalWellnessLog, 'id' | 'logDate'>) => void;
  workoutSessions: WorkoutSession[];
  addWorkoutSession: (session: Omit<WorkoutSession, 'id' | 'sessionDate'>) => void;
  mealLogs: MealLog[];
  addMealLog: (meal: Omit<MealLog, 'id' | 'mealDate'>) => void;
  recommendations: AIRecommendation[];
  markRecommendationRead: (id: string) => void;
  markRecommendationCompleted: (id: string) => void;
  healthGoals: HealthGoal[];
  addHealthGoal: (goal: Omit<HealthGoal, 'id'>) => void;
  updateHealthGoal: (id: string, updates: Partial<HealthGoal>) => void;
  generateRecommendations: () => void;
}

const HealthContext = createContext<HealthContextType | undefined>(undefined);

export function HealthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('healthUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [biometricData, setBiometricData] = useState<BiometricData[]>(() => {
    const saved = localStorage.getItem('biometricData');
    return saved ? JSON.parse(saved) : [];
  });

  const [mentalWellnessLogs, setMentalWellnessLogs] = useState<MentalWellnessLog[]>(() => {
    const saved = localStorage.getItem('mentalWellnessLogs');
    return saved ? JSON.parse(saved) : [];
  });

  const [workoutSessions, setWorkoutSessions] = useState<WorkoutSession[]>(() => {
    const saved = localStorage.getItem('workoutSessions');
    return saved ? JSON.parse(saved) : [];
  });

  const [mealLogs, setMealLogs] = useState<MealLog[]>(() => {
    const saved = localStorage.getItem('mealLogs');
    return saved ? JSON.parse(saved) : [];
  });

  const [recommendations, setRecommendations] = useState<AIRecommendation[]>(() => {
    const saved = localStorage.getItem('recommendations');
    return saved ? JSON.parse(saved) : [];
  });

  const [healthGoals, setHealthGoals] = useState<HealthGoal[]>(() => {
    const saved = localStorage.getItem('healthGoals');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('healthUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('healthUser');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('biometricData', JSON.stringify(biometricData));
  }, [biometricData]);

  useEffect(() => {
    localStorage.setItem('mentalWellnessLogs', JSON.stringify(mentalWellnessLogs));
  }, [mentalWellnessLogs]);

  useEffect(() => {
    localStorage.setItem('workoutSessions', JSON.stringify(workoutSessions));
  }, [workoutSessions]);

  useEffect(() => {
    localStorage.setItem('mealLogs', JSON.stringify(mealLogs));
  }, [mealLogs]);

  useEffect(() => {
    localStorage.setItem('recommendations', JSON.stringify(recommendations));
  }, [recommendations]);

  useEffect(() => {
    localStorage.setItem('healthGoals', JSON.stringify(healthGoals));
  }, [healthGoals]);

  const addBiometricData = (data: Omit<BiometricData, 'id' | 'recordedAt'>) => {
    const newData: BiometricData = {
      ...data,
      id: crypto.randomUUID(),
      recordedAt: new Date().toISOString(),
    };
    setBiometricData(prev => [newData, ...prev]);
  };

  const addMentalWellnessLog = (log: Omit<MentalWellnessLog, 'id' | 'logDate'>) => {
    const newLog: MentalWellnessLog = {
      ...log,
      id: crypto.randomUUID(),
      logDate: new Date().toISOString().split('T')[0],
    };
    setMentalWellnessLogs(prev => [newLog, ...prev]);
  };

  const addWorkoutSession = (session: Omit<WorkoutSession, 'id' | 'sessionDate'>) => {
    const newSession: WorkoutSession = {
      ...session,
      id: crypto.randomUUID(),
      sessionDate: new Date().toISOString(),
    };
    setWorkoutSessions(prev => [newSession, ...prev]);
  };

  const addMealLog = (meal: Omit<MealLog, 'id' | 'mealDate'>) => {
    const newMeal: MealLog = {
      ...meal,
      id: crypto.randomUUID(),
      mealDate: new Date().toISOString(),
    };
    setMealLogs(prev => [newMeal, ...prev]);
  };

  const markRecommendationRead = (id: string) => {
    setRecommendations(prev =>
      prev.map(rec => rec.id === id ? { ...rec, isRead: true } : rec)
    );
  };

  const markRecommendationCompleted = (id: string) => {
    setRecommendations(prev =>
      prev.map(rec => rec.id === id ? { ...rec, isCompleted: true } : rec)
    );
  };

  const addHealthGoal = (goal: Omit<HealthGoal, 'id'>) => {
    const newGoal: HealthGoal = {
      ...goal,
      id: crypto.randomUUID(),
    };
    setHealthGoals(prev => [...prev, newGoal]);
  };

  const updateHealthGoal = (id: string, updates: Partial<HealthGoal>) => {
    setHealthGoals(prev =>
      prev.map(goal => goal.id === id ? { ...goal, ...updates } : goal)
    );
  };

  const generateRecommendations = () => {
    const newRecs: AIRecommendation[] = [];

    const recentBiometric = biometricData[0];
    if (recentBiometric) {
      if (recentBiometric.stepsCount < 5000) {
        newRecs.push({
          id: crypto.randomUUID(),
          type: 'fitness',
          title: 'Increase Daily Steps',
          description: 'Your step count is below the recommended 10,000 steps. Try taking short walks throughout the day or using stairs instead of elevators.',
          priority: 'medium',
          confidenceScore: 0.85,
          isRead: false,
          isCompleted: false,
          createdAt: new Date().toISOString(),
        });
      }

      if (recentBiometric.sleepHours && recentBiometric.sleepHours < 7) {
        newRecs.push({
          id: crypto.randomUUID(),
          type: 'sleep',
          title: 'Improve Sleep Duration',
          description: 'You are getting less than 7 hours of sleep. Aim for 7-9 hours of quality sleep to improve recovery and overall health.',
          priority: 'high',
          confidenceScore: 0.9,
          isRead: false,
          isCompleted: false,
          createdAt: new Date().toISOString(),
        });
      }
    }

    const recentMental = mentalWellnessLogs[0];
    if (recentMental) {
      if (recentMental.stressLevel > 7) {
        newRecs.push({
          id: crypto.randomUUID(),
          type: 'mental_wellness',
          title: 'Stress Management Needed',
          description: 'Your stress levels are elevated. Consider practicing mindfulness meditation, deep breathing exercises, or talking to a counselor.',
          priority: 'high',
          confidenceScore: 0.88,
          isRead: false,
          isCompleted: false,
          createdAt: new Date().toISOString(),
        });
      }

      if (recentMental.meditationMinutes === 0) {
        newRecs.push({
          id: crypto.randomUUID(),
          type: 'mental_wellness',
          title: 'Start Meditation Practice',
          description: 'Begin with just 5-10 minutes of daily meditation. This can significantly reduce stress and improve mental clarity.',
          priority: 'medium',
          confidenceScore: 0.75,
          isRead: false,
          isCompleted: false,
          createdAt: new Date().toISOString(),
        });
      }
    }

    const todaysMeals = mealLogs.filter(meal => {
      const mealDate = new Date(meal.mealDate);
      const today = new Date();
      return mealDate.toDateString() === today.toDateString();
    });

    const totalCalories = todaysMeals.reduce((sum, meal) => sum + meal.calories, 0);
    const totalProtein = todaysMeals.reduce((sum, meal) => sum + meal.proteinGrams, 0);

    if (totalCalories > 2500) {
      newRecs.push({
        id: crypto.randomUUID(),
        type: 'nutrition',
        title: 'Calorie Intake Alert',
        description: 'Your calorie intake today is higher than recommended. Consider portion control and choosing more nutrient-dense, lower-calorie foods.',
        priority: 'medium',
        confidenceScore: 0.82,
        isRead: false,
        isCompleted: false,
        createdAt: new Date().toISOString(),
      });
    }

    if (totalProtein < 50 && todaysMeals.length > 0) {
      newRecs.push({
        id: crypto.randomUUID(),
        type: 'nutrition',
        title: 'Increase Protein Intake',
        description: 'Your protein intake is below recommended levels. Include lean meats, fish, eggs, legumes, or protein supplements in your meals.',
        priority: 'medium',
        confidenceScore: 0.78,
        isRead: false,
        isCompleted: false,
        createdAt: new Date().toISOString(),
      });
    }

    if (newRecs.length > 0) {
      setRecommendations(prev => [...newRecs, ...prev]);
    }
  };

  return (
    <HealthContext.Provider
      value={{
        user,
        setUser,
        biometricData,
        addBiometricData,
        mentalWellnessLogs,
        addMentalWellnessLog,
        workoutSessions,
        addWorkoutSession,
        mealLogs,
        addMealLog,
        recommendations,
        markRecommendationRead,
        markRecommendationCompleted,
        healthGoals,
        addHealthGoal,
        updateHealthGoal,
        generateRecommendations,
      }}
    >
      {children}
    </HealthContext.Provider>
  );
}

export function useHealth() {
  const context = useContext(HealthContext);
  if (!context) {
    throw new Error('useHealth must be used within HealthProvider');
  }
  return context;
}