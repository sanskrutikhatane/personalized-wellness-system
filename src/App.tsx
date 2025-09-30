import { useState } from 'react';
import { HealthProvider, useHealth } from './context/HealthContext';
import Dashboard from './components/Dashboard';
import BiometricTracking from './components/BiometricTracking';
import WorkoutTracker from './components/WorkoutTracker';
import NutritionTracker from './components/NutritionTracker';
import MentalWellness from './components/MentalWellness';
import AIRecommendations from './components/AIRecommendations';
import Goals from './components/Goals';
import {
  LayoutDashboard,
  Activity,
  Dumbbell,
  Apple,
  Brain,
  Target,
  Sparkles,
  User,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

function AppContent() {
  const { user, setUser } = useHealth();
  const [currentView, setCurrentView] = useState('dashboard');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(!user);
  const [onboardingData, setOnboardingData] = useState({
    fullName: '',
    email: '',
    dateOfBirth: '',
    gender: '',
    heightCm: '',
    weightKg: '',
    activityLevel: 'moderate' as const,
    healthGoals: [] as string[],
  });

  const handleOnboarding = (e: React.FormEvent) => {
    e.preventDefault();

    const newUser = {
      id: crypto.randomUUID(),
      fullName: onboardingData.fullName,
      email: onboardingData.email,
      dateOfBirth: onboardingData.dateOfBirth,
      gender: onboardingData.gender,
      heightCm: onboardingData.heightCm ? parseFloat(onboardingData.heightCm) : undefined,
      weightKg: onboardingData.weightKg ? parseFloat(onboardingData.weightKg) : undefined,
      activityLevel: onboardingData.activityLevel,
      healthGoals: onboardingData.healthGoals,
      dietaryPreferences: [],
      allergies: [],
    };

    setUser(newUser);
    setShowOnboarding(false);
  };

  const toggleHealthGoal = (goal: string) => {
    if (onboardingData.healthGoals.includes(goal)) {
      setOnboardingData({
        ...onboardingData,
        healthGoals: onboardingData.healthGoals.filter(g => g !== goal),
      });
    } else {
      setOnboardingData({
        ...onboardingData,
        healthGoals: [...onboardingData.healthGoals, goal],
      });
    }
  };

  if (showOnboarding) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to HealthSync</h1>
            <p className="text-gray-600">Let's personalize your health journey</p>
          </div>

          <form onSubmit={handleOnboarding} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={onboardingData.fullName}
                  onChange={(e) => setOnboardingData({ ...onboardingData, fullName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={onboardingData.email}
                  onChange={(e) => setOnboardingData({ ...onboardingData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={onboardingData.dateOfBirth}
                  onChange={(e) => setOnboardingData({ ...onboardingData, dateOfBirth: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Gender
                </label>
                <select
                  value={onboardingData.gender}
                  onChange={(e) => setOnboardingData({ ...onboardingData, gender: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Prefer not to say</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Height (cm)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={onboardingData.heightCm}
                  onChange={(e) => setOnboardingData({ ...onboardingData, heightCm: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="170"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={onboardingData.weightKg}
                  onChange={(e) => setOnboardingData({ ...onboardingData, weightKg: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="70"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Activity Level
              </label>
              <select
                value={onboardingData.activityLevel}
                onChange={(e) => setOnboardingData({ ...onboardingData, activityLevel: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="sedentary">Sedentary (little or no exercise)</option>
                <option value="light">Light (1-3 days/week)</option>
                <option value="moderate">Moderate (3-5 days/week)</option>
                <option value="active">Active (6-7 days/week)</option>
                <option value="very_active">Very Active (intense daily exercise)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Health Goals (select all that apply)
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'Weight Loss',
                  'Muscle Gain',
                  'Improved Endurance',
                  'Better Flexibility',
                  'Mental Wellness',
                  'Better Sleep',
                ].map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => toggleHealthGoal(goal)}
                    className={`p-3 border-2 rounded-lg transition-all text-sm font-medium ${
                      onboardingData.healthGoals.includes(goal)
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white py-3 rounded-lg font-medium hover:from-blue-700 hover:to-green-700 transition-all shadow-lg hover:shadow-xl"
            >
              Start Your Health Journey
            </button>
          </form>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'biometric', label: 'Biometric Data', icon: Activity },
    { id: 'workouts', label: 'Workouts', icon: Dumbbell },
    { id: 'nutrition', label: 'Nutrition', icon: Apple },
    { id: 'mental', label: 'Mental Wellness', icon: Brain },
    { id: 'recommendations', label: 'AI Insights', icon: Sparkles },
    { id: 'goals', label: 'Goals', icon: Target },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'biometric':
        return <BiometricTracking />;
      case 'workouts':
        return <WorkoutTracker />;
      case 'nutrition':
        return <NutritionTracker />;
      case 'mental':
        return <MentalWellness />;
      case 'recommendations':
        return <AIRecommendations />;
      case 'goals':
        return <Goals />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 w-10 h-10 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">HealthSync</h1>
                <p className="text-xs text-gray-600 hidden sm:block">Your Personal Wellness Companion</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg">
                <User className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">{user?.fullName}</span>
              </div>
              <button
                onClick={() => {
                  setUser(null);
                  setShowOnboarding(true);
                }}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>

            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {showMobileMenu && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-2 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id);
                    setShowMobileMenu(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    currentView === item.id
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
              <button
                onClick={() => {
                  setUser(null);
                  setShowOnboarding(true);
                  setShowMobileMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Logout</span>
              </button>
            </div>
          </div>
        )}
      </nav>

      <div className="flex max-w-7xl mx-auto">
        <aside className="hidden md:block w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-4rem)] sticky top-16">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  currentView === item.id
                    ? 'bg-gradient-to-r from-blue-50 to-green-50 text-blue-600 shadow-sm'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-4 md:p-8">
          {renderView()}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HealthProvider>
      <AppContent />
    </HealthProvider>
  );
}