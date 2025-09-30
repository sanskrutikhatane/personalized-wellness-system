export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  dateOfBirth?: string;
  gender?: string;
  heightCm?: number;
  weightKg?: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  healthGoals: string[];
  dietaryPreferences: string[];
  allergies: string[];
}

export interface BiometricData {
  id: string;
  recordedAt: string;
  heartRateBpm?: number;
  stepsCount: number;
  distanceKm: number;
  caloriesBurned: number;
  sleepHours?: number;
  sleepQuality?: 'poor' | 'fair' | 'good' | 'excellent';
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
  bloodOxygenPercent?: number;
  weightKg?: number;
  bodyFatPercent?: number;
}

export interface MentalWellnessLog {
  id: string;
  logDate: string;
  moodRating: number;
  stressLevel: number;
  energyLevel: number;
  meditationMinutes: number;
  journalEntry?: string;
  gratitudeNotes: string[];
}

export interface WorkoutSession {
  id: string;
  sessionDate: string;
  exerciseType: string;
  durationMinutes: number;
  caloriesBurned: number;
  intensity: 'low' | 'medium' | 'high';
  notes?: string;
  completed: boolean;
}

export interface MealLog {
  id: string;
  mealDate: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  foodItems: string;
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  waterMl: number;
}

export interface AIRecommendation {
  id: string;
  type: 'fitness' | 'nutrition' | 'mental_wellness' | 'sleep';
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  confidenceScore: number;
  isRead: boolean;
  isCompleted: boolean;
  createdAt: string;
}

export interface HealthGoal {
  id: string;
  goalType: 'weight' | 'fitness' | 'nutrition' | 'mental_wellness';
  title: string;
  description?: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  targetDate?: string;
  status: 'active' | 'paused' | 'completed' | 'abandoned';
}