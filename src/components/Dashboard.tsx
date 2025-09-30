import { Activity, Heart, Moon, TrendingUp, Target, Brain } from 'lucide-react';
import { useHealth } from '../context/HealthContext';

export default function Dashboard() {
  const { biometricData, mentalWellnessLogs, workoutSessions, mealLogs, healthGoals } = useHealth();

  const latestBiometric = biometricData[0];
  const latestMental = mentalWellnessLogs[0];

  const today = new Date().toDateString();
  const todaysWorkouts = workoutSessions.filter(w => new Date(w.sessionDate).toDateString() === today);
  const todaysMeals = mealLogs.filter(m => new Date(m.mealDate).toDateString() === today);

  const totalCaloriesToday = todaysMeals.reduce((sum, m) => sum + m.calories, 0);
  const totalWorkoutMinutes = todaysWorkouts.reduce((sum, w) => sum + w.durationMinutes, 0);

  const activeGoals = healthGoals.filter(g => g.status === 'active');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Health Dashboard</h1>
        <p className="text-gray-600 mt-1">Your personalized health metrics at a glance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <MetricCard
          icon={Activity}
          title="Steps Today"
          value={latestBiometric?.stepsCount.toLocaleString() || '0'}
          subtitle={`${latestBiometric?.distanceKm.toFixed(2) || '0'} km`}
          color="bg-blue-500"
        />

        <MetricCard
          icon={Heart}
          title="Heart Rate"
          value={latestBiometric?.heartRateBpm ? `${latestBiometric.heartRateBpm}` : '--'}
          subtitle="bpm"
          color="bg-red-500"
        />

        <MetricCard
          icon={Moon}
          title="Sleep Quality"
          value={latestBiometric?.sleepHours ? `${latestBiometric.sleepHours.toFixed(1)}h` : '--'}
          subtitle={latestBiometric?.sleepQuality || 'No data'}
          color="bg-indigo-500"
        />

        <MetricCard
          icon={TrendingUp}
          title="Calories Burned"
          value={latestBiometric?.caloriesBurned.toLocaleString() || '0'}
          subtitle="kcal"
          color="bg-orange-500"
        />

        <MetricCard
          icon={Brain}
          title="Mental Wellness"
          value={latestMental ? `${latestMental.moodRating}/10` : '--'}
          subtitle={latestMental ? `Stress: ${latestMental.stressLevel}/10` : 'No data'}
          color="bg-green-500"
        />

        <MetricCard
          icon={Target}
          title="Active Goals"
          value={activeGoals.length.toString()}
          subtitle={`${healthGoals.filter(g => g.status === 'completed').length} completed`}
          color="bg-purple-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">Today's Activity</h2>
          <div className="space-y-4">
            <ActivityItem
              label="Workouts Completed"
              value={todaysWorkouts.length}
              detail={`${totalWorkoutMinutes} minutes total`}
            />
            <ActivityItem
              label="Meals Logged"
              value={todaysMeals.length}
              detail={`${totalCaloriesToday} calories`}
            />
            <ActivityItem
              label="Water Intake"
              value={todaysMeals.reduce((sum, m) => sum + m.waterMl, 0)}
              detail="ml"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">Active Goals Progress</h2>
          <div className="space-y-4">
            {activeGoals.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No active goals. Set your first goal to get started!</p>
            ) : (
              activeGoals.slice(0, 3).map(goal => (
                <GoalProgress key={goal.id} goal={goal} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  title,
  value,
  subtitle,
  color
}: {
  icon: any;
  title: string;
  value: string;
  subtitle: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-2">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
        <div className={`${color} p-3 rounded-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}

function ActivityItem({ label, value, detail }: { label: string; value: number; detail: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
      <span className="text-gray-700">{label}</span>
      <div className="text-right">
        <span className="font-semibold text-gray-900">{value}</span>
        <span className="text-sm text-gray-500 ml-2">{detail}</span>
      </div>
    </div>
  );
}

function GoalProgress({ goal }: { goal: any }) {
  const progress = Math.min((goal.currentValue / goal.targetValue) * 100, 100);

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium text-gray-900">{goal.title}</h3>
          <p className="text-sm text-gray-500">
            {goal.currentValue} / {goal.targetValue} {goal.unit}
          </p>
        </div>
        <span className="text-sm font-semibold text-blue-600">{progress.toFixed(0)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}