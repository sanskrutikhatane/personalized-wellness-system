import { useState } from 'react';
import { Activity, Heart, Droplet, Moon, Scale } from 'lucide-react';
import { useHealth } from '../context/HealthContext';

export default function BiometricTracking() {
  const { addBiometricData, biometricData } = useHealth();

  const [formData, setFormData] = useState({
    heartRateBpm: '',
    stepsCount: '',
    distanceKm: '',
    caloriesBurned: '',
    sleepHours: '',
    sleepQuality: 'good' as 'poor' | 'fair' | 'good' | 'excellent',
    bloodPressureSystolic: '',
    bloodPressureDiastolic: '',
    bloodOxygenPercent: '',
    weightKg: '',
    bodyFatPercent: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addBiometricData({
      heartRateBpm: formData.heartRateBpm ? parseInt(formData.heartRateBpm) : undefined,
      stepsCount: formData.stepsCount ? parseInt(formData.stepsCount) : 0,
      distanceKm: formData.distanceKm ? parseFloat(formData.distanceKm) : 0,
      caloriesBurned: formData.caloriesBurned ? parseInt(formData.caloriesBurned) : 0,
      sleepHours: formData.sleepHours ? parseFloat(formData.sleepHours) : undefined,
      sleepQuality: formData.sleepQuality,
      bloodPressureSystolic: formData.bloodPressureSystolic ? parseInt(formData.bloodPressureSystolic) : undefined,
      bloodPressureDiastolic: formData.bloodPressureDiastolic ? parseInt(formData.bloodPressureDiastolic) : undefined,
      bloodOxygenPercent: formData.bloodOxygenPercent ? parseFloat(formData.bloodOxygenPercent) : undefined,
      weightKg: formData.weightKg ? parseFloat(formData.weightKg) : undefined,
      bodyFatPercent: formData.bodyFatPercent ? parseFloat(formData.bodyFatPercent) : undefined,
    });

    setFormData({
      heartRateBpm: '',
      stepsCount: '',
      distanceKm: '',
      caloriesBurned: '',
      sleepHours: '',
      sleepQuality: 'good',
      bloodPressureSystolic: '',
      bloodPressureDiastolic: '',
      bloodOxygenPercent: '',
      weightKg: '',
      bodyFatPercent: '',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Biometric Tracking</h1>
        <p className="text-gray-600 mt-1">Log your daily health metrics and vitals</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold mb-6 text-gray-900">Add New Entry</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <InputField
                icon={Activity}
                label="Steps"
                type="number"
                value={formData.stepsCount}
                onChange={(v) => setFormData({ ...formData, stepsCount: v })}
                placeholder="10000"
              />

              <InputField
                icon={Activity}
                label="Distance (km)"
                type="number"
                step="0.1"
                value={formData.distanceKm}
                onChange={(v) => setFormData({ ...formData, distanceKm: v })}
                placeholder="5.0"
              />

              <InputField
                icon={Heart}
                label="Heart Rate (bpm)"
                type="number"
                value={formData.heartRateBpm}
                onChange={(v) => setFormData({ ...formData, heartRateBpm: v })}
                placeholder="72"
              />

              <InputField
                icon={Activity}
                label="Calories Burned"
                type="number"
                value={formData.caloriesBurned}
                onChange={(v) => setFormData({ ...formData, caloriesBurned: v })}
                placeholder="500"
              />

              <InputField
                icon={Moon}
                label="Sleep (hours)"
                type="number"
                step="0.1"
                value={formData.sleepHours}
                onChange={(v) => setFormData({ ...formData, sleepHours: v })}
                placeholder="8.0"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sleep Quality
                </label>
                <select
                  value={formData.sleepQuality}
                  onChange={(e) => setFormData({ ...formData, sleepQuality: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="poor">Poor</option>
                  <option value="fair">Fair</option>
                  <option value="good">Good</option>
                  <option value="excellent">Excellent</option>
                </select>
              </div>

              <InputField
                icon={Scale}
                label="Weight (kg)"
                type="number"
                step="0.1"
                value={formData.weightKg}
                onChange={(v) => setFormData({ ...formData, weightKg: v })}
                placeholder="70.0"
              />

              <InputField
                icon={Activity}
                label="Body Fat (%)"
                type="number"
                step="0.1"
                value={formData.bodyFatPercent}
                onChange={(v) => setFormData({ ...formData, bodyFatPercent: v })}
                placeholder="15.0"
              />

              <InputField
                icon={Droplet}
                label="Blood Oxygen (%)"
                type="number"
                step="0.1"
                value={formData.bloodOxygenPercent}
                onChange={(v) => setFormData({ ...formData, bloodOxygenPercent: v })}
                placeholder="98.0"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Blood Pressure
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={formData.bloodPressureSystolic}
                    onChange={(e) => setFormData({ ...formData, bloodPressureSystolic: e.target.value })}
                    placeholder="120"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <span className="self-center text-gray-500">/</span>
                  <input
                    type="number"
                    value={formData.bloodPressureDiastolic}
                    onChange={(e) => setFormData({ ...formData, bloodPressureDiastolic: e.target.value })}
                    placeholder="80"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Log Biometric Data
            </button>
          </form>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold mb-6 text-gray-900">Recent Entries</h2>

          <div className="space-y-4 max-h-[600px] overflow-y-auto">
            {biometricData.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No biometric data logged yet</p>
            ) : (
              biometricData.slice(0, 10).map((entry) => (
                <BiometricEntry key={entry.id} entry={entry} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InputField({
  icon: Icon,
  label,
  type = 'text',
  step,
  value,
  onChange,
  placeholder
}: {
  icon: any;
  label: string;
  type?: string;
  step?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        <Icon className="w-4 h-4 inline mr-1" />
        {label}
      </label>
      <input
        type={type}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  );
}

function BiometricEntry({ entry }: { entry: any }) {
  const date = new Date(entry.recordedAt);

  return (
    <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
      <div className="flex justify-between items-start mb-3">
        <span className="text-sm font-medium text-gray-900">
          {date.toLocaleDateString()} {date.toLocaleTimeString()}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm">
        {entry.stepsCount > 0 && (
          <div className="text-gray-600">
            <Activity className="w-3 h-3 inline mr-1" />
            {entry.stepsCount.toLocaleString()} steps
          </div>
        )}
        {entry.heartRateBpm && (
          <div className="text-gray-600">
            <Heart className="w-3 h-3 inline mr-1" />
            {entry.heartRateBpm} bpm
          </div>
        )}
        {entry.sleepHours && (
          <div className="text-gray-600">
            <Moon className="w-3 h-3 inline mr-1" />
            {entry.sleepHours}h ({entry.sleepQuality})
          </div>
        )}
        {entry.weightKg && (
          <div className="text-gray-600">
            <Scale className="w-3 h-3 inline mr-1" />
            {entry.weightKg} kg
          </div>
        )}
      </div>
    </div>
  );
}