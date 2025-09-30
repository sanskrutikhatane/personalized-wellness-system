import { useState } from 'react';
import { Brain, Heart, Zap, Clock, BookOpen, Smile } from 'lucide-react';
import { useHealth } from '../context/HealthContext';

export default function MentalWellness() {
  const { mentalWellnessLogs, addMentalWellnessLog } = useHealth();

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    moodRating: 5,
    stressLevel: 5,
    energyLevel: 5,
    meditationMinutes: '',
    journalEntry: '',
    gratitudeNote: '',
  });

  const [gratitudeNotes, setGratitudeNotes] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addMentalWellnessLog({
      moodRating: formData.moodRating,
      stressLevel: formData.stressLevel,
      energyLevel: formData.energyLevel,
      meditationMinutes: parseInt(formData.meditationMinutes || '0'),
      journalEntry: formData.journalEntry,
      gratitudeNotes,
    });

    setFormData({
      moodRating: 5,
      stressLevel: 5,
      energyLevel: 5,
      meditationMinutes: '',
      journalEntry: '',
      gratitudeNote: '',
    });
    setGratitudeNotes([]);
    setShowForm(false);
  };

  const addGratitudeNote = () => {
    if (formData.gratitudeNote.trim()) {
      setGratitudeNotes([...gratitudeNotes, formData.gratitudeNote]);
      setFormData({ ...formData, gratitudeNote: '' });
    }
  };

  const removeGratitudeNote = (index: number) => {
    setGratitudeNotes(gratitudeNotes.filter((_, i) => i !== index));
  };

  const thisWeek = mentalWellnessLogs.filter(log => {
    const logDate = new Date(log.logDate);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return logDate >= weekAgo;
  });

  const avgMood = thisWeek.length > 0
    ? (thisWeek.reduce((sum, log) => sum + log.moodRating, 0) / thisWeek.length).toFixed(1)
    : '0';

  const avgStress = thisWeek.length > 0
    ? (thisWeek.reduce((sum, log) => sum + log.stressLevel, 0) / thisWeek.length).toFixed(1)
    : '0';

  const totalMeditation = thisWeek.reduce((sum, log) => sum + log.meditationMinutes, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mental Wellness</h1>
          <p className="text-gray-600 mt-1">Track your mental health and mindfulness practice</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:from-green-700 hover:to-teal-700 transition-all flex items-center gap-2"
        >
          <Brain className="w-5 h-5" />
          Daily Check-in
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          icon={Smile}
          label="Avg Mood (7 days)"
          value={`${avgMood}/10`}
          color="bg-green-500"
        />
        <MetricCard
          icon={Heart}
          label="Avg Stress (7 days)"
          value={`${avgStress}/10`}
          color="bg-orange-500"
        />
        <MetricCard
          icon={Clock}
          label="Meditation Time"
          value={`${totalMeditation} min`}
          color="bg-blue-500"
        />
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold mb-6 text-gray-900">Daily Mental Wellness Check-in</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <RatingSlider
              icon={Smile}
              label="How is your mood today?"
              value={formData.moodRating}
              onChange={(v) => setFormData({ ...formData, moodRating: v })}
              lowLabel="Very Low"
              highLabel="Excellent"
              color="text-green-600"
            />

            <RatingSlider
              icon={Zap}
              label="What's your energy level?"
              value={formData.energyLevel}
              onChange={(v) => setFormData({ ...formData, energyLevel: v })}
              lowLabel="Exhausted"
              highLabel="Energized"
              color="text-yellow-600"
            />

            <RatingSlider
              icon={Heart}
              label="How stressed do you feel?"
              value={formData.stressLevel}
              onChange={(v) => setFormData({ ...formData, stressLevel: v })}
              lowLabel="Very Calm"
              highLabel="Very Stressed"
              color="text-orange-600"
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 inline mr-1" />
                Meditation Time (minutes)
              </label>
              <input
                type="number"
                value={formData.meditationMinutes}
                onChange={(e) => setFormData({ ...formData, meditationMinutes: e.target.value })}
                placeholder="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Heart className="w-4 h-4 inline mr-1" />
                Gratitude Notes
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={formData.gratitudeNote}
                  onChange={(e) => setFormData({ ...formData, gratitudeNote: e.target.value })}
                  placeholder="What are you grateful for today?"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addGratitudeNote())}
                />
                <button
                  type="button"
                  onClick={addGratitudeNote}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Add
                </button>
              </div>
              {gratitudeNotes.length > 0 && (
                <div className="space-y-2">
                  {gratitudeNotes.map((note, index) => (
                    <div key={index} className="flex items-center gap-2 bg-green-50 p-3 rounded-lg">
                      <Heart className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span className="flex-1 text-sm text-gray-700">{note}</span>
                      <button
                        type="button"
                        onClick={() => removeGratitudeNote(index)}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <BookOpen className="w-4 h-4 inline mr-1" />
                Journal Entry (optional)
              </label>
              <textarea
                value={formData.journalEntry}
                onChange={(e) => setFormData({ ...formData, journalEntry: e.target.value })}
                placeholder="How are you feeling? What's on your mind?"
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-lg font-medium hover:from-green-700 hover:to-teal-700 transition-all"
              >
                Save Check-in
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
        <h2 className="text-xl font-semibold mb-6 text-gray-900">Wellness History</h2>

        <div className="space-y-4">
          {mentalWellnessLogs.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No check-ins yet. Start tracking your mental wellness!</p>
          ) : (
            mentalWellnessLogs.map((log) => (
              <WellnessCard key={log.id} log={log} />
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

function RatingSlider({
  icon: Icon,
  label,
  value,
  onChange,
  lowLabel,
  highLabel,
  color
}: {
  icon: any;
  label: string;
  value: number;
  onChange: (value: number) => void;
  lowLabel: string;
  highLabel: string;
  color: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        <Icon className={`w-4 h-4 inline mr-1 ${color}`} />
        {label}
      </label>
      <div className="space-y-2">
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="1"
            max="10"
            value={value}
            onChange={(e) => onChange(parseInt(e.target.value))}
            className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-2xl font-bold text-gray-900 w-12 text-center">{value}</span>
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>{lowLabel}</span>
          <span>{highLabel}</span>
        </div>
      </div>
    </div>
  );
}

function WellnessCard({ log }: { log: any }) {
  const date = new Date(log.logDate);

  return (
    <div className="p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{date.toLocaleDateString()}</h3>
        </div>
        <div className="flex gap-2 text-xs">
          <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
            Mood: {log.moodRating}/10
          </span>
          <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded">
            Stress: {log.stressLevel}/10
          </span>
          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
            Energy: {log.energyLevel}/10
          </span>
        </div>
      </div>

      {log.meditationMinutes > 0 && (
        <div className="flex items-center gap-2 text-sm text-gray-700 mb-2">
          <Clock className="w-4 h-4 text-blue-600" />
          <span>{log.meditationMinutes} minutes meditation</span>
        </div>
      )}

      {log.gratitudeNotes.length > 0 && (
        <div className="mb-2">
          <p className="text-sm font-medium text-gray-700 mb-1">Gratitude:</p>
          <ul className="space-y-1">
            {log.gratitudeNotes.map((note: string, index: number) => (
              <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                <Heart className="w-3 h-3 text-green-600 flex-shrink-0 mt-1" />
                {note}
              </li>
            ))}
          </ul>
        </div>
      )}

      {log.journalEntry && (
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-sm font-medium text-gray-700 mb-1">Journal:</p>
          <p className="text-sm text-gray-600">{log.journalEntry}</p>
        </div>
      )}
    </div>
  );
}