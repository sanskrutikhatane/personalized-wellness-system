import { useState } from 'react';
import { Dumbbell, Calendar, Clock, Flame, TrendingUp } from 'lucide-react';
import { useHealth } from '../context/HealthContext';

export default function WorkoutTracker() {
  const { workoutSessions, addWorkoutSession } = useHealth();

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    exerciseType: '',
    durationMinutes: '',
    caloriesBurned: '',
    intensity: 'medium' as 'low' | 'medium' | 'high',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addWorkoutSession({
      exerciseType: formData.exerciseType,
      durationMinutes: parseInt(formData.durationMinutes),
      caloriesBurned: parseInt(formData.caloriesBurned),
      intensity: formData.intensity,
      notes: formData.notes,
      completed: true,
    });

    setFormData({
      exerciseType: '',
      durationMinutes: '',
      caloriesBurned: '',
      intensity: 'medium',
      notes: '',
    });
    setShowForm(false);
  };

  const thisWeek = workoutSessions.filter(w => {
    const sessionDate = new Date(w.sessionDate);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return sessionDate >= weekAgo;
  });

  const totalMinutes = thisWeek.reduce((sum, w) => sum + w.durationMinutes, 0);
  const totalCalories = thisWeek.reduce((sum, w) => sum + w.caloriesBurned, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Workout Tracker</h1>
          <p className="text-gray-600 mt-1">Track your fitness journey</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Dumbbell className="w-5 h-5" />
          Log Workout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          icon={Dumbbell}
          label="Workouts This Week"
          value={thisWeek.length.toString()}
          color="bg-blue-500"
        />
        <MetricCard
          icon={Clock}
          label="Total Minutes"
          value={totalMinutes.toString()}
          color="bg-green-500"
        />
        <MetricCard
          icon={Flame}
          label="Calories Burned"
          value={totalCalories.toLocaleString()}
          color="bg-orange-500"
        />
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold mb-6 text-gray-900">Log New Workout</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Exercise Type
                </label>
                <input
                  type="text"
                  required
                  value={formData.exerciseType}
                  onChange={(e) => setFormData({ ...formData, exerciseType: e.target.value })}
                  placeholder="e.g., Running, Weightlifting, Yoga"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  required
                  value={formData.durationMinutes}
                  onChange={(e) => setFormData({ ...formData, durationMinutes: e.target.value })}
                  placeholder="30"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Calories Burned
                </label>
                <input
                  type="number"
                  required
                  value={formData.caloriesBurned}
                  onChange={(e) => setFormData({ ...formData, caloriesBurned: e.target.value })}
                  placeholder="300"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Intensity
                </label>
                <select
                  value={formData.intensity}
                  onChange={(e) => setFormData({ ...formData, intensity: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes (optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="How did you feel? Any achievements?"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Save Workout
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-6 text-gray-900">Workout History</h2>

        <div className="space-y-4">
          {workoutSessions.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No workouts logged yet. Start tracking your fitness!</p>
          ) : (
            workoutSessions.map((session) => (
              <WorkoutCard key={session.id} session={session} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  color
}: {
  icon: any;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-4">
        <div className={`${color} p-3 rounded-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-600">{label}</p>
        </div>
      </div>
    </div>
  );
}

function WorkoutCard({ session }: { session: any }) {
  const date = new Date(session.sessionDate);

  const getIntensityColor = () => {
    switch (session.intensity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900 text-lg">{session.exerciseType}</h3>
          <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
            <Calendar className="w-4 h-4" />
            {date.toLocaleDateString()} at {date.toLocaleTimeString()}
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getIntensityColor()}`}>
          {session.intensity.charAt(0).toUpperCase() + session.intensity.slice(1)} Intensity
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-3">
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Clock className="w-4 h-4 text-blue-600" />
          <span>{session.durationMinutes} min</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Flame className="w-4 h-4 text-orange-600" />
          <span>{session.caloriesBurned} cal</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <TrendingUp className="w-4 h-4 text-green-600" />
          <span>Completed</span>
        </div>
      </div>

      {session.notes && (
        <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">{session.notes}</p>
      )}
    </div>
  );
}