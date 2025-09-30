import { Sparkles, Brain, Activity, Apple, Moon, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useHealth } from '../context/HealthContext';

export default function AIRecommendations() {
  const { recommendations, markRecommendationRead, markRecommendationCompleted, generateRecommendations } = useHealth();

  const unreadCount = recommendations.filter(r => !r.isRead).length;
  const priorityRecs = recommendations.filter(r => r.priority === 'high' && !r.isCompleted);
  const activeRecs = recommendations.filter(r => !r.isCompleted);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Recommendations</h1>
          <p className="text-gray-600 mt-1">Personalized insights based on your health data</p>
        </div>
        <button
          onClick={generateRecommendations}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg hover:shadow-xl"
        >
          <Sparkles className="w-5 h-5" />
          Generate Recommendations
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          icon={AlertCircle}
          label="Priority Items"
          value={priorityRecs.length}
          color="text-red-600"
          bgColor="bg-red-50"
        />
        <StatCard
          icon={Sparkles}
          label="Unread"
          value={unreadCount}
          color="text-blue-600"
          bgColor="bg-blue-50"
        />
        <StatCard
          icon={CheckCircle2}
          label="Completed"
          value={recommendations.filter(r => r.isCompleted).length}
          color="text-green-600"
          bgColor="bg-green-50"
        />
      </div>

      {priorityRecs.length > 0 && (
        <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">High Priority Recommendations</h3>
              <p className="text-red-700 text-sm">
                You have {priorityRecs.length} high-priority health recommendation{priorityRecs.length !== 1 ? 's' : ''} that need your attention.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {activeRecs.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Active Recommendations</h3>
            <p className="text-gray-600 mb-6">
              Start tracking your health data, and our AI will generate personalized recommendations for you.
            </p>
            <button
              onClick={generateRecommendations}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Generate Now
            </button>
          </div>
        ) : (
          activeRecs.map((rec) => (
            <RecommendationCard
              key={rec.id}
              recommendation={rec}
              onRead={() => markRecommendationRead(rec.id)}
              onComplete={() => markRecommendationCompleted(rec.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
  bgColor
}: {
  icon: any;
  label: string;
  value: number;
  color: string;
  bgColor: string;
}) {
  return (
    <div className={`${bgColor} rounded-xl p-6`}>
      <div className="flex items-center gap-3">
        <Icon className={`w-8 h-8 ${color}`} />
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-600">{label}</p>
        </div>
      </div>
    </div>
  );
}

function RecommendationCard({
  recommendation,
  onRead,
  onComplete
}: {
  recommendation: any;
  onRead: () => void;
  onComplete: () => void;
}) {
  const getIcon = () => {
    switch (recommendation.type) {
      case 'fitness': return Activity;
      case 'nutrition': return Apple;
      case 'mental_wellness': return Brain;
      case 'sleep': return Moon;
      default: return Sparkles;
    }
  };

  const getColor = () => {
    switch (recommendation.priority) {
      case 'high': return 'border-red-300 bg-red-50';
      case 'medium': return 'border-yellow-300 bg-yellow-50';
      case 'low': return 'border-blue-300 bg-blue-50';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  const getPriorityColor = () => {
    switch (recommendation.priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const Icon = getIcon();

  return (
    <div
      className={`bg-white rounded-xl shadow-sm border-2 ${getColor()} p-6 transition-all hover:shadow-md`}
      onClick={() => !recommendation.isRead && onRead()}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4 flex-1">
          <div className="bg-white p-3 rounded-lg shadow-sm">
            <Icon className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg font-semibold text-gray-900">{recommendation.title}</h3>
              {!recommendation.isRead && (
                <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">New</span>
              )}
            </div>
            <p className="text-gray-700 mb-3">{recommendation.description}</p>
            <div className="flex items-center gap-4 text-sm">
              <span className={`px-3 py-1 rounded-full font-medium ${getPriorityColor()}`}>
                {recommendation.priority.charAt(0).toUpperCase() + recommendation.priority.slice(1)} Priority
              </span>
              <span className="text-gray-500">
                Confidence: {(recommendation.confidenceScore * 100).toFixed(0)}%
              </span>
              <span className="text-gray-500">
                {new Date(recommendation.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onComplete();
          }}
          className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4" />
          Mark Complete
        </button>
      </div>
    </div>
  );
}