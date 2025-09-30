import { useState } from 'react';
import { Apple, Coffee, Utensils, Cookie, Droplets } from 'lucide-react';
import { useHealth } from '../context/HealthContext';

export default function NutritionTracker() {
  const { mealLogs, addMealLog } = useHealth();

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    mealType: 'breakfast' as 'breakfast' | 'lunch' | 'dinner' | 'snack',
    foodItems: '',
    calories: '',
    proteinGrams: '',
    carbsGrams: '',
    fatGrams: '',
    waterMl: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addMealLog({
      mealType: formData.mealType,
      foodItems: formData.foodItems,
      calories: parseInt(formData.calories),
      proteinGrams: parseFloat(formData.proteinGrams),
      carbsGrams: parseFloat(formData.carbsGrams),
      fatGrams: parseFloat(formData.fatGrams),
      waterMl: parseInt(formData.waterMl || '0'),
    });

    setFormData({
      mealType: 'breakfast',
      foodItems: '',
      calories: '',
      proteinGrams: '',
      carbsGrams: '',
      fatGrams: '',
      waterMl: '',
    });
    setShowForm(false);
  };

  const today = new Date().toDateString();
  const todaysMeals = mealLogs.filter(m => new Date(m.mealDate).toDateString() === today);

  const totalCalories = todaysMeals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = todaysMeals.reduce((sum, m) => sum + m.proteinGrams, 0);
  const totalCarbs = todaysMeals.reduce((sum, m) => sum + m.carbsGrams, 0);
  const totalFat = todaysMeals.reduce((sum, m) => sum + m.fatGrams, 0);
  const totalWater = todaysMeals.reduce((sum, m) => sum + m.waterMl, 0);

  const targetCalories = 2000;
  const targetProtein = 150;
  const targetCarbs = 200;
  const targetFat = 65;
  const targetWater = 2000;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Nutrition Tracker</h1>
          <p className="text-gray-600 mt-1">Track your meals and daily nutrition</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Apple className="w-5 h-5" />
          Log Meal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold mb-6 text-gray-900">Today's Summary</h2>

          <div className="space-y-6">
            <NutritionProgress
              label="Calories"
              current={totalCalories}
              target={targetCalories}
              unit="kcal"
              color="bg-orange-500"
            />
            <NutritionProgress
              label="Protein"
              current={totalProtein}
              target={targetProtein}
              unit="g"
              color="bg-red-500"
            />
            <NutritionProgress
              label="Carbohydrates"
              current={totalCarbs}
              target={targetCarbs}
              unit="g"
              color="bg-blue-500"
            />
            <NutritionProgress
              label="Fat"
              current={totalFat}
              target={targetFat}
              unit="g"
              color="bg-yellow-500"
            />
            <NutritionProgress
              label="Water"
              current={totalWater}
              target={targetWater}
              unit="ml"
              color="bg-cyan-500"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold mb-6 text-gray-900">Today's Meals</h2>

          <div className="space-y-4">
            {todaysMeals.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No meals logged today</p>
            ) : (
              todaysMeals.map((meal) => (
                <MealCard key={meal.id} meal={meal} />
              ))
            )}
          </div>
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold mb-6 text-gray-900">Log New Meal</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meal Type
              </label>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { value: 'breakfast', icon: Coffee, label: 'Breakfast' },
                  { value: 'lunch', icon: Utensils, label: 'Lunch' },
                  { value: 'dinner', icon: Apple, label: 'Dinner' },
                  { value: 'snack', icon: Cookie, label: 'Snack' },
                ].map(({ value, icon: Icon, label }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setFormData({ ...formData, mealType: value as any })}
                    className={`p-4 border-2 rounded-lg transition-all ${
                      formData.mealType === value
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Icon className={`w-6 h-6 mx-auto mb-2 ${
                      formData.mealType === value ? 'text-blue-600' : 'text-gray-400'
                    }`} />
                    <p className="text-sm font-medium text-gray-700">{label}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Food Items
              </label>
              <textarea
                required
                value={formData.foodItems}
                onChange={(e) => setFormData({ ...formData, foodItems: e.target.value })}
                placeholder="e.g., Grilled chicken breast, brown rice, steamed broccoli"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Calories
                </label>
                <input
                  type="number"
                  required
                  value={formData.calories}
                  onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                  placeholder="500"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Protein (g)
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={formData.proteinGrams}
                  onChange={(e) => setFormData({ ...formData, proteinGrams: e.target.value })}
                  placeholder="30"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Carbs (g)
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={formData.carbsGrams}
                  onChange={(e) => setFormData({ ...formData, carbsGrams: e.target.value })}
                  placeholder="45"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fat (g)
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={formData.fatGrams}
                  onChange={(e) => setFormData({ ...formData, fatGrams: e.target.value })}
                  placeholder="15"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Water (ml)
                </label>
                <input
                  type="number"
                  value={formData.waterMl}
                  onChange={(e) => setFormData({ ...formData, waterMl: e.target.value })}
                  placeholder="500"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Save Meal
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
    </div>
  );
}

function NutritionProgress({
  label,
  current,
  target,
  unit,
  color
}: {
  label: string;
  current: number;
  target: number;
  unit: string;
  color: string;
}) {
  const percentage = Math.min((current / target) * 100, 100);

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm text-gray-600">
          {current.toFixed(0)} / {target} {unit}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className={`${color} h-3 rounded-full transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function MealCard({ meal }: { meal: any }) {
  const getMealIcon = () => {
    switch (meal.mealType) {
      case 'breakfast': return Coffee;
      case 'lunch': return Utensils;
      case 'dinner': return Apple;
      case 'snack': return Cookie;
      default: return Apple;
    }
  };

  const Icon = getMealIcon();
  const time = new Date(meal.mealDate).toLocaleTimeString();

  return (
    <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
      <div className="flex items-start gap-3 mb-2">
        <div className="bg-blue-100 p-2 rounded-lg">
          <Icon className="w-5 h-5 text-blue-600" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-gray-900 capitalize">{meal.mealType}</h3>
            <span className="text-sm text-gray-500">{time}</span>
          </div>
          <p className="text-sm text-gray-700 mb-2">{meal.foodItems}</p>
          <div className="flex flex-wrap gap-3 text-xs">
            <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded">
              {meal.calories} cal
            </span>
            <span className="bg-red-100 text-red-800 px-2 py-1 rounded">
              P: {meal.proteinGrams}g
            </span>
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
              C: {meal.carbsGrams}g
            </span>
            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
              F: {meal.fatGrams}g
            </span>
            {meal.waterMl > 0 && (
              <span className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded flex items-center gap-1">
                <Droplets className="w-3 h-3" />
                {meal.waterMl}ml
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}