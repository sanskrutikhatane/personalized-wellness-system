import { useState } from 'react';
import { Target, Plus, Trophy, TrendingUp, Calendar, Pause, Play, X } from 'lucide-react';
import { useHealth } from '../context/HealthContext';

export default function Goals() {
  const { healthGoals, addHealthGoal, updateHealthGoal } = useHealth();

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    goalType: 'fitness' as 'weight' | 'fitness' | 'nutrition' | 'mental_wellness',
    title: '',
    description: '',
    targetValue: '',
    currentValue: '',
    unit: '',
    targetDate: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addHealthGoal({
      goalType: formData.goalType,
      title: formData.title,
      description: formData.description,
      targetValue: parseFloat(formData.targetValue),
      currentValue: parseFloat(formData.currentValue),
      unit: formData.unit,
      targetDate: formData.targetDate,
      status: 'active',
    });

    setFormData({
      goalType: 'fitness',
      title: '',
      description: '',
      targetValue: '',
      currentValue: '',
      unit: '',
      targetDate: '',
    });
    setShowForm(false);
  };

  const activeGoals = healthGoals.filter(g => g.status === 'active');
  const completedGoals = healthGoals.filter(g => g.status === 'completed');
  const pausedGoals = healthGoals.filter(g => g.status === 'paused');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Health Goals</h1>
          <p className="text-gray-600 mt-1">Set and track your wellness objectives</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          New Goal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          icon={Target}
          label="Active Goals"
          value={activeGoals.length.toString()}
          color="bg-blue-500"
        />
        <MetricCard
          icon={Trophy}
          label="Completed"
          value={completedGoals.length.toString()}
          color="bg-green-500"
        />
        <MetricCard
          icon={Pause}
          label="Paused"
          value={pausedGoals.length.toString()}
          color="bg-gray-500"
        />
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold mb-6 text-gray-900">Create New Goal</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Goal Category
              </label>
              <select
                value={formData.goalType}
                onChange={(e) => setFormData({ ...formData, goalType: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="weight">Weight Management</option>
                <option value="fitness">Fitness & Exercise</option>
                <option value="nutrition">Nutrition</option>
                <option value="mental_wellness">Mental Wellness</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Goal Title
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Lose 10kg, Run 5km, Meditate daily"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description (optional)
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Add more details about your goal..."
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Value
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={formData.currentValue}
                  onChange={(e) => setFormData({ ...formData, currentValue: e.target.value })}
                  placeholder="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Value
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={formData.targetValue}
                  onChange={(e) => setFormData({ ...formData, targetValue: e.target.value })}
                  placeholder="100"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Unit
                </label>
                <input
                  type="text"
                  required
                  value={formData.unit}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  placeholder="kg, km, minutes, days"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Date (optional)
              </label>
              <input
                type="date"
                value={formData.targetDate}
                onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Create Goal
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

      <div className="space-y-6">
        {activeGoals.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Active Goals</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {activeGoals.map((goal) => (
                <GoalCard key={goal.id} goal={goal} updateGoal={updateHealthGoal} />
              ))}
            </div>
          </div>
        )}

        {pausedGoals.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Paused Goals</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {pausedGoals.map((goal) => (
                <GoalCard key={goal.id} goal={goal} updateGoal={updateHealthGoal} />
              ))}
            </div>
          </div>
        )}

        {completedGoals.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Completed Goals</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {completedGoals.map((goal) => (
                <GoalCard key={goal.id} goal={goal} updateGoal={updateHealthGoal} />
              ))}
            </div>
          </div>
        )}

        {healthGoals.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Goals Yet</h3>
            <p className="text-gray-600 mb-6">
              Set your first health goal and start tracking your progress!
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Create Your First Goal
            </button>
          </div>
        )}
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

function GoalCard({ goal, updateGoal }: { goal: any; updateGoal: (id: string, updates: any) => void }) {
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [newValue, setNewValue] = useState(goal.currentValue.toString());

  const progress = Math.min((goal.currentValue / goal.targetValue) * 100, 100);
  const isCompleted = goal.status === 'completed';
  const isPaused = goal.status === 'paused';

  const getTypeColor = () => {
    switch (goal.goalType) {
      case 'weight': return 'bg-orange-100 text-orange-800';
      case 'fitness': return 'bg-blue-100 text-blue-800';
      case 'nutrition': return 'bg-green-100 text-green-800';
      case 'mental_wellness': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleUpdateProgress = () => {
    const updatedValue = parseFloat(newValue);
    const updates: any = { currentValue: updatedValue };

    if (updatedValue >= goal.targetValue && goal.status === 'active') {
      updates.status = 'completed';
    }

    updateGoal(goal.id, updates);
    setShowUpdateForm(false);
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border-2 p-6 transition-all ${
      isCompleted ? 'border-green-300 bg-green-50' : isPaused ? 'border-gray-300 bg-gray-50' : 'border-blue-300'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">{goal.title}</h3>
            {isCompleted && <Trophy className="w-5 h-5 text-green-600" />}
          </div>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getTypeColor()}`}>
            {goal.goalType.replace('_', ' ')}
          </span>
        </div>
      </div>

      {goal.description && (
        <p className="text-sm text-gray-600 mb-4">{goal.description}</p>
      )}

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm text-gray-600">
            {goal.currentValue} / {goal.targetValue} {goal.unit}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 mb-1">
          <div
            className={`h-3 rounded-full transition-all duration-300 ${
              isCompleted ? 'bg-green-500' : 'bg-blue-500'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs font-semibold text-blue-600">{progress.toFixed(1)}%</span>
      </div>

      {goal.targetDate && (
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <Calendar className="w-4 h-4" />
          <span>Target: {new Date(goal.targetDate).toLocaleDateString()}</span>
        </div>
      )}

      {showUpdateForm ? (
        <div className="space-y-3">
          <input
            type="number"
            step="0.1"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div className="flex gap-2">
            <button
              onClick={handleUpdateProgress}
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Update
            </button>
            <button
              onClick={() => setShowUpdateForm(false)}
              className="px-4 bg-gray-200 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex gap-2">
          {!isCompleted && (
            <button
              onClick={() => setShowUpdateForm(true)}
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-1"
            >
              <TrendingUp className="w-4 h-4" />
              Update Progress
            </button>
          )}

          {goal.status === 'active' && (
            <button
              onClick={() => updateGoal(goal.id, { status: 'paused' })}
              className="px-4 bg-yellow-100 text-yellow-800 py-2 rounded-lg text-sm font-medium hover:bg-yellow-200 transition-colors"
              title="Pause Goal"
            >
              <Pause className="w-4 h-4" />
            </button>
          )}

          {goal.status === 'paused' && (
            <button
              onClick={() => updateGoal(goal.id, { status: 'active' })}
              className="px-4 bg-green-100 text-green-800 py-2 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors"
              title="Resume Goal"
            >
              <Play className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={() => updateGoal(goal.id, { status: 'abandoned' })}
            className="px-4 bg-red-100 text-red-800 py-2 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors"
            title="Abandon Goal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}